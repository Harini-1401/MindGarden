import { GameState, PlantStage, GardenArea, Achievement } from '../types';
import { PLANTS } from '../data/plants';
import { CHALLENGES } from '../data/challenges';
import { getTodayString } from './dateUtils';

// ---- Plant stage helpers ----

export const getNextStage = (current: PlantStage): PlantStage => {
  const stages: PlantStage[] = ['empty', 'seed', 'sprout', 'growing', 'mature'];
  const idx = stages.indexOf(current);
  if (idx < stages.length - 1) return stages[idx + 1];
  return current;
};

export const canWater = (waterCount: number, plantId: string): boolean => {
  const plant = PLANTS.find(p => p.id === plantId);
  if (!plant) return false;
  return waterCount < plant.waterNeeded;
};

export const getWaterProgress = (waterCount: number, plantId: string): number => {
  const plant = PLANTS.find(p => p.id === plantId);
  if (!plant || plant.waterNeeded === 0) return 100;
  return Math.min(100, Math.round((waterCount / plant.waterNeeded) * 100));
};

export const getStageFromWatering = (waterCount: number, plantId: string): PlantStage => {
  const plant = PLANTS.find(p => p.id === plantId);
  if (!plant) return 'seed';
  const pct = waterCount / plant.waterNeeded;
  if (pct >= 1) return 'mature';
  if (pct >= 0.6) return 'growing';
  if (pct >= 0.3) return 'sprout';
  return 'seed';
};

// ---- Challenge helpers ----

export const isChallengeCompletedToday = (state: GameState, challengeId: string): boolean => {
  const today = getTodayString();
  if (state.dailyProgress.date !== today) return false;
  return state.dailyProgress.completedChallengeIds.includes(challengeId);
};

export const getDailyCompletedCount = (state: GameState): number => {
  const today = getTodayString();
  if (state.dailyProgress.date !== today) return 0;
  return state.dailyProgress.completedChallengeIds.length;
};

// ---- Achievement check ----

export const checkAchievements = (state: GameState): Achievement[] => {
  const updated = state.achievements.map(ach => {
    if (ach.isUnlocked) return ach;

    let shouldUnlock = false;

    switch (ach.id) {
      case 'first_seed': {
        const anyPlanted = state.gardenAreas.some(area =>
          area.plots.some(p => p.plantId !== null)
        );
        shouldUnlock = anyPlanted;
        break;
      }
      case 'little_gardener': {
        shouldUnlock = state.gameProgress.totalPlantsGrown >= 1;
        break;
      }
      case 'water_of_life': {
        shouldUnlock = state.gameProgress.totalPlantsWatered >= 5;
        break;
      }
      case 'garden_explorer': {
        shouldUnlock = state.gameProgress.areasUnlocked >= 2;
        break;
      }
      case 'mindful_moment': {
        shouldUnlock = (state.allTimeChallengeIds ?? state.dailyProgress.completedChallengeIds).some(id => {
          const ch = CHALLENGES.find(c => c.id === id);
          return ch?.category === 'mindfulness';
        });
        break;
      }
      case 'daily_bloom': {
        const today = getTodayString();
        const todayCount = state.dailyProgress.date === today
          ? state.dailyProgress.completedChallengeIds.length
          : 0;
        shouldUnlock = todayCount >= 3;
        break;
      }
      case 'nature_lover': {
        const allPlantedIds = new Set<string>();
        state.gardenAreas.forEach(area =>
          area.plots.forEach(p => { if (p.plantId) allPlantedIds.add(p.plantId); })
        );
        shouldUnlock = allPlantedIds.size >= 5;
        break;
      }
      case 'gratitude_grower': {
        const allIds = state.allTimeChallengeIds ?? state.dailyProgress.completedChallengeIds;
        const gratitudeChallenges = CHALLENGES.filter(c => c.category === 'gratitude').map(c => c.id);
        const completedGratitude = allIds.filter(id => gratitudeChallenges.includes(id)).length;
        shouldUnlock = completedGratitude >= 3;
        break;
      }
      case 'hydration_hero': {
        // Track via total plants watered and total challenges
        shouldUnlock = state.gameProgress.totalPlantsWatered >= 10 || state.gameProgress.totalChallengesCompleted >= 8;
        break;
      }
      case 'sunshine_collector': {
        shouldUnlock = state.currency.sunshinePoints >= 30;
        break;
      }
      case 'memory_master': {
        shouldUnlock = state.miniGamesCompleted.memoryBloom >= 1;
        break;
      }
      case 'puzzle_solver': {
        shouldUnlock = state.miniGamesCompleted.gardenPuzzle >= 1;
        break;
      }
      case 'ten_challenges': {
        shouldUnlock = state.gameProgress.totalChallengesCompleted >= 10;
        break;
      }
      case 'garden_master': {
        shouldUnlock = state.gameProgress.areasUnlocked >= 3;
        break;
      }
      case 'creative_spirit': {
        const allIds2 = state.allTimeChallengeIds ?? state.dailyProgress.completedChallengeIds;
        const creativeChallenges = CHALLENGES.filter(c => c.category === 'creativity').map(c => c.id);
        const completedCreative = allIds2.filter(id => creativeChallenges.includes(id)).length;
        shouldUnlock = completedCreative >= 3;
        break;
      }
      case 'social_butterfly': {
        const allIds3 = state.allTimeChallengeIds ?? state.dailyProgress.completedChallengeIds;
        const socialChallenges = CHALLENGES.filter(c => c.category === 'social').map(c => c.id);
        const completedSocial = allIds3.filter(id => socialChallenges.includes(id)).length;
        shouldUnlock = completedSocial >= 3;
        break;
      }
    }

    if (shouldUnlock) {
      return { ...ach, isUnlocked: true, unlockedAt: Date.now() };
    }
    return ach;
  });

  return updated;
};

