import { useState } from 'react';
import { useGame } from '../context/GameContext';
import { PLANTS } from '../data/plants';
import GardenPlotTile from '../components/GardenPlotTile';
import Modal from '../components/Modal';
import PlantSVG from '../components/PlantSVG';
import { GardenArea as GardenAreaType } from '../types';
import { Lock, Droplets, Sun, Sprout, TreePine } from 'lucide-react';

// SVG decorations
const DecorationSVGs: Record<string, React.ReactNode> = {
  bench: (
    <svg width="48" height="32" viewBox="0 0 48 32">
      <rect x="4" y="12" width="40" height="6" rx="2" fill="#a0714f" />
      <rect x="6" y="8" width="36" height="4" rx="1" fill="#c8a97a" />
      <rect x="8" y="18" width="4" height="12" rx="1" fill="#a0714f" />
      <rect x="36" y="18" width="4" height="12" rx="1" fill="#a0714f" />
    </svg>
  ),
  lamp: (
    <svg width="20" height="48" viewBox="0 0 20 48">
      <line x1="10" y1="48" x2="10" y2="20" stroke="#888" strokeWidth="2" />
      <ellipse cx="10" cy="16" rx="8" ry="6" fill="#ffe082" opacity="0.9" />
      <ellipse cx="10" cy="12" rx="6" ry="4" fill="#ffd54f" />
    </svg>
  ),
  birdhouse: (
    <svg width="40" height="48" viewBox="0 0 40 48">
      <line x1="20" y1="48" x2="20" y2="30" stroke="#a0714f" strokeWidth="3" />
      <polygon points="20,8 36,20 4,20" fill="#c8a97a" />
      <rect x="6" y="20" width="28" height="20" rx="2" fill="#d4aa70" />
      <circle cx="20" cy="28" r="4" fill="#5a3010" />
      <line x1="20" y1="32" x2="20" y2="36" stroke="#5a3010" strokeWidth="1.5" />
    </svg>
  ),
  fountain: (
    <svg width="52" height="52" viewBox="0 0 52 52">
      <ellipse cx="26" cy="44" rx="20" ry="8" fill="#7ec8e3" opacity="0.8" />
      <ellipse cx="26" cy="38" rx="16" ry="6" fill="#5bb8d4" opacity="0.7" />
      <rect x="22" y="20" width="8" height="22" rx="3" fill="#b0bec5" />
      <ellipse cx="26" cy="20" rx="12" ry="4" fill="#90a4ae" />
      {[0, 60, 120, 180, 240, 300].map((a, i) => (
        <line key={i}
          x1="26" y1="16"
          x2={26 + 10 * Math.cos(a * Math.PI / 180)}
          y2={16 + 10 * Math.sin(a * Math.PI / 180)}
          stroke="#7ec8e3" strokeWidth="1.5" strokeLinecap="round"
        />
      ))}
    </svg>
  ),
  stones: (
    <svg width="60" height="20" viewBox="0 0 60 20">
      {[{x:5,y:8,rx:7,ry:5},{x:22,y:10,rx:8,ry:4},{x:38,y:7,rx:7,ry:5},{x:53,y:9,rx:6,ry:4}].map((s, i) => (
        <ellipse key={i} cx={s.x} cy={s.y} rx={s.rx} ry={s.ry} fill="#9e9e9e" opacity="0.8" />
      ))}
    </svg>
  ),
  butterfly: (
    <svg width="40" height="32" viewBox="0 0 40 32" className="butterfly-flutter">
      <ellipse cx="20" cy="16" rx="3" ry="8" fill="#5a3010" />
      <ellipse cx="10" cy="12" rx="10" ry="8" fill="#ff9eb5" opacity="0.9" />
      <ellipse cx="30" cy="12" rx="10" ry="8" fill="#ff9eb5" opacity="0.9" />
      <ellipse cx="12" cy="21" rx="7" ry="5" fill="#ff7eb4" opacity="0.8" />
      <ellipse cx="28" cy="21" rx="7" ry="5" fill="#ff7eb4" opacity="0.8" />
    </svg>
  ),
  windchime: (
    <svg width="32" height="52" viewBox="0 0 32 52">
      <line x1="16" y1="4" x2="4" y2="4" stroke="#888" strokeWidth="1.5" />
      <line x1="16" y1="4" x2="28" y2="4" stroke="#888" strokeWidth="1.5" />
      {[4, 12, 20, 28].map((x, i) => (
        <g key={i}>
          <line x1={x} y1="4" x2={x} y2={20 + i * 5} stroke="#aaa" strokeWidth="1" />
          <ellipse cx={x} cy={22 + i * 5} rx="2.5" ry="4" fill="#b0bec5" />
        </g>
      ))}
    </svg>
  ),
  lantern: (
    <svg width="28" height="48" viewBox="0 0 28 48">
      <line x1="14" y1="4" x2="14" y2="10" stroke="#888" strokeWidth="1.5" />
      <rect x="6" y="10" width="16" height="22" rx="3" fill="#ffe082" opacity="0.9" stroke="#ffc107" strokeWidth="1" />
      <line x1="6" y1="10" x2="22" y2="10" stroke="#f9a825" strokeWidth="1" />
      <line x1="6" y1="32" x2="22" y2="32" stroke="#f9a825" strokeWidth="1" />
      <line x1="14" y1="32" x2="14" y2="40" stroke="#888" strokeWidth="1.5" />
    </svg>
  ),
};

