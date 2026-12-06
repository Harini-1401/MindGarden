import { useState } from 'react';
import { useGame } from '../context/GameContext';
import { CHALLENGES } from '../data/challenges';
import { ChallengeCategory } from '../types';
import { CheckCircle2, Circle, Info, Sprout, Droplets, Sun, ChevronDown } from 'lucide-react';

const CATEGORY_CONFIGS: Record<ChallengeCategory, { label: string; icon: string; color: string; bg: string }> = {
  mindfulness: { label: 'Mindfulness', icon: '🧘', color: 'text-purple-700', bg: 'bg-purple-50 border-purple-200' },
  gratitude: { label: 'Gratitude', icon: '💛', color: 'text-yellow-700', bg: 'bg-yellow-50 border-yellow-200' },
  physical: { label: 'Physical', icon: '🌿', color: 'text-green-700', bg: 'bg-green-50 border-green-200' },
  creativity: { label: 'Creativity', icon: '🎨', color: 'text-pink-700', bg: 'bg-pink-50 border-pink-200' },
  social: { label: 'Social', icon: '🤝', color: 'text-blue-700', bg: 'bg-blue-50 border-blue-200' },
};

const REWARD_ICONS: Record<string, string> = {
  seeds: '🌱',
  waterDrops: '💧',
  sunshinePoints: '☀️',
};

const REWARD_LABELS: Record<string, string> = {
  seeds: 'seeds',
  waterDrops: 'water drops',
  sunshinePoints: 'sunshine points',
};

export default function DailyChallenges() {
  const { completeChallenge, isChallengeCompleted, getDailyCount, state } = useGame();
  const [activeCategory, setActiveCategory] = useState<ChallengeCategory | 'all'>('all');
  const [showAlternative, setShowAlternative] = useState<string | null>(null);
  const [completing, setCompleting] = useState<string | null>(null);

  const dailyCompleted = getDailyCount();
  const totalChallenges = CHALLENGES.length;

  const filtered = activeCategory === 'all'
    ? CHALLENGES
    : CHALLENGES.filter(c => c.category === activeCategory);

  const handleComplete = (id: string) => {
    setCompleting(id);
    completeChallenge(id);
    setTimeout(() => setCompleting(null), 600);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="font-display text-3xl text-sage-700 mb-1">🌸 Daily Challenges</h1>
        <p className="text-sage-500 text-sm">Small acts of self-care grow into something beautiful.</p>
        <p className="text-xs text-gray-400 mt-1 italic">
          Note: These are gentle suggestions to support well-being. This game does not diagnose or treat any health condition.
        </p>
      </div>

      {/* Daily progress */}
      <div className="card mb-6 bg-gradient-to-r from-sage-50 to-lavender-50 border-sage-200">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h2 className="font-display text-lg text-sage-700">Today's Progress</h2>
            <p className="text-sm text-sage-500">{dailyCompleted} challenges completed today</p>
          </div>
          <div className="flex gap-3">
            <div className="text-center">
              <p className="text-2xl font-bold text-sage-600">{dailyCompleted}</p>
              <p className="text-xs text-gray-500">Today</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600">{state.gameProgress.totalChallengesCompleted}</p>
              <p className="text-xs text-gray-500">All time</p>
            </div>
          </div>
        </div>

        {/* Progress dots */}
        <div className="flex gap-2 mt-4 flex-wrap">
          {CHALLENGES.slice(0, 20).map(c => (
            <div
              key={c.id}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                isChallengeCompleted(c.id) ? 'bg-sage-500' : 'bg-gray-200'
              }`}
              title={c.title}
            />
          ))}
        </div>

        {dailyCompleted >= 3 && (
          <div className="mt-3 text-sm font-semibold text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
            🌟 Great job! You've completed 3+ challenges today!
          </div>
        )}
      </div>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setActiveCategory('all')}
          className={`px-3 py-1.5 rounded-xl text-sm font-semibold transition-all ${
            activeCategory === 'all' ? 'bg-sage-500 text-white shadow' : 'bg-white text-sage-600 border border-sage-200 hover:bg-sage-50'
          }`}
        >
          All
        </button>
        {Object.entries(CATEGORY_CONFIGS).map(([cat, cfg]) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat as ChallengeCategory)}
            className={`px-3 py-1.5 rounded-xl text-sm font-semibold transition-all flex items-center gap-1 ${
              activeCategory === cat
                ? 'bg-sage-500 text-white shadow'
                : `bg-white ${cfg.color} border border-sage-200 hover:bg-sage-50`
            }`}
          >
            {cfg.icon} {cfg.label}
          </button>
        ))}
      </div>

      {/* Challenge cards */}
      <div className="space-y-3">
        {filtered.map(challenge => {
          const isCompleted = isChallengeCompleted(challenge.id);
          const isBeingCompleted = completing === challenge.id;
          const cfg = CATEGORY_CONFIGS[challenge.category];

          return (
            <div
              key={challenge.id}
              className={`card transition-all duration-300 border-l-4 ${
                isCompleted
                  ? 'bg-green-50/80 border-l-sage-400 opacity-75'
                  : `${cfg.bg} border-l-transparent hover:shadow-md`
              } ${isBeingCompleted ? 'animate-celebrate' : ''}`}
            >
              <div className="flex items-start gap-3">
                {/* Completion indicator */}
                <div className="flex-shrink-0 mt-0.5">
                  {isCompleted ? (
                    <CheckCircle2 size={24} className="text-sage-500" />
                  ) : (
                    <Circle size={24} className="text-gray-300" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${cfg.bg} ${cfg.color}`}>
                      {cfg.icon} {cfg.label}
                    </span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      challenge.difficulty === 'easy' ? 'bg-green-100 text-green-600' :
                      challenge.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-600' :
                      'bg-red-100 text-red-600'
                    }`}>
                      {challenge.difficulty}
                    </span>
                  </div>

                  <h3 className={`font-bold text-base mb-1 ${isCompleted ? 'text-sage-500 line-through' : 'text-gray-800'}`}>
                    {challenge.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">{challenge.description}</p>

                  {/* Alternative option */}
                  {challenge.alternativeText && (
                    <div>
                      <button
                        onClick={() => setShowAlternative(showAlternative === challenge.id ? null : challenge.id)}
                        className="text-xs text-blue-500 hover:text-blue-700 flex items-center gap-1 mb-1"
                      >
                        <Info size={12} />
                        Alternative option
                        <ChevronDown size={12} className={`transition-transform ${showAlternative === challenge.id ? 'rotate-180' : ''}`} />
                      </button>
                      {showAlternative === challenge.id && (
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-2 mb-2 text-xs text-blue-700 italic animate-fadeIn">
                          💙 {challenge.alternativeText}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    {/* Reward */}
                    <div className="flex items-center gap-1 text-sm font-semibold text-amber-700 bg-amber-50 px-2 py-1 rounded-lg">
                      <span>{REWARD_ICONS[challenge.rewardType]}</span>
                      <span>+{challenge.rewardAmount} {REWARD_LABELS[challenge.rewardType]}</span>
                    </div>

                    {/* Complete button */}
                    {!isCompleted && (
                      <button
                        onClick={() => handleComplete(challenge.id)}
                        className="btn-primary text-sm py-1.5 px-4"
                      >
                        Mark Complete ✓
                      </button>
                    )}

                    {isCompleted && (
                      <span className="text-xs text-sage-600 font-semibold">✅ Completed today</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer note */}
      <div className="mt-6 text-center text-xs text-gray-400 italic px-4">
        Take your time. There's no rush and no penalty for skipping. Every small step counts. 🌱
      </div>
    </div>
  );
}
