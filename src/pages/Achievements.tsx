import { useGame } from '../context/GameContext';
import { Trophy, Lock } from 'lucide-react';
import { formatDate } from '../utils/dateUtils';

const BADGE_ICONS: Record<string, string> = {
  first_seed: '🌱',
  little_gardener: '🌸',
  water_of_life: '💧',
  garden_explorer: '🗺️',
  mindful_moment: '🧘',
  daily_bloom: '🌼',
  nature_lover: '🦋',
  gratitude_grower: '💛',
  hydration_hero: '💦',
  sunshine_collector: '☀️',
  memory_master: '🃏',
  puzzle_solver: '🧩',
  ten_challenges: '⭐',
  garden_master: '👑',
  creative_spirit: '🎨',
  social_butterfly: '🤝',
};

export default function Achievements() {
  const { state } = useGame();
  const unlocked = state.achievements.filter(a => a.isUnlocked);
  const locked = state.achievements.filter(a => !a.isUnlocked);

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="font-display text-3xl text-sage-700 mb-1">🏆 Achievements</h1>
        <p className="text-sage-500 text-sm">Celebrate your wellness journey milestones.</p>
      </div>

      {/* Progress summary */}
      <div className="card mb-6 bg-gradient-to-r from-yellow-50 to-amber-50 border-yellow-200">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="font-display text-xl text-amber-700">Your Badges</h2>
            <p className="text-sm text-amber-600">{unlocked.length} of {state.achievements.length} unlocked</p>
          </div>
          <div className="text-4xl font-bold text-amber-600">{unlocked.length}/{state.achievements.length}</div>
        </div>

        {/* Progress bar */}
        <div className="mt-3 w-full bg-amber-100 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-yellow-400 to-amber-500 h-3 rounded-full transition-all duration-700"
            style={{ width: `${(unlocked.length / state.achievements.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Unlocked badges */}
      {unlocked.length > 0 && (
        <section className="mb-8">
          <h2 className="font-display text-xl text-sage-700 mb-4">🌟 Unlocked ({unlocked.length})</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {unlocked.map(ach => (
              <AchievementCard key={ach.id} achievement={ach} unlocked icon={BADGE_ICONS[ach.id] ?? '🏅'} />
            ))}
          </div>
        </section>
      )}

      {/* Locked badges */}
      {locked.length > 0 && (
        <section>
          <h2 className="font-display text-xl text-gray-500 mb-4">🔒 Still to Unlock ({locked.length})</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {locked.map(ach => (
              <AchievementCard key={ach.id} achievement={ach} unlocked={false} icon={BADGE_ICONS[ach.id] ?? '🏅'} />
            ))}
          </div>
        </section>
      )}

      {unlocked.length === state.achievements.length && (
        <div className="mt-6 text-center card bg-gradient-to-r from-yellow-50 to-pink-50 border-yellow-200">
          <p className="text-3xl mb-2">🎉</p>
          <p className="font-display text-xl text-amber-700">All badges unlocked!</p>
          <p className="text-sm text-amber-600">You're a true garden master. Well done!</p>
        </div>
      )}
    </div>
  );
}

function AchievementCard({ achievement, unlocked, icon }: {
  achievement: { name: string; description: string; condition: string; iconColor: string; iconBg: string; unlockedAt?: number };
  unlocked: boolean;
  icon: string;
}) {
  return (
    <div className={`rounded-2xl p-4 flex flex-col items-center text-center border-2 transition-all duration-300
      ${unlocked
        ? 'bg-white border-yellow-300 shadow-md hover:shadow-lg hover:-translate-y-1'
        : 'bg-gray-50 border-gray-200 opacity-60'
      }`}
    >
      {/* Badge icon */}
      <div
        className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl mb-3 shadow-inner
          ${unlocked ? 'shadow-md' : 'grayscale'}`}
        style={{ backgroundColor: unlocked ? achievement.iconBg : '#f0f0f0' }}
      >
        {unlocked ? icon : <Lock size={24} className="text-gray-400" />}
      </div>

      <h3 className={`font-bold text-sm mb-1 ${unlocked ? 'text-gray-800' : 'text-gray-500'}`}>
        {achievement.name}
      </h3>
      <p className={`text-xs mb-2 ${unlocked ? 'text-gray-600' : 'text-gray-400'}`}>
        {achievement.description}
      </p>

      {!unlocked && (
        <p className="text-xs text-purple-500 font-semibold italic">
          {achievement.condition}
        </p>
      )}

      {unlocked && achievement.unlockedAt && (
        <p className="text-xs text-green-600 font-semibold">
          ✅ {formatDate(achievement.unlockedAt)}
        </p>
      )}

      {unlocked && (
        <div className="mt-2 w-full flex justify-center">
          <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full font-semibold">
            Earned ✨
          </span>
        </div>
      )}
    </div>
  );
}
