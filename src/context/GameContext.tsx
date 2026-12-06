import React, { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';
import {
  GameState, GardenPlot, PlantStage, Achievement,
  GameSettings, GardenArea
} from '../types';
import { PLANTS } from '../data/plants';
import { INITIAL_ACHIEVEMENTS } from '../data/achievements';
import { createInitialGardenAreas } from '../data/gardenAreas';
import { CHALLENGES } from '../data/challenges';
import { SHOP_ITEMS } from '../data/decorations';
import { saveToStorage, loadFromStorage, clearStorage } from '../utils/storageUtils';
import { getTodayString } from '../utils/dateUtils';
import {
  getStageFromWatering, canUnlockArea,
  checkAchievements, getDailyCompletedCount
} from '../utils/gameLogic';

// ============================================================
// DEFAULT STATE
// ============================================================

const createDefaultState = (): GameState => ({
  profile: {
    name: 'Guest Gardener',
    createdAt: Date.now(),
    lastPlayedAt: Date.now(),
  },
  currency: {
    seeds: 30,       // starting seeds
    waterDrops: 20,  // starting water drops
    sunshinePoints: 5,
  },
  inventory: {
    seeds: { sunflower: 3, daisy: 3, tulip: 2 },
    decorations: [],
    placedDecorations: [],
  },
  gardenAreas: createInitialGardenAreas(),
  dailyProgress: {
    date: getTodayString(),
    completedChallengeIds: [],
  },
  achievements: INITIAL_ACHIEVEMENTS,
  gameProgress: {
    totalChallengesCompleted: 0,
    totalPlantsGrown: 0,
    totalPlantsWatered: 0,
    totalSeedsCollected: 30,
    areasUnlocked: 1,
    achievementsEarned: 0,
    miniGamesCompleted: 0,
    milestones: [
      { id: 'start', label: 'Started your garden journey 🌱', timestamp: Date.now() }
    ],
  },
  settings: {
    soundEnabled: true,
    musicEnabled: false,
    animationsEnabled: true,
    playerName: 'Guest Gardener',
  },
  unlockedPlants: ['sunflower', 'daisy', 'tulip'],
  miniGamesCompleted: { memoryBloom: 0, gardenPuzzle: 0 },
  allTimeChallengeIds: [],
});

// ============================================================
// CONTEXT TYPES
// ============================================================

interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'reward';
  icon?: string;
}

interface NewAchievement {
  achievement: Achievement;
}

interface GameContextType {
  state: GameState;
  toasts: ToastMessage[];
  newAchievement: NewAchievement | null;
  dismissAchievement: () => void;

  // Garden actions
  plantSeed: (plotId: string, plantId: string) => boolean;
  waterPlant: (plotId: string) => boolean;
  harvestPlant: (plotId: string) => boolean;

  // Challenge actions
  completeChallenge: (challengeId: string) => boolean;

  // Shop actions
  purchaseItem: (shopItemId: string) => boolean;

  // Plant unlock actions
  unlockPlant: (plantId: string) => boolean;

  // Area unlock actions
  unlockArea: (areaId: string) => boolean;
  canUnlockAreaCheck: (areaId: string) => { canUnlock: boolean; reason: string };

  // Settings actions
  updateSettings: (settings: Partial<GameSettings>) => void;
  updatePlayerName: (name: string) => void;
  resetGame: () => void;

  // Mini-game rewards
  completeMiniGame: (game: 'memoryBloom' | 'gardenPuzzle', seedReward: number) => void;

  // Utility
  addToast: (message: string, type?: ToastMessage['type'], icon?: string) => void;
  getDailyCount: () => number;
  isChallengeCompleted: (id: string) => boolean;
  hasEnoughSeeds: (count: number) => boolean;
  hasEnoughWater: (count: number) => boolean;
  hasEnoughSunshine: (count: number) => boolean;
}

// ============================================================
// CONTEXT
// ============================================================

const GameContext = createContext<GameContextType | null>(null);

export const useGame = (): GameContextType => {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
};

