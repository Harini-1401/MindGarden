import { useState } from 'react';
import { useGame } from '../context/GameContext';
import { PLANTS } from '../data/plants';
import PlantSVG from '../components/PlantSVG';
import Modal from '../components/Modal';
import { Lock, Unlock, Sparkles } from 'lucide-react';

const RARITY_STYLES: Record<string, { badge: string; border: string; glow: string }> = {
  common: { badge: 'bg-green-100 text-green-700', border: 'border-green-200', glow: '' },
  uncommon: { badge: 'bg-blue-100 text-blue-700', border: 'border-blue-200', glow: 'hover:shadow-blue-100' },
  rare: { badge: 'bg-purple-100 text-purple-700', border: 'border-purple-200', glow: 'hover:shadow-purple-100' },
  legendary: { badge: 'bg-yellow-100 text-yellow-700', border: 'border-yellow-200', glow: 'hover:shadow-yellow-100' },
};

export default function SeedCollection() {
  const { state, unlockPlant, addToast } = useGame();
  const [selectedPlant, setSelectedPlant] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'owned' | 'locked'>('all');

  const plantDetails = PLANTS.map(plant => ({
    ...plant,
    owned: state.inventory.seeds[plant.id] ?? 0,
    isUnlocked: state.unlockedPlants.includes(plant.id),
  }));

  const filtered = plantDetails.filter(p => {
    if (filter === 'owned') return p.isUnlocked && p.owned > 0;
    if (filter === 'locked') return !p.isUnlocked;
    return true;
  });

  const selectedPlantData = selectedPlant ? plantDetails.find(p => p.id === selectedPlant) : null;

  const handleUnlock = (plantId: string) => {
    const success = unlockPlant(plantId);
    if (success) setSelectedPlant(null);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="font-display text-3xl text-sage-700 mb-1">🌱 Seed Collection</h1>
        <p className="text-sage-500 text-sm">Discover, unlock and collect plant seeds for your garden.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <StatCard
          label="Owned Species"
          value={plantDetails.filter(p => p.isUnlocked).length}
          total={PLANTS.length}
          color="text-sage-600"
          bg="bg-sage-50"
        />
        <StatCard
          label="Total Seeds"
          value={Object.values(state.inventory.seeds).reduce((a, b) => a + b, 0)}
          total={null}
          color="text-green-600"
          bg="bg-green-50"
        />
        <StatCard
          label="To Unlock"
          value={plantDetails.filter(p => !p.isUnlocked).length}
          total={null}
          color="text-purple-600"
          bg="bg-purple-50"
        />
      </div>

      {/* Sunshine balance for unlocking */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 mb-5 flex items-center gap-3">
        <span className="text-2xl">☀️</span>
        <div>
          <p className="text-sm font-bold text-yellow-700">Sunshine Points: {state.currency.sunshinePoints}</p>
          <p className="text-xs text-yellow-600">Use sunshine points to unlock new plant species</p>
        </div>
      </div>

      {/* Filter */}
      <div className="flex gap-2 mb-5">
        {(['all', 'owned', 'locked'] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-xl text-sm font-semibold capitalize transition-all ${
              filter === f ? 'bg-sage-500 text-white shadow' : 'bg-white text-sage-600 border border-sage-200 hover:bg-sage-50'
            }`}
          >
            {f === 'all' ? '🌿 All' : f === 'owned' ? '✅ Owned' : '🔒 Locked'}
          </button>
        ))}
      </div>

      {/* Plant grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map(plant => {
          const styles = RARITY_STYLES[plant.rarity];
          return (
            <button
              key={plant.id}
              onClick={() => setSelectedPlant(plant.id)}
              className={`card-hover border-2 ${styles.border} ${styles.glow} flex flex-col items-center text-center transition-all
                ${!plant.isUnlocked ? 'opacity-70 grayscale-[30%]' : ''}
              `}
            >
              {/* Plant illustration */}
              <div className="relative mb-2">
                <div className={`w-20 h-20 flex items-center justify-center rounded-xl ${plant.isUnlocked ? 'bg-green-50' : 'bg-gray-100'}`}>
                  {plant.isUnlocked ? (
                    <PlantSVG
                      plantId={plant.id}
                      stage="mature"
                      color={plant.color}
                      accentColor={plant.accentColor}
                      size={72}
                      animate={false}
                    />
                  ) : (
                    <div className="flex flex-col items-center">
                      <Lock size={28} className="text-gray-400" />
                    </div>
                  )}
                </div>
                {/* Seed count badge */}
                {plant.isUnlocked && plant.owned > 0 && (
                  <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center shadow">
                    {plant.owned}
                  </span>
                )}
                {!plant.isUnlocked && (
                  <span className="absolute -top-2 -right-2 bg-purple-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full shadow">
                    ☀️{plant.unlockCost}
                  </span>
                )}
              </div>

              <h3 className="font-bold text-sm text-gray-800 mb-0.5">{plant.name}</h3>
              <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${styles.badge} mb-2`}>
                {plant.rarity}
              </span>

              {plant.isUnlocked ? (
                <span className="text-xs text-sage-600 font-semibold">
                  {plant.owned > 0 ? `${plant.owned} seeds ready` : 'No seeds left'}
                </span>
              ) : (
                <span className="text-xs text-purple-600 font-semibold">Tap to unlock</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Plant detail modal */}
      {selectedPlantData && (
        <Modal
          isOpen={!!selectedPlant}
          onClose={() => setSelectedPlant(null)}
          title={selectedPlantData.name}
        >
          <div className="flex flex-col items-center text-center">
            <div className="w-28 h-28 flex items-center justify-center bg-green-50 rounded-2xl mb-4">
              <PlantSVG
                plantId={selectedPlantData.id}
                stage="mature"
                color={selectedPlantData.color}
                accentColor={selectedPlantData.accentColor}
                size={100}
                animate={selectedPlantData.isUnlocked}
              />
            </div>

            <span className={`text-sm px-3 py-1 rounded-full font-bold mb-3 ${RARITY_STYLES[selectedPlantData.rarity].badge}`}>
              ✨ {selectedPlantData.rarity}
            </span>

            <p className="text-gray-600 text-sm mb-4 italic">{selectedPlantData.description}</p>

            <div className="grid grid-cols-2 gap-3 w-full mb-4">
              <InfoRow label="Seed Cost" value={`🌱 ${selectedPlantData.seedCost}`} />
              <InfoRow label="Waters Needed" value={`💧 ${selectedPlantData.waterNeeded}`} />
              <InfoRow label="Seeds Owned" value={selectedPlantData.isUnlocked ? `×${selectedPlantData.owned}` : '—'} />
              <InfoRow label="Status" value={selectedPlantData.isUnlocked ? '✅ Unlocked' : '🔒 Locked'} />
            </div>

            {!selectedPlantData.isUnlocked && (
              <>
                <div className="bg-purple-50 border border-purple-200 rounded-xl p-3 w-full mb-4">
                  <p className="text-sm font-semibold text-purple-700">Unlock requirement:</p>
                  <p className="text-sm text-purple-600">{selectedPlantData.unlockRequirement}</p>
                  <p className="text-sm font-bold text-yellow-600 mt-1">Cost: ☀️ {selectedPlantData.unlockCost} sunshine points</p>
                </div>
                <button
                  onClick={() => handleUnlock(selectedPlantData.id)}
                  disabled={state.currency.sunshinePoints < (selectedPlantData.unlockCost ?? 0)}
                  className="btn-primary w-full disabled:opacity-50"
                >
                  <span className="flex items-center justify-center gap-2">
                    <Unlock size={16} />
                    Unlock for ☀️ {selectedPlantData.unlockCost}
                  </span>
                </button>
                {state.currency.sunshinePoints < (selectedPlantData.unlockCost ?? 0) && (
                  <p className="text-xs text-red-500 mt-2">
                    Need {(selectedPlantData.unlockCost ?? 0) - state.currency.sunshinePoints} more sunshine points
                  </p>
                )}
              </>
            )}

            {selectedPlantData.isUnlocked && selectedPlantData.owned === 0 && (
              <div className="bg-sage-50 border border-sage-200 rounded-xl p-3 w-full">
                <p className="text-sm text-sage-600">No seeds left. Visit the Garden Shop to buy more!</p>
              </div>
            )}
          </div>
        </Modal>
      )}
    </div>
  );
}

function StatCard({ label, value, total, color, bg }: {
  label: string; value: number; total: number | null; color: string; bg: string;
}) {
  return (
    <div className={`${bg} rounded-xl p-3 text-center`}>
      <p className={`text-2xl font-bold ${color}`}>{value}{total !== null ? `/${total}` : ''}</p>
      <p className="text-xs text-gray-500">{label}</p>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-gray-50 rounded-xl p-2">
      <p className="text-xs text-gray-500">{label}</p>
      <p className="font-bold text-sm text-gray-800">{value}</p>
    </div>
  );
}