// Area background scenes
function AreaBackground({ areaId }: { areaId: string }) {
  const configs: Record<string, { sky: string; ground: string; elements: React.ReactNode }> = {
    main: {
      sky: 'from-sky-200 to-sky-100',
      ground: 'from-green-300 to-green-200',
      elements: (
        <>
          {/* Clouds */}
          <div className="absolute top-2 left-8 opacity-70">
            <svg width="60" height="30" viewBox="0 0 60 30">
              <ellipse cx="30" cy="20" rx="25" ry="12" fill="white" />
              <ellipse cx="20" cy="16" rx="15" ry="10" fill="white" />
              <ellipse cx="42" cy="17" rx="13" ry="9" fill="white" />
            </svg>
          </div>
          <div className="absolute top-4 right-16 opacity-60">
            <svg width="45" height="22" viewBox="0 0 45 22">
              <ellipse cx="22" cy="15" rx="18" ry="9" fill="white" />
              <ellipse cx="14" cy="12" rx="11" ry="8" fill="white" />
              <ellipse cx="32" cy="13" rx="10" ry="7" fill="white" />
            </svg>
          </div>
          {/* Sun */}
          <div className="absolute top-3 right-6">
            <svg width="40" height="40" viewBox="0 0 40 40">
              <g className="sun-rays opacity-60">
                {[0,45,90,135,180,225,270,315].map((a,i) => (
                  <line key={i} x1="20" y1="20"
                    x2={20+16*Math.cos(a*Math.PI/180)}
                    y2={20+16*Math.sin(a*Math.PI/180)}
                    stroke="#ffd54f" strokeWidth="2" strokeLinecap="round"
                  />
                ))}
              </g>
              <circle cx="20" cy="20" r="10" fill="#ffe082" />
              <circle cx="20" cy="20" r="8" fill="#ffd54f" />
            </svg>
          </div>
          {/* Fence */}
          <div className="absolute bottom-0 left-0 right-0">
            <svg width="100%" height="40" viewBox="0 0 400 40" preserveAspectRatio="none">
              {Array.from({length: 20}).map((_,i) => (
                <g key={i}>
                  <rect x={i*20+2} y="8" width="6" height="30" rx="1" fill="#c8a97a" />
                  <polygon points={`${i*20+5},4 ${i*20+2},12 ${i*20+8},12`} fill="#d4b896" />
                  {i > 0 && <line x1={i*20-10} y1="18" x2={i*20+10} y2="18" stroke="#a0714f" strokeWidth="2" />}
                  {i > 0 && <line x1={i*20-10} y1="26" x2={i*20+10} y2="26" stroke="#a0714f" strokeWidth="2" />}
                </g>
              ))}
            </svg>
          </div>
          {/* Path stones */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3">
            {[0,1,2,3].map(i => (
              <div key={i} className="w-8 h-5 bg-stone-300 rounded-full border border-stone-400 opacity-70" />
            ))}
          </div>
        </>
      ),
    },
    meadow: {
      sky: 'from-yellow-100 to-amber-50',
      ground: 'from-yellow-200 to-green-200',
      elements: (
        <div className="absolute bottom-6 left-0 right-0 flex justify-around">
          {['🌼','🌻','🌾','🌿','🌼'].map((e,i) => (
            <span key={i} className="text-2xl plant-sway-slow" style={{animationDelay: `${i*0.5}s`}}>{e}</span>
          ))}
        </div>
      ),
    },
    butterfly: {
      sky: 'from-purple-100 to-pink-50',
      ground: 'from-purple-200 to-green-100',
      elements: (
        <div className="absolute top-8 left-0 right-0 flex justify-around">
          {['🦋','🌸','🦋','🌺','🦋'].map((e,i) => (
            <span key={i} className="text-xl butterfly-flutter" style={{animationDelay: `${i*0.7}s`}}>{e}</span>
          ))}
        </div>
      ),
    },
    pond: {
      sky: 'from-blue-200 to-cyan-100',
      ground: 'from-blue-200 to-green-100',
      elements: (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
          <svg width="120" height="50" viewBox="0 0 120 50">
            <ellipse cx="60" cy="35" rx="55" ry="18" fill="#7ec8e3" opacity="0.7" />
            <ellipse cx="60" cy="32" rx="45" ry="12" fill="#5bb8d4" opacity="0.5" />
            {[0,20,40,60,80,100].map(x => (
              <ellipse key={x} cx={x+10} cy="30" rx="6" ry="2" fill="#228B22" opacity="0.6" />
            ))}
          </svg>
        </div>
      ),
    },
    greenhouse: {
      sky: 'from-green-100 to-teal-50',
      ground: 'from-green-300 to-teal-100',
      elements: (
        <div className="absolute top-4 right-4 opacity-50">
          <svg width="80" height="80" viewBox="0 0 80 80">
            <polygon points="40,5 75,30 75,75 5,75 5,30" fill="none" stroke="#90caf9" strokeWidth="2" />
            <line x1="40" y1="5" x2="40" y2="75" stroke="#90caf9" strokeWidth="1" />
            <line x1="5" y1="30" x2="75" y2="30" stroke="#90caf9" strokeWidth="1" />
          </svg>
        </div>
      ),
    },
    grove: {
      sky: 'from-emerald-100 to-green-50',
      ground: 'from-emerald-300 to-green-200',
      elements: (
        <div className="absolute top-4 left-4 flex gap-6">
          {[0,1,2].map(i => (
            <svg key={i} width="30" height="50" viewBox="0 0 30 50" className="plant-sway-slow" style={{animationDelay: `${i*1.2}s`}}>
              <rect x="12" y="30" width="6" height="20" rx="2" fill="#8B6914" />
              <ellipse cx="15" cy="25" rx="12" ry="10" fill="#228B22" />
              <ellipse cx="15" cy="18" rx="9" ry="8" fill="#2d9e2d" />
              <ellipse cx="15" cy="13" rx="6" ry="6" fill="#3ab03a" />
            </svg>
          ))}
        </div>
      ),
    },
  };

  const cfg = configs[areaId] ?? configs.main;

  return (
    <div className={`absolute inset-0 bg-gradient-to-b ${cfg.sky} rounded-2xl overflow-hidden`}>
      <div className={`absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t ${cfg.ground} rounded-b-2xl`} />
      {cfg.elements}
    </div>
  );
}

export default function MyGarden() {
  const { state, plantSeed, unlockArea, canUnlockAreaCheck } = useGame();
  const [selectedPlotId, setSelectedPlotId] = useState<string | null>(null);
  const [selectedAreaId, setSelectedAreaId] = useState<string>('main');
  const [showSeedModal, setShowSeedModal] = useState(false);
  const [showUnlockModal, setShowUnlockModal] = useState<string | null>(null);

  const currentArea = state.gardenAreas.find(a => a.id === selectedAreaId);
  const selectedPlot = currentArea?.plots.find(p => p.id === selectedPlotId);

  const handleSelectPlot = (plotId: string) => {
    const plot = currentArea?.plots.find(p => p.id === plotId);
    if (plot?.stage === 'empty') {
      setSelectedPlotId(plotId);
      setShowSeedModal(true);
    } else {
      setSelectedPlotId(plotId === selectedPlotId ? null : plotId);
    }
  };

  const handlePlantSeed = (plantId: string) => {
    if (!selectedPlotId) return;
    const success = plantSeed(selectedPlotId, plantId);
    if (success) {
      setShowSeedModal(false);
      setSelectedPlotId(null);
    }
  };

  const availableSeeds = PLANTS.filter(p =>
    state.unlockedPlants.includes(p.id) &&
    (state.inventory.seeds[p.id] ?? 0) > 0
  );

  const unlockedAreas = state.gardenAreas.filter(a => a.isUnlocked);
  const lockedAreas = state.gardenAreas.filter(a => !a.isUnlocked);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl text-sage-700">🌿 My Garden</h1>
          <p className="text-sage-500 text-sm mt-1">Your peaceful sanctuary. Plant, water, and watch it grow.</p>
        </div>
        {/* Resource bar */}
        <div className="flex gap-2 flex-wrap">
          <ResourceChip icon="🌱" value={state.currency.seeds} label="Seeds" color="bg-green-100 text-green-700" />
          <ResourceChip icon="💧" value={state.currency.waterDrops} label="Water" color="bg-blue-100 text-blue-700" />
          <ResourceChip icon="☀️" value={state.currency.sunshinePoints} label="Sunshine" color="bg-yellow-100 text-yellow-700" />
        </div>
      </div>

      {/* Area tabs */}
      <div className="flex flex-wrap gap-2 mb-4">
        {unlockedAreas.map(area => (
          <button
            key={area.id}
            onClick={() => setSelectedAreaId(area.id)}
            className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-200
              ${selectedAreaId === area.id
                ? 'bg-sage-500 text-white shadow-md'
                : 'bg-white/80 text-sage-600 border border-sage-200 hover:bg-sage-50'
              }`}
          >
            {area.name}
          </button>
        ))}
        {lockedAreas.slice(0, 3).map(area => (
          <button
            key={area.id}
            onClick={() => setShowUnlockModal(area.id)}
            className="px-4 py-2 rounded-xl font-semibold text-sm bg-gray-100 text-gray-400 border border-gray-200 flex items-center gap-1 hover:bg-gray-200 transition-colors"
          >
            <Lock size={12} />
            {area.name}
          </button>
        ))}
      </div>

      {/* Garden scene */}
      {currentArea && (
        <div className="relative rounded-2xl overflow-hidden shadow-xl border-2 border-sage-200 mb-6" style={{minHeight: 380}}>
          <AreaBackground areaId={currentArea.id} />

          <div className="relative z-10 p-4 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-xl text-sage-800">{currentArea.name}</h2>
              <p className="text-xs text-sage-600 italic">{currentArea.description}</p>
            </div>

            {/* Garden plots grid */}
            <div className={`grid gap-3 ${currentArea.plots.length <= 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-2 sm:grid-cols-3'}`}>
              {currentArea.plots.map(plot => (
                <GardenPlotTile
                  key={plot.id}
                  plot={plot}
                  onSelectPlot={handleSelectPlot}
                  isSelected={selectedPlotId === plot.id}
                />
              ))}
            </div>

            {/* Decorations in garden */}
            {state.inventory.decorations.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-4 items-end">
                {state.inventory.decorations.slice(0, 6).map((decId, i) => (
                  <div key={`${decId}_${i}`} className="flex flex-col items-center">
                    {DecorationSVGs[decId] ?? <span className="text-2xl">🌸</span>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Garden tips */}
      <div className="glass-panel rounded-2xl p-4 border border-sage-200">
        <h3 className="font-display text-sage-700 text-lg mb-2">🌱 Garden Tips</h3>
        <ul className="text-sm text-sage-600 space-y-1 list-none">
          <li>🪴 Click an empty plot to plant a seed</li>
          <li>💧 Use water drops to help your plants grow through each stage</li>
          <li>🌸 Fully grown plants can be harvested for extra seeds</li>
          <li>✅ Complete daily challenges to earn more water drops and seeds</li>
        </ul>
      </div>

      {/* Seed selection modal */}
      <Modal
        isOpen={showSeedModal}
        onClose={() => { setShowSeedModal(false); setSelectedPlotId(null); }}
        title="🌱 Choose a Seed to Plant"
      >
        {availableSeeds.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-5xl mb-3">🌱</div>
            <p className="text-sage-600 font-semibold">No seeds available!</p>
            <p className="text-sm text-gray-500 mt-2">Visit the Garden Shop to buy seeds, or complete challenges to earn more.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {availableSeeds.map(plant => (
              <button
                key={plant.id}
                onClick={() => handlePlantSeed(plant.id)}
                className="flex flex-col items-center p-3 rounded-xl border-2 border-sage-200 hover:border-sage-400 hover:bg-sage-50 transition-all group"
              >
                <PlantSVG
                  plantId={plant.id}
                  stage="mature"
                  color={plant.color}
                  accentColor={plant.accentColor}
                  size={60}
                  animate={false}
                />
                <span className="font-bold text-sm text-sage-700 mt-1">{plant.name}</span>
                <span className="text-xs text-gray-500">×{state.inventory.seeds[plant.id] ?? 0} seeds</span>
                <span className={`text-xs font-bold mt-1 px-2 py-0.5 rounded-full ${
                  plant.rarity === 'common' ? 'bg-green-100 text-green-700' :
                  plant.rarity === 'uncommon' ? 'bg-blue-100 text-blue-700' :
                  'bg-purple-100 text-purple-700'
                }`}>{plant.rarity}</span>
              </button>
            ))}
          </div>
        )}
      </Modal>

      {/* Unlock area modal */}
      {showUnlockModal && (
        <AreaUnlockModal
          area={state.gardenAreas.find(a => a.id === showUnlockModal)!}
          onClose={() => setShowUnlockModal(null)}
          onUnlock={() => {
            const success = unlockArea(showUnlockModal!);
            if (success) {
              setShowUnlockModal(null);
              setSelectedAreaId(showUnlockModal!);
            }
          }}
          check={canUnlockAreaCheck(showUnlockModal)}
          sunshinePoints={state.currency.sunshinePoints}
        />
      )}
    </div>
  );
}

function ResourceChip({ icon, value, label, color }: { icon: string; value: number; label: string; color: string }) {
  return (
    <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-bold ${color}`}>
      <span>{icon}</span>
      <span>{value}</span>
      <span className="text-xs opacity-70">{label}</span>
    </div>
  );
}

function AreaUnlockModal({ area, onClose, onUnlock, check, sunshinePoints }: {
  area: GardenAreaType;
  onClose: () => void;
  onUnlock: () => void;
  check: { canUnlock: boolean; reason: string };
  sunshinePoints: number;
}) {
  const areaIcons: Record<string, string> = {
    meadow: '🌻', butterfly: '🦋', pond: '🌊', greenhouse: '🌿', grove: '🌳'
  };

  return (
    <Modal isOpen onClose={onClose} title={`Unlock ${area.name}`}>
      <div className="text-center py-2">
        <div className="text-6xl mb-4">{areaIcons[area.id] ?? '🗺️'}</div>
        <h3 className="font-display text-xl text-sage-700 mb-2">{area.name}</h3>
        <p className="text-gray-600 mb-4">{area.description}</p>

        <div className="bg-amber-50 rounded-xl p-3 mb-4 border border-amber-200">
          <p className="text-sm font-semibold text-amber-700">Requirement:</p>
          <p className="text-sm text-amber-600">{area.unlockRequirement}</p>
        </div>

        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="text-center">
            <p className="text-xs text-gray-500">Cost</p>
            <p className="text-2xl font-bold text-yellow-600">☀️ {area.unlockCost}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-500">Your balance</p>
            <p className={`text-2xl font-bold ${sunshinePoints >= area.unlockCost ? 'text-green-600' : 'text-red-500'}`}>
              ☀️ {sunshinePoints}
            </p>
          </div>
        </div>

        {!check.canUnlock && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-3 mb-4">
            <p className="text-sm text-red-600">🔒 {check.reason}</p>
          </div>
        )}

        <button
          onClick={onUnlock}
          disabled={!check.canUnlock}
          className="btn-primary w-full disabled:opacity-50"
        >
          {check.canUnlock ? `Unlock for ☀️ ${area.unlockCost}` : 'Requirements not met'}
        </button>
      </div>
    </Modal>
  );
}
