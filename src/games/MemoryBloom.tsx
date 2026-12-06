import { useState, useEffect, useCallback, useRef } from 'react';
import { MemoryCard } from '../types';
import { formatDuration } from '../utils/dateUtils';
import { RefreshCw, Trophy, Clock, Zap } from 'lucide-react';

const PLANT_PAIRS = [
  { id: 'sunflower', emoji: '🌻', name: 'Sunflower', color: '#FFD700' },
  { id: 'daisy', emoji: '🌼', name: 'Daisy', color: '#FFFFFF' },
  { id: 'tulip', emoji: '🌷', name: 'Tulip', color: '#FF9EB5' },
  { id: 'rose', emoji: '🌹', name: 'Rose', color: '#E63946' },
  { id: 'lavender', emoji: '💐', name: 'Lavender', color: '#9B72CF' },
  { id: 'leaf', emoji: '🍃', name: 'Leaf', color: '#228B22' },
  { id: 'mushroom', emoji: '🍄', name: 'Mushroom', color: '#FF7043' },
  { id: 'butterfly', emoji: '🦋', name: 'Butterfly', color: '#FF9EB5' },
];

const DIFFICULTY_CONFIGS = {
  easy: { pairs: 4, label: 'Easy', grid: 'grid-cols-4' },
  medium: { pairs: 6, label: 'Medium', grid: 'grid-cols-4' },
  hard: { pairs: 8, label: 'Hard', grid: 'grid-cols-4 sm:grid-cols-4' },
};

function createCards(pairs: number): MemoryCard[] {
  const selected = PLANT_PAIRS.slice(0, pairs);
  const cards: MemoryCard[] = [];
  selected.forEach(plant => {
    ['a', 'b'].forEach(variant => {
      cards.push({
        id: `${plant.id}_${variant}`,
        pairId: plant.id,
        plantId: plant.id,
        isFlipped: false,
        isMatched: false,
      });
    });
  });
  // Shuffle
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}

interface MemoryBloomProps {
  onComplete: (seeds: number) => void;
}

