import { useGame } from '../context/GameContext';
import ProgressBar from '../components/ProgressBar';
import { formatDate } from '../utils/dateUtils';
import { Sprout, Droplets, Sun, Trophy, Map, Gamepad2, CheckCircle2, Clock } from 'lucide-react';

export default function MyProgress() {
  const { state } = useGame();
  const { gameProgress, achievements, gardenAreas, miniGamesCompleted } = state;

  const unlockedAreas = gardenAreas.filter(a => a.isUnlocked).length;
  const totalAreas = gardenAreas.length;
  const unlockedAchievements = achievements.filter(a => a.isUnlocked).length;
  const totalAchievements = achievements.length;

  const stats = [
    {
      icon: CheckCircle2,
      label: 'Challenges Completed',
      value: gameProgress.totalChallengesCompleted,
      max: 50,
      color: '#5a9e5a',
      bg: 'bg-green-50',
      iconColor: 'text-green-600',
    },
    {
      icon: Sprout,
      label: 'Plants Grown',
      value: gameProgress.totalPlantsGrown,
      max: 20,
      color: '#3d843d',
      bg: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
    },
    {
      icon: Droplets,
      label: 'Plants Watered',
      value: gameProgress.totalPlantsWatered,
      max: 50,
      color: '#2196F3',
      bg: 'bg-blue-50',
      iconColor: 'text-blue-600',
    },
    {
      icon: Sun,
      label: 'Seeds Collected',
      value: gameProgress.totalSeedsCollected,
      max: 200,
      color: '#FF9800',
      bg: 'bg-yellow-50',
      iconColor: 'text-yellow-600',
    },
    {
      icon: Map,
      label: 'Areas Unlocked',
      value: unlockedAreas,
      max: totalAreas,
      color: '#FF6B35',
      bg: 'bg-orange-50',
      iconColor: 'text-orange-600',
    },
    {
      icon: Trophy,
      label: 'Achievements Earned',
      value: unlockedAchievements,
      max: totalAchievements,
      color: '#FFC107',
      bg: 'bg-amber-50',
      iconColor: 'text-amber-600',
    },
    {
      icon: Gamepad2,
      label: 'Mini-Games Completed',
      value: gameProgress.miniGamesCompleted,
      max: 10,
      color: '#9C27B0',
      bg: 'bg-purple-50',
      iconColor: 'text-purple-600',
    },
  ];

  const dailyChallengesCompleted = state.dailyProgress.completedChallengeIds.length;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="font-display text-3xl text-sage-700 mb-1">📊 My Progress</h1>
        <p className="text-sage-500 text-sm">Your journey through the garden, one step at a time.</p>
        <p className="text-xs text-gray-400 mt-1 italic">
          Progress reflects your in-game activities. It is not a measure of personal wellness.
        </p>
      </div>

      {/* Gardener profile */}
      <div className="card mb-6 bg-gradient-to-r from-sage-50 to-green-50 border-sage-200">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-sage-200 flex items-center justify-center text-3xl shadow-inner">
            🌿
          </div>
          <div>
            <h2 className="font-display text-xl text-sage-800">{state.profile.name}</h2>
            <p className="text-sm text-sage-500">
              Gardening since {formatDate(state.profile.createdAt)}
            </p>
            <div className="flex gap-2 mt-1 flex-wrap">
              <span className="text-xs bg-sage-100 text-sage-700 px-2 py-0.5 rounded-full font-semibold">
                🌱 {gameProgress.totalPlantsGrown} plants grown
              </span>
              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-semibold">
                💧 {gameProgress.totalPlantsWatered} times watered
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Today's activity */}
      <div className="card mb-6 border-purple-200 bg-purple-50/50">
        <h3 className="font-display text-lg text-purple-700 mb-3">Today's Activity</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <TodayCard label="Challenges done" value={dailyChallengesCompleted} icon="✅" color="text-green-600" />
          <TodayCard label="Seeds 🌱" value={state.currency.seeds} icon="🌱" color="text-sage-600" />
          <TodayCard label="Water 💧" value={state.currency.waterDrops} icon="💧" color="text-blue-600" />
        </div>
      </div>

      {/* Stats with progress bars */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {stats.map(stat => (
          <div key={stat.label} className={`${stat.bg} rounded-2xl p-4 border border-gray-100`}>
            <div className="flex items-center gap-2 mb-2">
              <stat.icon size={20} className={stat.iconColor} />
              <span className="font-semibold text-sm text-gray-700">{stat.label}</span>
            </div>
            <p className={`text-3xl font-bold mb-2 ${stat.iconColor}`}>{stat.value}</p>
            <ProgressBar
              value={stat.value}
              max={stat.max}
              color={stat.color}
              showText={true}
              size="sm"
            />
          </div>
        ))}
      </div>

      {/* Mini-games section */}
      <div className="card mb-6 border-purple-200">
        <h3 className="font-display text-lg text-purple-700 mb-3">🎮 Mini-Games</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-purple-50 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold text-purple-700">{miniGamesCompleted.memoryBloom}</p>
            <p className="text-xs text-purple-500">Memory Bloom completions</p>
          </div>
          <div className="bg-blue-50 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold text-blue-700">{miniGamesCompleted.gardenPuzzle}</p>
            <p className="text-xs text-blue-500">Garden Puzzle completions</p>
          </div>
        </div>
      </div>

      {/* Milestones timeline */}
      <div className="card">
        <h3 className="font-display text-lg text-sage-700 mb-4 flex items-center gap-2">
          <Clock size={20} />
          Garden Journey Timeline
        </h3>
        {gameProgress.milestones.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-4">No milestones yet. Start planting! 🌱</p>
        ) : (
          <div className="relative pl-6">
            <div className="absolute left-2 top-0 bottom-0 w-0.5 bg-sage-200" />
            {gameProgress.milestones.slice().reverse().map((milestone, i) => (
              <div key={milestone.id} className="relative mb-4 animate-fadeIn" style={{animationDelay: `${i * 0.05}s`}}>
                <div className="absolute -left-4 top-1 w-3 h-3 rounded-full bg-sage-400 border-2 border-white shadow" />
                <div className="bg-sage-50 rounded-xl px-3 py-2 border border-sage-100">
                  <p className="font-semibold text-sm text-sage-700">{milestone.label}</p>
                  <p className="text-xs text-gray-400">{formatDate(milestone.timestamp)}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function TodayCard({ label, value, icon, color }: { label: string; value: number; icon: string; color: string }) {
  return (
    <div className="bg-white rounded-xl p-3 text-center border border-purple-100">
      <p className="text-xl">{icon}</p>
      <p className={`text-2xl font-bold ${color}`}>{value}</p>
      <p className="text-xs text-gray-500">{label}</p>
    </div>
  );
}
