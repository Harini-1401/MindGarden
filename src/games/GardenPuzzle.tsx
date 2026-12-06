import { useState, useCallback } from 'react';
import { RefreshCw, Trophy, ArrowUp, ArrowDown, Check } from 'lucide-react';

// Puzzle: arrange the garden care steps in correct seasonal/logical order
const PUZZLE_SEQUENCES = [
  {
    id: 'plant_lifecycle',
    title: 'Plant Life Cycle',
    description: 'Arrange these stages of plant growth in the correct order.',
    items: [
      { id: 'harvest', label: '🌾 Harvest the plant', correctIndex: 4, color: '#FFD700', hint: 'Last stage of growth' },
      { id: 'water', label: '💧 Water the seed', correctIndex: 1, color: '#7ec8e3', hint: 'Second step' },
      { id: 'bloom', label: '🌸 Watch it bloom', correctIndex: 3, color: '#FF9EB5', hint: 'Fourth step' },
      { id: 'plant', label: '🌱 Plant the seed', correctIndex: 0, color: '#5a9e5a', hint: 'First step' },
      { id: 'grow', label: '🌿 Watch it grow', correctIndex: 2, color: '#228B22', hint: 'Third step' },
    ],
  },
  {
    id: 'morning_routine',
    title: 'Morning Garden Routine',
    description: 'Put these morning garden activities in a natural, calming order.',
    items: [
      { id: 'harvest2', label: '🧺 Gather herbs for tea', correctIndex: 4, color: '#c8a97a', hint: 'End your morning' },
      { id: 'plan', label: '📋 Plan the garden', correctIndex: 0, color: '#9B72CF', hint: 'Start by planning' },
      { id: 'water2', label: '💧 Water the plants', correctIndex: 2, color: '#7ec8e3', hint: 'Third activity' },
      { id: 'weed', label: '🌿 Clear weeds gently', correctIndex: 3, color: '#5a9e5a', hint: 'Fourth activity' },
      { id: 'tools', label: '🛠️ Prepare your tools', correctIndex: 1, color: '#a0714f', hint: 'Second activity' },
    ],
  },
  {
    id: 'seasons',
    title: 'Garden Seasons',
    description: 'Order the seasons as the garden experiences them through the year.',
    items: [
      { id: 'autumn', label: '🍂 Autumn — harvest time', correctIndex: 2, color: '#FF6B35', hint: 'Third season' },
      { id: 'winter', label: '❄️ Winter — rest and plan', correctIndex: 3, color: '#90caf9', hint: 'Last season' },
      { id: 'spring', label: '🌸 Spring — planting begins', correctIndex: 0, color: '#FF9EB5', hint: 'First season' },
      { id: 'summer', label: '☀️ Summer — full bloom', correctIndex: 1, color: '#FFD700', hint: 'Second season' },
    ],
  },
];

interface GardenPuzzleProps {
  onComplete: (seeds: number) => void;
}

