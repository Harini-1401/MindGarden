import { useEffect } from 'react';
import { useGame } from '../context/GameContext';
import { Trophy } from 'lucide-react';

export default function AchievementPopup() {
  const { newAchievement, dismissAchievement } = useGame();

  useEffect(() => {
    if (newAchievement) {
      const timer = setTimeout(dismissAchievement, 5000);
      return () => clearTimeout(timer);
    }
  }, [newAchievement, dismissAchievement]);

  if (!newAchievement) return null;

  const { achievement } = newAchievement;

  return (
    <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 achievement-pop pointer-events-none">
      <div
        className="glass-panel rounded-2xl shadow-2xl px-6 py-4 border-2 border-yellow-300 max-w-sm w-full mx-4"
        style={{ background: 'linear-gradient(135deg, #fffde7, #fff9c4)' }}
      >
        <div className="flex items-center gap-4">
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg flex-shrink-0"
            style={{ backgroundColor: achievement.iconBg }}
          >
            <Trophy size={28} style={{ color: achievement.iconColor }} />
          </div>
          <div>
            <p className="text-xs font-bold text-amber-600 uppercase tracking-wider mb-0.5">
              🏆 Achievement Unlocked!
            </p>
            <h3 className="font-display text-lg text-amber-800">{achievement.name}</h3>
            <p className="text-xs text-amber-700 mt-0.5">{achievement.description}</p>
          </div>
        </div>
        <div className="flex justify-center mt-3 gap-1">
          {['✨', '⭐', '✨', '⭐', '✨'].map((s, i) => (
            <span key={i} className="animate-bounce-gentle" style={{ animationDelay: `${i * 0.1}s` }}>{s}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
