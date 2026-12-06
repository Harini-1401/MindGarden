import { useState } from 'react';
import { useGame } from '../context/GameContext';
import MemoryBloom from '../games/MemoryBloom';
import GardenPuzzle from '../games/GardenPuzzle';
import { Gamepad2, ArrowLeft, Trophy } from 'lucide-react';

type GameId = 'memory' | 'puzzle' | null;

export default function MiniGames() {
  const { completeMiniGame, state } = useGame();
  const [activeGame, setActiveGame] = useState<GameId>(null);

  const handleMemoryComplete = (seeds: number) => {
    completeMiniGame('memoryBloom', seeds);
    setActiveGame(null);
  };

  const handlePuzzleComplete = (seeds: number) => {
    completeMiniGame('gardenPuzzle', seeds);
    setActiveGame(null);
  };

  if (activeGame === 'memory') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-6">
        <button
          onClick={() => setActiveGame(null)}
          className="flex items-center gap-2 text-sage-600 hover:text-sage-800 mb-4 transition-colors"
        >
          <ArrowLeft size={18} /> Back to Mini-Games
        </button>
        <div className="card">
          <h2 className="font-display text-2xl text-sage-700 mb-4">🃏 Memory Bloom</h2>
          <MemoryBloom onComplete={handleMemoryComplete} />
        </div>
      </div>
    );
  }

  if (activeGame === 'puzzle') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-6">
        <button
          onClick={() => setActiveGame(null)}
          className="flex items-center gap-2 text-sage-600 hover:text-sage-800 mb-4 transition-colors"
        >
          <ArrowLeft size={18} /> Back to Mini-Games
        </button>
        <div className="card">
          <h2 className="font-display text-2xl text-sage-700 mb-4">🧩 Garden Puzzle</h2>
          <GardenPuzzle onComplete={handlePuzzleComplete} />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="font-display text-3xl text-sage-700 mb-1">🎮 Mini-Games</h1>
        <p className="text-sage-500 text-sm">Play garden-themed games to earn extra seeds and have fun!</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-purple-50 rounded-xl p-4 border border-purple-200 text-center">
          <Trophy size={24} className="text-purple-500 mx-auto mb-1" />
          <p className="text-2xl font-bold text-purple-700">{state.miniGamesCompleted.memoryBloom}</p>
          <p className="text-xs text-purple-500">Memory Bloom completions</p>
        </div>
        <div className="bg-blue-50 rounded-xl p-4 border border-blue-200 text-center">
          <Trophy size={24} className="text-blue-500 mx-auto mb-1" />
          <p className="text-2xl font-bold text-blue-700">{state.miniGamesCompleted.gardenPuzzle}</p>
          <p className="text-xs text-blue-500">Garden Puzzle completions</p>
        </div>
      </div>

      {/* Game cards */}
      <div className="grid sm:grid-cols-2 gap-6">
        {/* Memory Bloom */}
        <div className="card-hover border-purple-200 overflow-hidden">
          {/* Game preview */}
          <div className="h-32 bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl mb-4 flex items-center justify-center gap-2 flex-wrap p-4">
            {['🌻','🌼','🌷','🌹','💐','🍃','🍄','🦋'].map((e, i) => (
              <div
                key={i}
                className="w-10 h-10 bg-white rounded-lg shadow flex items-center justify-center text-xl"
                style={{animationDelay: `${i * 0.1}s`}}
              >
                {i % 3 === 0 ? e : '🌿'}
              </div>
            ))}
          </div>

          <h2 className="font-display text-xl text-sage-700 mb-2">🃏 Memory Bloom</h2>
          <p className="text-sm text-gray-600 mb-3">
            Flip cards to find matching pairs of garden plants. Test your memory and concentration!
          </p>

          <div className="flex flex-wrap gap-2 mb-4">
            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-semibold">Easy: +10 🌱</span>
            <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full font-semibold">Medium: +15 🌱</span>
            <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full font-semibold">Hard: +20 🌱</span>
          </div>

          <button
            onClick={() => setActiveGame('memory')}
            className="btn-primary w-full"
          >
            Play Memory Bloom 🃏
          </button>
        </div>

        {/* Garden Puzzle */}
        <div className="card-hover border-blue-200 overflow-hidden">
          {/* Game preview */}
          <div className="h-32 bg-gradient-to-br from-blue-100 to-green-100 rounded-xl mb-4 flex items-center justify-center p-4">
            <div className="space-y-1.5 w-full max-w-xs">
              {['🌱 Plant the seed', '💧 Water it', '🌿 Watch it grow'].map((s, i) => (
                <div key={i} className="bg-white rounded-lg px-3 py-1.5 shadow text-xs font-semibold text-gray-700 flex items-center gap-2">
                  <span className="w-5 h-5 bg-sage-200 rounded-full text-xs flex items-center justify-center font-bold">{i+1}</span>
                  {s}
                </div>
              ))}
            </div>
          </div>

          <h2 className="font-display text-xl text-sage-700 mb-2">🧩 Garden Puzzle</h2>
          <p className="text-sm text-gray-600 mb-3">
            Arrange garden elements in the correct order. Choose from plant lifecycles, garden routines and seasons!
          </p>

          <div className="flex flex-wrap gap-2 mb-4">
            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-semibold">3 puzzles to try</span>
            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-semibold">+12 🌱 each</span>
          </div>

          <button
            onClick={() => setActiveGame('puzzle')}
            className="btn-primary w-full"
          >
            Play Garden Puzzle 🧩
          </button>
        </div>
      </div>

      <div className="mt-6 text-center text-xs text-gray-400">
        Mini-games reward seeds that can be used to grow more plants in your garden. 🌱
      </div>
    </div>
  );
}