export default function GardenPuzzle({ onComplete }: GardenPuzzleProps) {
  const [puzzleIndex, setPuzzleIndex] = useState(0);
  const [items, setItems] = useState<typeof PUZZLE_SEQUENCES[0]['items']>([]);
  const [moves, setMoves] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [started, setStarted] = useState(false);
  const [showHints, setShowHints] = useState(false);

  const puzzle = PUZZLE_SEQUENCES[puzzleIndex];

  const startGame = useCallback(() => {
    // Shuffle items
    const shuffled = [...puzzle.items].sort(() => Math.random() - 0.5);
    setItems(shuffled);
    setMoves(0);
    setIsComplete(false);
    setStarted(true);
    setShowHints(false);
  }, [puzzle]);

  const moveItem = (index: number, direction: 'up' | 'down') => {
    const newItems = [...items];
    const swapIndex = direction === 'up' ? index - 1 : index + 1;
    if (swapIndex < 0 || swapIndex >= newItems.length) return;
    [newItems[index], newItems[swapIndex]] = [newItems[swapIndex], newItems[index]];
    setItems(newItems);
    setMoves(m => m + 1);
  };

  const checkAnswer = () => {
    const correct = items.every((item, i) => item.correctIndex === i);
    if (correct) {
      setIsComplete(true);
    } else {
      // Highlight wrong items briefly
    }
  };

  const isItemCorrect = (item: typeof items[0], index: number) => item.correctIndex === index;
  const correctCount = items.filter((item, i) => isItemCorrect(item, i)).length;

  if (!started) {
    return (
      <div className="max-w-lg mx-auto text-center">
        <div className="text-6xl mb-4">🧩</div>
        <h2 className="font-display text-2xl text-sage-700 mb-2">Garden Puzzle</h2>
        <p className="text-gray-600 mb-6">
          Arrange the garden elements in the correct order. Use the arrows to swap items!
        </p>

        {/* Puzzle selection */}
        <div className="space-y-3 mb-6 text-left">
          {PUZZLE_SEQUENCES.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setPuzzleIndex(i)}
              className={`w-full p-3 rounded-xl border-2 transition-all text-left ${
                puzzleIndex === i ? 'border-sage-500 bg-sage-50' : 'border-gray-200 hover:border-sage-300'
              }`}
            >
              <p className="font-bold text-sage-700">{p.title}</p>
              <p className="text-xs text-gray-500">{p.description}</p>
            </button>
          ))}
        </div>

        <button onClick={startGame} className="btn-primary w-full text-lg py-3">
          Start Puzzle 🌱
        </button>
      </div>
    );
  }

  if (isComplete) {
    const reward = 12;
    return (
      <div className="max-w-lg mx-auto text-center animate-slideUp">
        <div className="text-6xl mb-4 animate-bounce-gentle">🎊</div>
        <h2 className="font-display text-3xl text-sage-700 mb-2">Puzzle Solved!</h2>
        <p className="text-gray-600 mb-2">{puzzle.title} — perfectly arranged!</p>

        {/* Final order */}
        <div className="space-y-2 mb-6">
          {items.map((item, i) => (
            <div key={item.id} className="flex items-center gap-3 bg-green-50 rounded-xl p-3 border border-green-200">
              <span className="w-7 h-7 rounded-full bg-green-500 text-white text-sm font-bold flex items-center justify-center">
                {i + 1}
              </span>
              <span className="font-semibold text-sm text-gray-800">{item.label}</span>
              <Check size={16} className="text-green-500 ml-auto" />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-sage-50 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-sage-600">{moves}</p>
            <p className="text-xs text-gray-500">Moves used</p>
          </div>
          <div className="bg-yellow-50 rounded-xl p-4 text-center">
            <Trophy size={20} className="text-yellow-500 mx-auto mb-1" />
            <p className="text-2xl font-bold text-yellow-600">+{reward}</p>
            <p className="text-xs text-gray-500">Seeds earned</p>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => { onComplete(reward); setStarted(false); }}
            className="btn-reward flex-1"
          >
            Claim +{reward} 🌱 Seeds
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
      <div className="mb-4">
        <h3 className="font-display text-xl text-sage-700">{puzzle.title}</h3>
        <p className="text-sm text-gray-600">{puzzle.description}</p>
      </div>

      {/* HUD */}
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <div className="flex gap-3">
          <span className="text-sm font-semibold text-gray-600">Moves: <strong>{moves}</strong></span>
          <span className="text-sm font-semibold text-gray-600">
            Correct: <strong className="text-sage-600">{correctCount}/{items.length}</strong>
          </span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowHints(!showHints)}
            className="text-xs bg-blue-50 text-blue-600 border border-blue-200 px-2 py-1 rounded-lg hover:bg-blue-100 transition-colors"
          >
            {showHints ? 'Hide' : 'Show'} Hints
          </button>
          <button
            onClick={() => { setStarted(false); }}
            className="p-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
            aria-label="Restart"
          >
            <RefreshCw size={14} />
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
        <div
          className="bg-sage-500 h-2 rounded-full transition-all duration-500"
          style={{ width: `${(correctCount / items.length) * 100}%` }}
        />
      </div>

      {/* Instructions */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 mb-4 text-xs text-blue-700">
        💡 Use the ↑↓ arrows to move items. When all items are in the correct order, tap <strong>Check Answer</strong>!
      </div>

      {/* Puzzle items */}
      <div className="space-y-2 mb-6">
        {items.map((item, index) => {
          const correct = isItemCorrect(item, index);
          return (
            <div
              key={item.id}
              className={`flex items-center gap-3 rounded-xl p-3 border-2 transition-all duration-200
                ${correct ? 'border-green-300 bg-green-50' : 'border-gray-200 bg-white'}`}
            >
              {/* Position number */}
              <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0
                ${correct ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-600'}`}>
                {index + 1}
              </span>

              {/* Item */}
              <div
                className="flex-1 px-3 py-1 rounded-lg text-sm font-semibold text-gray-800"
                style={{ borderLeft: `3px solid ${item.color}` }}
              >
                {item.label}
                {showHints && (
                  <p className="text-xs text-gray-400 mt-0.5 italic">Hint: {item.hint}</p>
                )}
              </div>

              {/* Correct indicator */}
              {correct && <Check size={16} className="text-green-500 flex-shrink-0" />}

              {/* Move buttons */}
              <div className="flex flex-col gap-0.5 flex-shrink-0">
                <button
                  onClick={() => moveItem(index, 'up')}
                  disabled={index === 0}
                  className="p-1 rounded bg-gray-100 hover:bg-gray-200 disabled:opacity-30 transition-colors"
                  aria-label={`Move ${item.label} up`}
                >
                  <ArrowUp size={12} />
                </button>
                <button
                  onClick={() => moveItem(index, 'down')}
                  disabled={index === items.length - 1}
                  className="p-1 rounded bg-gray-100 hover:bg-gray-200 disabled:opacity-30 transition-colors"
                  aria-label={`Move ${item.label} down`}
                >
                  <ArrowDown size={12} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <button
        onClick={checkAnswer}
        className="btn-primary w-full text-base py-3"
      >
        Check Answer ✓
      </button>

      {moves > 0 && correctCount < items.length && moves % 5 === 0 && (
        <p className="text-center text-xs text-sage-500 mt-3">
          Keep going! {items.length - correctCount} items still to place correctly.
        </p>
      )}
    </div>
  );
}