// ============================================================
// PROVIDER
// ============================================================

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<GameState>(() => {
    const saved = loadFromStorage<GameState | null>(null);
    if (saved) {
      // Merge saved state with defaults to handle new fields
      const defaults = createDefaultState();
      return {
        ...defaults,
        ...saved,
        // Ensure garden areas have correct structure
        gardenAreas: saved.gardenAreas ?? defaults.gardenAreas,
        achievements: saved.achievements ?? defaults.achievements,
        settings: { ...defaults.settings, ...(saved.settings ?? {}) },
        gameProgress: { ...defaults.gameProgress, ...(saved.gameProgress ?? {}) },
        miniGamesCompleted: saved.miniGamesCompleted ?? defaults.miniGamesCompleted,
        allTimeChallengeIds: saved.allTimeChallengeIds ?? defaults.allTimeChallengeIds,
        // Reset daily progress if it's a new day
        dailyProgress: saved.dailyProgress?.date === getTodayString()
          ? saved.dailyProgress
          : { date: getTodayString(), completedChallengeIds: [] },
      };
    }
    return createDefaultState();
  });

  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [newAchievement, setNewAchievement] = useState<NewAchievement | null>(null);
  const toastTimers = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  // Save to localStorage whenever state changes
  useEffect(() => {
    saveToStorage(state);
  }, [state]);

  // ---- Toast system ----

  const addToast = useCallback((message: string, type: ToastMessage['type'] = 'info', icon?: string) => {
    const id = `toast_${Date.now()}_${Math.random()}`;
    const toast: ToastMessage = { id, message, type, icon };
    setToasts(prev => [...prev.slice(-3), toast]);
    const timer = setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
      toastTimers.current.delete(id);
    }, 3500);
    toastTimers.current.set(id, timer);
  }, []);

  // ---- Achievement checker ----

  const checkAndAwardAchievements = useCallback((updatedState: GameState) => {
    const newAchievements = checkAchievements(updatedState);
    const newly = newAchievements.filter((a, i) =>
      a.isUnlocked && !updatedState.achievements[i]?.isUnlocked
    );
    if (newly.length > 0) {
      setState(prev => ({
        ...prev,
        achievements: newAchievements,
        gameProgress: {
          ...prev.gameProgress,
          achievementsEarned: newAchievements.filter(a => a.isUnlocked).length,
        },
      }));
      // Show first newly unlocked achievement
      setNewAchievement({ achievement: newly[0] });
      addToast(`🏆 Achievement unlocked: ${newly[0].name}!`, 'success');
    }
    return newAchievements;
  }, [addToast]);

  // ---- Garden: Plant Seed ----

  const plantSeed = useCallback((plotId: string, plantId: string): boolean => {
    const seedCount = state.inventory.seeds[plantId] ?? 0;
    if (seedCount <= 0) {
      addToast('No seeds of this type! Buy more in the shop.', 'error', '🌱');
      return false;
    }
    if (!state.unlockedPlants.includes(plantId)) {
      addToast('This plant is locked. Unlock it first!', 'error', '🔒');
      return false;
    }

    let plotFound = false;
    setState(prev => {
      const updatedAreas = prev.gardenAreas.map(area => ({
        ...area,
        plots: area.plots.map(plot => {
          if (plot.id === plotId && plot.stage === 'empty') {
            plotFound = true;
            return {
              ...plot,
              plantId,
              stage: 'seed' as PlantStage,
              waterCount: 0,
              plantedAt: Date.now(),
              harvestable: false,
            };
          }
          return plot;
        }),
      }));

      if (!plotFound) return prev;

      const newInventory = {
        ...prev.inventory,
        seeds: {
          ...prev.inventory.seeds,
          [plantId]: (prev.inventory.seeds[plantId] ?? 0) - 1,
        },
      };

      const newProgress = {
        ...prev.gameProgress,
        milestones: (prev.gameProgress.milestones.length === 1 &&
          !prev.gameProgress.milestones.some(m => m.id === 'first_plant'))
          ? [...prev.gameProgress.milestones, {
            id: 'first_plant',
            label: `Planted your first seed! 🌱`,
            timestamp: Date.now()
          }]
          : prev.gameProgress.milestones,
      };

      const newState = {
        ...prev,
        gardenAreas: updatedAreas,
        inventory: newInventory,
        gameProgress: newProgress,
      };

      checkAndAwardAchievements(newState);
      return newState;
    });

    if (!plotFound) {
      addToast('This plot already has a plant!', 'error');
      return false;
    }

    const plant = PLANTS.find(p => p.id === plantId);
    addToast(`${plant?.name ?? 'Plant'} seed planted! 🌱 Water it to help it grow.`, 'success', '🌱');
    return true;
  }, [state, addToast, checkAndAwardAchievements]);

  // ---- Garden: Water Plant ----

  const waterPlant = useCallback((plotId: string): boolean => {
    if (state.currency.waterDrops <= 0) {
      addToast('No water drops! Complete challenges to earn more. 💧', 'error');
      return false;
    }

    let watered = false;
    let plantName = '';
    let becameMature = false;

    setState(prev => {
      if (prev.currency.waterDrops <= 0) return prev;

      const updatedAreas = prev.gardenAreas.map(area => ({
        ...area,
        plots: area.plots.map(plot => {
          if (plot.id !== plotId || !plot.plantId) return plot;
          if (plot.stage === 'empty' || plot.stage === 'mature') return plot;

          const plant = PLANTS.find(p => p.id === plot.plantId!);
          if (!plant) return plot;
          const newWaterCount = plot.waterCount + 1;
          const newStage = getStageFromWatering(newWaterCount, plot.plantId!);
          const isMature = newStage === 'mature';

          if (isMature) becameMature = true;
          watered = true;
          plantName = plant.name;

          return {
            ...plot,
            waterCount: newWaterCount,
            stage: newStage,
            harvestable: isMature,
          };
        }),
      }));

      if (!watered) return prev;

      const newMatureCount = becameMature
        ? prev.gameProgress.totalPlantsGrown + 1
        : prev.gameProgress.totalPlantsGrown;

      const newMilestones = [...prev.gameProgress.milestones];
      if (becameMature && newMatureCount === 1) {
        newMilestones.push({ id: 'first_mature', label: 'First plant grew to maturity! 🌸', timestamp: Date.now() });
      }

      const newState = {
        ...prev,
        gardenAreas: updatedAreas,
        currency: { ...prev.currency, waterDrops: prev.currency.waterDrops - 1 },
        gameProgress: {
          ...prev.gameProgress,
          totalPlantsWatered: prev.gameProgress.totalPlantsWatered + 1,
          totalPlantsGrown: newMatureCount,
          milestones: newMilestones,
        },
      };

      checkAndAwardAchievements(newState);
      return newState;
    });

    if (!watered) {
      addToast('No plant here to water, or plant is already fully grown!', 'error');
      return false;
    }

    if (becameMature) {
      addToast(`${plantName} has fully bloomed! 🌸 Harvest it or leave it to enjoy.`, 'success', '🌸');
    } else {
      addToast(`Watered your ${plantName}! 💧 Keep going!`, 'info', '💧');
    }
    return true;
  }, [state, addToast, checkAndAwardAchievements]);

  // ---- Garden: Harvest Plant ----

  const harvestPlant = useCallback((plotId: string): boolean => {
    let harvested = false;
    let rewardSeeds = 0;

    setState(prev => {
      const updatedAreas = prev.gardenAreas.map(area => ({
        ...area,
        plots: area.plots.map(plot => {
          if (plot.id !== plotId || plot.stage !== 'mature') return plot;
          const plant = PLANTS.find(p => p.id === plot.plantId!);
          rewardSeeds = plant ? Math.ceil(plant.seedCost * 0.5) : 5;
          harvested = true;
          return {
            ...plot,
            plantId: null,
            stage: 'empty' as PlantStage,
            waterCount: 0,
            plantedAt: null,
            harvestable: false,
          };
        }),
      }));

      if (!harvested) return prev;

      return {
        ...prev,
        gardenAreas: updatedAreas,
        currency: { ...prev.currency, seeds: prev.currency.seeds + rewardSeeds },
      };
    });

    if (!harvested) {
      addToast('Plant is not ready to harvest yet!', 'error');
      return false;
    }
    addToast(`Harvested! You earned ${rewardSeeds} seeds 🌾`, 'reward', '🌾');
    return true;
  }, [addToast]);

  // ---- Challenges ----

  const completeChallenge = useCallback((challengeId: string): boolean => {
    const today = getTodayString();
    const alreadyDone = state.dailyProgress.date === today &&
      state.dailyProgress.completedChallengeIds.includes(challengeId);

    if (alreadyDone) {
      addToast('Challenge already completed today! Come back tomorrow 🌸', 'info');
      return false;
    }

    const challenge = CHALLENGES.find(c => c.id === challengeId);
    if (!challenge) return false;

    setState(prev => {
      const updatedDailyProgress = {
        date: today,
        completedChallengeIds: [
          ...(prev.dailyProgress.date === today ? prev.dailyProgress.completedChallengeIds : []),
          challengeId,
        ],
      };

      const currencyUpdate = { ...prev.currency };
      if (challenge.rewardType === 'seeds') {
        currencyUpdate.seeds += challenge.rewardAmount;
      } else if (challenge.rewardType === 'waterDrops') {
        currencyUpdate.waterDrops += challenge.rewardAmount;
      } else if (challenge.rewardType === 'sunshinePoints') {
        currencyUpdate.sunshinePoints += challenge.rewardAmount;
      }

      const newTotal = prev.gameProgress.totalChallengesCompleted + 1;
      const newMilestones = [...prev.gameProgress.milestones];
      if (newTotal === 5) {
        newMilestones.push({ id: 'ch5', label: '5 challenges completed! 🌟', timestamp: Date.now() });
      } else if (newTotal === 10) {
        newMilestones.push({ id: 'ch10', label: '10 challenges completed! ⭐', timestamp: Date.now() });
      }

      const newState = {
        ...prev,
        currency: currencyUpdate,
        dailyProgress: updatedDailyProgress,
        allTimeChallengeIds: prev.allTimeChallengeIds.includes(challengeId)
          ? prev.allTimeChallengeIds
          : [...prev.allTimeChallengeIds, challengeId],
        gameProgress: {
          ...prev.gameProgress,
          totalChallengesCompleted: newTotal,
          totalSeedsCollected: challenge.rewardType === 'seeds'
            ? prev.gameProgress.totalSeedsCollected + challenge.rewardAmount
            : prev.gameProgress.totalSeedsCollected,
          milestones: newMilestones,
        },
      };

      checkAndAwardAchievements(newState);
      return newState;
    });

    const icons: Record<string, string> = { seeds: '🌱', waterDrops: '💧', sunshinePoints: '☀️' };
    addToast(
      `Challenge complete! +${challenge.rewardAmount} ${icons[challenge.rewardType]} ${challenge.rewardType === 'seeds' ? 'seeds' : challenge.rewardType === 'waterDrops' ? 'water drops' : 'sunshine points'}`,
      'reward'
    );
    return true;
  }, [state, addToast, checkAndAwardAchievements]);

  // ---- Shop ----

  const purchaseItem = useCallback((shopItemId: string): boolean => {
    const item = SHOP_ITEMS.find(i => i.id === shopItemId);
    if (!item) return false;

    // Check affordability
    const balance = state.currency[item.priceType];
    if (balance < item.price) {
      const labels: Record<string, string> = { seeds: 'seeds', waterDrops: 'water drops', sunshinePoints: 'sunshine points' };
      addToast(`Not enough ${labels[item.priceType]}! Need ${item.price}.`, 'error', '💰');
      return false;
    }

    setState(prev => {
      const newCurrency = {
        ...prev.currency,
        [item.priceType]: prev.currency[item.priceType] - item.price,
      };

      let newInventory = { ...prev.inventory };

      if (item.plantId) {
        // Add seeds to inventory
        newInventory = {
          ...newInventory,
          seeds: {
            ...newInventory.seeds,
            [item.plantId]: (newInventory.seeds[item.plantId] ?? 0) + 3,
          },
        };
      } else if (item.decorationId) {
        newInventory = {
          ...newInventory,
          decorations: [...newInventory.decorations, item.decorationId],
        };
      }

      return {
        ...prev,
        currency: newCurrency,
        inventory: newInventory,
      };
    });

    addToast(`Purchased ${item.name}! 🛒`, 'success', '🛒');
    return true;
  }, [state, addToast]);

  // ---- Unlock Plant ----

  const unlockPlant = useCallback((plantId: string): boolean => {
    const plant = PLANTS.find(p => p.id === plantId);
    if (!plant || !plant.isLocked) return false;
    if (state.unlockedPlants.includes(plantId)) {
      addToast('Plant already unlocked!', 'info');
      return false;
    }
    const cost = plant.unlockCost ?? 0;
    if (state.currency.sunshinePoints < cost) {
      addToast(`Need ${cost} ☀️ sunshine points to unlock ${plant.name}!`, 'error');
      return false;
    }

    setState(prev => ({
      ...prev,
      currency: { ...prev.currency, sunshinePoints: prev.currency.sunshinePoints - cost },
      unlockedPlants: [...prev.unlockedPlants, plantId],
    }));

    addToast(`${plant.name} unlocked! 🌟 Seeds added to your collection.`, 'success', '🌟');
    return true;
  }, [state, addToast]);

  // ---- Unlock Area ----

  const unlockArea = useCallback((areaId: string): boolean => {
    const { canUnlock, reason } = canUnlockArea(areaId, state);
    if (!canUnlock) {
      addToast(reason, 'error', '🔒');
      return false;
    }
    const area = state.gardenAreas.find(a => a.id === areaId);
    if (!area) return false;

    setState(prev => {
      const newState = {
        ...prev,
        gardenAreas: prev.gardenAreas.map(a =>
          a.id === areaId ? { ...a, isUnlocked: true } : a
        ),
        currency: { ...prev.currency, sunshinePoints: prev.currency.sunshinePoints - area.unlockCost },
        gameProgress: {
          ...prev.gameProgress,
          areasUnlocked: prev.gameProgress.areasUnlocked + 1,
          milestones: [...prev.gameProgress.milestones, {
            id: `unlock_${areaId}`,
            label: `Unlocked ${area.name}! 🗺️`,
            timestamp: Date.now(),
          }],
        },
      };
      checkAndAwardAchievements(newState);
      return newState;
    });

    addToast(`${area.name} unlocked! 🗺️ Explore your new garden area.`, 'success', '🗺️');
    return true;
  }, [state, addToast, checkAndAwardAchievements]);

  const canUnlockAreaCheck = useCallback((areaId: string) =>
    canUnlockArea(areaId, state), [state]);

  // ---- Settings ----

  const updateSettings = useCallback((settings: Partial<GameSettings>) => {
    setState(prev => ({
      ...prev,
      settings: { ...prev.settings, ...settings },
    }));
  }, []);

  const updatePlayerName = useCallback((name: string) => {
    const trimmed = name.trim() || 'Guest Gardener';
    setState(prev => ({
      ...prev,
      profile: { ...prev.profile, name: trimmed },
      settings: { ...prev.settings, playerName: trimmed },
    }));
  }, []);

  const resetGame = useCallback(() => {
    clearStorage();
    setState(createDefaultState());
    addToast('Garden reset! Starting fresh 🌱', 'info');
  }, [addToast]);

  // ---- Mini-games ----

  const completeMiniGame = useCallback((game: 'memoryBloom' | 'gardenPuzzle', seedReward: number) => {
    setState(prev => {
      const newState = {
        ...prev,
        currency: { ...prev.currency, seeds: prev.currency.seeds + seedReward },
        miniGamesCompleted: {
          ...prev.miniGamesCompleted,
          [game]: prev.miniGamesCompleted[game] + 1,
        },
        gameProgress: {
          ...prev.gameProgress,
          miniGamesCompleted: prev.gameProgress.miniGamesCompleted + 1,
        },
      };
      checkAndAwardAchievements(newState);
      return newState;
    });
    addToast(`Mini-game complete! +${seedReward} seeds 🌱`, 'reward', '🎮');
  }, [addToast, checkAndAwardAchievements]);

  // ---- Utility ----

  const getDailyCount = useCallback(() => getDailyCompletedCount(state), [state]);

  const isChallengeCompleted = useCallback((id: string) => {
    const today = getTodayString();
    return state.dailyProgress.date === today &&
      state.dailyProgress.completedChallengeIds.includes(id);
  }, [state]);

  const hasEnoughSeeds = (count: number) => state.currency.seeds >= count;
  const hasEnoughWater = (count: number) => state.currency.waterDrops >= count;
  const hasEnoughSunshine = (count: number) => state.currency.sunshinePoints >= count;

  const dismissAchievement = useCallback(() => setNewAchievement(null), []);

  return (
    <GameContext.Provider value={{
      state,
      toasts,
      newAchievement,
      dismissAchievement,
      plantSeed,
      waterPlant,
      harvestPlant,
      completeChallenge,
      purchaseItem,
      unlockPlant,
      unlockArea,
      canUnlockAreaCheck,
      updateSettings,
      updatePlayerName,
      resetGame,
      completeMiniGame,
      addToast,
      getDailyCount,
      isChallengeCompleted,
      hasEnoughSeeds,
      hasEnoughWater,
      hasEnoughSunshine,
    }}>
      {children}
    </GameContext.Provider>
  );
};