export default function MemoryBloom({ onComplete }: MemoryBloomProps) {
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [cards, setCards] = useState<MemoryCard[]>([]);
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [started, setStarted] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const config = DIFFICULTY_CONFIGS[difficulty];

  const startGame = useCallback(() => {
    const newCards = createCards(config.pairs);
    setCards(newCards);
    setFlippedIds([]);
    setMoves(0);
    setMatches(0);
    setStartTime(null);
    setElapsed(0);
    setIsComplete(false);
    setIsLocked(false);
    setStarted(true);
  }, [config.pairs]);

  useEffect(() => {
    if (startTime && !isComplete) {
      timerRef.current = setInterval(() => {
        setElapsed(Date.now() - startTime);
      }, 100);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [startTime, isComplete]);

  const handleCardFlip = (cardId: string) => {
    if (isLocked || isComplete) return;
    const card = cards.find(c => c.id === cardId);
    if (!card || card.isFlipped || card.isMatched) return;
    if (flippedIds.includes(cardId)) return;

    if (!startTime) setStartTime(Date.now());

    const newFlipped = [...flippedIds, cardId];
    setFlippedIds(newFlipped);

    setCards(prev => prev.map(c => c.id === cardId ? { ...c, isFlipped: true } : c));

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      setIsLocked(true);

      const [firstId, secondId] = newFlipped;
      const first = cards.find(c => c.id === firstId)!;
      const second = cards.find(c => c.id === secondId)!;

      if (first.pairId === second.pairId) {
        // Match!
        setTimeout(() => {
          setCards(prev => prev.map(c =>
            c.id === firstId || c.id === secondId ? { ...c, isMatched: true } : c
          ));
          setFlippedIds([]);
          setIsLocked(false);
          const newMatches = matches + 1;
          setMatches(newMatches);
          if (newMatches === config.pairs) {
            setIsComplete(true);
            if (timerRef.current) clearInterval(timerRef.current);
          }
        }, 500);
      } else {
        // No match — flip back
        setTimeout(() => {
          setCards(prev => prev.map(c =>
            c.id === firstId || c.id === secondId ? { ...c, isFlipped: false } : c
          ));
          setFlippedIds([]);
          setIsLocked(false);
        }, 1000);
      }
    }
  };

  const seedReward = difficulty === 'easy' ? 10 : difficulty === 'medium' ? 15 : 20;

  if (!started) {
    return (
      <div className="max-w-lg mx-auto text-center">
        <div className="text-6xl mb-4">🃏</div>
        <h2 className="font-display text-2xl text-sage-700 mb-2">Memory Bloom</h2>
        <p className="text-gray-600 mb-6">
          Flip cards to find matching pairs of garden plants. Find all pairs to win!
        </p>
        <div className="grid grid-cols-3 gap-3 mb-6">
          {(['easy', 'medium', 'hard'] as const).map(d => (
            <button
              key={d}
              onClick={() => setDifficulty(d)}
              className={`p-3 rounded-xl border-2 transition-all ${
                difficulty === d
                  ? 'border-sage-500 bg-sage-50 text-sage-700'
                  : 'border-gray-200 hover:border-sage-300'
              }`}
            >
              <p className="font-bold capitalize">{d}</p>
              <p className="text-xs text-gray-500">{DIFFICULTY_CONFIGS[d].pairs} pairs</p>
              <p className="text-xs text-amber-600">+{d === 'easy' ? 10 : d === 'medium' ? 15 : 20} 🌱</p>
            </button>
          ))}
        </div>
        <button onClick={startGame} className="btn-primary w-full text-lg py-3">
          Start Game 🌸
        </button>
      </div>
    );
  }

  if (isComplete) {
    return (
      <div className="max-w-lg mx-auto text-center animate-slideUp">
        <div className="text-6xl mb-4 animate-bounce-gentle">🎉</div>
        <h2 className="font-display text-3xl text-sage-700 mb-2">Well done!</h2>
        <p className="text-gray-600 mb-6">You found all the matching pairs!</p>
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-sage-50 rounded-xl p-4">
            <Zap size={24} className="text-sage-500 mx-auto mb-1" />
            <p className="text-2xl font-bold text-sage-600">{moves}</p>
            <p className="text-xs text-gray-500">Moves</p>
          </div>
          <div className="bg-blue-50 rounded-xl p-4">
            <Clock size={24} className="text-blue-500 mx-auto mb-1" />
            <p className="text-2xl font-bold text-blue-600">{formatDuration(elapsed)}</p>
            <p className="text-xs text-gray-500">Time</p>
          </div>
          <div className="bg-yellow-50 rounded-xl p-4">
            <Trophy size={24} className="text-yellow-500 mx-auto mb-1" />
            <p className="text-2xl font-bold text-yellow-600">+{seedReward}</p>
            <p className="text-xs text-gray-500">Seeds earned</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => { onComplete(seedReward); setStarted(false); }}
            className="btn-reward flex-1"
          >
            Claim +{seedReward} 🌱 Seeds
          </button>
          <button onClick={startGame} className="btn-secondary flex-1">
            <RefreshCw size={16} className="inline mr-1" />
            Play Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto">
      {/* HUD */}
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <div className="flex gap-3">
          <span className="text-sm font-semibold text-gray-600">Moves: <strong>{moves}</strong></span>
          <span className="text-sm font-semibold text-gray-600">Pairs: <strong>{matches}/{config.pairs}</strong></span>
        </div>
        <div className="flex items-center gap-2">
          <Clock size={14} className="text-blue-500" />
          <span className="text-sm font-semibold text-gray-600">{formatDuration(elapsed)}</span>
          <button
            onClick={() => { setStarted(false); setIsComplete(false); }}
            className="p-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
            aria-label="Restart"
          >
            <RefreshCw size={14} />
          </button>
        </div>
      </div>

      {/* Progress */}
      <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
        <div
          className="bg-sage-500 h-2 rounded-full transition-all duration-500"
          style={{ width: `${(matches / config.pairs) * 100}%` }}
        />
      </div>

      {/* Card grid */}
      <div className={`grid ${config.grid} gap-2 sm:gap-3`}>
        {cards.map(card => {
          const plantData = PLANT_PAIRS.find(p => p.id === card.pairId)!;
          return (
            <button
              key={card.id}
              onClick={() => handleCardFlip(card.id)}
              disabled={card.isFlipped || card.isMatched || isLocked}
              aria-label={card.isFlipped || card.isMatched ? plantData.name : 'Hidden card'}
              className={`
                aspect-square rounded-xl border-2 flex items-center justify-center text-2xl sm:text-3xl
                transition-all duration-300 font-bold select-none
                ${card.isMatched
                  ? 'bg-green-50 border-green-300 scale-95'
                  : card.isFlipped
                  ? 'bg-white border-sage-400 shadow-md'
                  : 'bg-gradient-to-br from-sage-400 to-sage-500 border-sage-600 cursor-pointer hover:scale-105 hover:shadow-md text-transparent'
                }
              `}
            >
              {(card.isFlipped || card.isMatched) ? (
                <span className={card.isMatched ? 'opacity-70' : ''}>{plantData.emoji}</span>
              ) : (
                <span className="text-sage-200">🌿</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