// ---- Area unlock checks ----

export const canUnlockArea = (areaId: string, state: GameState): { canUnlock: boolean; reason: string } => {
  const area = state.gardenAreas.find(a => a.id === areaId);
  if (!area) return { canUnlock: false, reason: 'Area not found' };
  if (area.isUnlocked) return { canUnlock: false, reason: 'Already unlocked' };
  if (state.currency.sunshinePoints < area.unlockCost) {
    return { canUnlock: false, reason: `Need ${area.unlockCost} ☀️ (have ${state.currency.sunshinePoints})` };
  }

  switch (areaId) {
    case 'meadow': {
      const maturePlants = countMaturePlants(state.gardenAreas);
      if (maturePlants < 2) return { canUnlock: false, reason: `Grow 2 mature plants (${maturePlants}/2)` };
      break;
    }
    case 'butterfly': {
      const species = countUniqueSpecies(state.gardenAreas);
      if (species < 5) return { canUnlock: false, reason: `Plant 5 different species (${species}/5)` };
      break;
    }
    case 'pond': {
      if (state.gameProgress.totalChallengesCompleted < 10) {
        return { canUnlock: false, reason: `Complete 10 challenges (${state.gameProgress.totalChallengesCompleted}/10)` };
      }
      break;
    }
    case 'greenhouse': {
      // Check cumulative sunshine points earned (not just current balance)
      break;
    }
    case 'grove': {
      const unlocked = state.gardenAreas.filter(a => a.isUnlocked).length;
      if (unlocked < 4) return { canUnlock: false, reason: `Unlock 4 areas first (${unlocked - 1}/4)` };
      break;
    }
  }

  return { canUnlock: true, reason: 'Ready to unlock!' };
};

const countMaturePlants = (areas: GardenArea[]): number => {
  return areas.reduce((count, area) =>
    count + area.plots.filter(p => p.stage === 'mature').length, 0);
};

const countUniqueSpecies = (areas: GardenArea[]): number => {
  const species = new Set<string>();
  areas.forEach(area => area.plots.forEach(p => { if (p.plantId) species.add(p.plantId); }));
  return species.size;
};
