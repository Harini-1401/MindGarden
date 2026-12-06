// ============================================================
// CORE GAME TYPES
// ============================================================

export type PlantStage = 'empty' | 'seed' | 'sprout' | 'growing' | 'mature';
export type Rarity = 'common' | 'uncommon' | 'rare' | 'legendary';
export type ChallengeCategory = 'mindfulness' | 'gratitude' | 'physical' | 'creativity' | 'social';
export type CurrencyType = 'seeds' | 'waterDrops' | 'sunshinePoints';
export type ShopCategory = 'flowers' | 'trees' | 'decorations' | 'accessories';
export type GardenAreaId = 'main' | 'meadow' | 'butterfly' | 'pond' | 'greenhouse' | 'grove';

// ============================================================
// PLANT TYPES
// ============================================================

export interface PlantDefinition {
  id: string;
  name: string;
  description: string;
  seedCost: number;
  waterNeeded: number;        // how many waters to reach mature
  rarity: Rarity;
  unlockRequirement?: string; // description shown when locked
  unlockCost?: number;        // sunshine points to unlock
  color: string;              // primary color for SVG
  accentColor: string;
  isLocked: boolean;
}

export interface GardenPlot {
  id: string;
  areaId: GardenAreaId;
  plantId: string | null;      // which plant definition
  stage: PlantStage;
  waterCount: number;          // times watered
  plantedAt: number | null;    // timestamp
  harvestable: boolean;
}

export interface PlayerInventory {
  seeds: Record<string, number>;    // plantId -> count
  decorations: string[];            // decorationId[]
  placedDecorations: PlacedDecoration[];
}

export interface PlacedDecoration {
  id: string;
  decorationId: string;
  x: number;
  y: number;
}

// ============================================================
// GARDEN AREA
// ============================================================

export interface GardenArea {
  id: GardenAreaId;
  name: string;
  description: string;
  unlockRequirement: string;
  unlockCost: number;           // sunshine points
  isUnlocked: boolean;
  plots: GardenPlot[];
  backgroundClass: string;
}

// ============================================================
// CHALLENGE TYPES
// ============================================================

export interface Challenge {
  id: string;
  title: string;
  description: string;
  category: ChallengeCategory;
  rewardType: CurrencyType;
  rewardAmount: number;
  difficulty: 'easy' | 'medium' | 'hard';
  alternativeText?: string;
}

export interface DailyProgress {
  date: string;                     // YYYY-MM-DD
  completedChallengeIds: string[];
}

// ============================================================
// ACHIEVEMENT TYPES
// ============================================================

export interface Achievement {
  id: string;
  name: string;
  description: string;
  condition: string;
  isUnlocked: boolean;
  unlockedAt?: number;
  iconColor: string;
  iconBg: string;
}

// ============================================================
// SHOP TYPES
// ============================================================

export interface ShopItem {
  id: string;
  name: string;
  description: string;
  category: ShopCategory;
  price: number;
  priceType: CurrencyType;
  plantId?: string;      // if it's a seed purchase
  decorationId?: string; // if it's a decoration
  isPurchased: boolean;  // has player ever bought this (for one-time items)
}

export interface Decoration {
  id: string;
  name: string;
  description: string;
  svgPath: string;
  color: string;
}

// ============================================================
// PLAYER PROFILE
// ============================================================

export interface PlayerProfile {
  name: string;
  createdAt: number;
  lastPlayedAt: number;
}

export interface PlayerCurrency {
  seeds: number;
  waterDrops: number;
  sunshinePoints: number;
}

// ============================================================
// GAME PROGRESS
// ============================================================

export interface GameProgress {
  totalChallengesCompleted: number;
  totalPlantsGrown: number;
  totalPlantsWatered: number;
  totalSeedsCollected: number;
  areasUnlocked: number;
  achievementsEarned: number;
  miniGamesCompleted: number;
  milestones: Milestone[];
}

export interface Milestone {
  id: string;
  label: string;
  timestamp: number;
}

// ============================================================
// GAME SETTINGS
// ============================================================

export interface GameSettings {
  soundEnabled: boolean;
  musicEnabled: boolean;
  animationsEnabled: boolean;
  playerName: string;
}

// ============================================================
// MINI-GAME TYPES
// ============================================================

export interface MemoryCard {
  id: string;
  pairId: string;
  plantId: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export interface MemoryGameState {
  cards: MemoryCard[];
  moves: number;
  startTime: number | null;
  endTime: number | null;
  isComplete: boolean;
  flippedCards: string[];
}

export interface PuzzlePiece {
  id: string;
  label: string;
  correctIndex: number;
  currentIndex: number;
  color: string;
  icon: string;
}

export interface PuzzleGameState {
  pieces: PuzzlePiece[];
  isComplete: boolean;
  moves: number;
  startTime: number | null;
  endTime: number | null;
}

// ============================================================
// FULL GAME STATE
// ============================================================

export interface GameState {
  profile: PlayerProfile;
  currency: PlayerCurrency;
  inventory: PlayerInventory;
  gardenAreas: GardenArea[];
  dailyProgress: DailyProgress;
  achievements: Achievement[];
  gameProgress: GameProgress;
  settings: GameSettings;
  unlockedPlants: string[];  // plantIds player has unlocked
  miniGamesCompleted: { memoryBloom: number; gardenPuzzle: number };
  allTimeChallengeIds: string[];  // persistent history of all completed challenge IDs
}
