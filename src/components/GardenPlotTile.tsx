import { useState } from 'react';
import { GardenPlot as GardenPlotType } from '../types';
import { useGame } from '../context/GameContext';
import { PLANTS } from '../data/plants';
import PlantSVG from './PlantSVG';
import { Droplets, Scissors, Plus } from 'lucide-react';

interface GardenPlotTileProps {
  plot: GardenPlotType;
  onSelectPlot: (plotId: string) => void;
  isSelected: boolean;
}

const STAGE_LABELS: Record<string, string> = {
  empty: 'Empty plot',
  seed: 'Seed planted',
  sprout: 'Sprouting',
  growing: 'Growing',
  mature: 'Fully grown!',
};

export default function GardenPlotTile({ plot, onSelectPlot, isSelected }: GardenPlotTileProps) {
  const { waterPlant, harvestPlant, state } = useGame();
  const [watering, setWatering] = useState(false);

  const plant = plot.plantId ? PLANTS.find(p => p.id === plot.plantId) : null;
  const canWaterNow = plot.stage !== 'empty' && plot.stage !== 'mature' && state.currency.waterDrops > 0;
  const canHarvest = plot.stage === 'mature';

  const handleWater = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!canWaterNow) return;
    setWatering(true);
    waterPlant(plot.id);
    setTimeout(() => setWatering(false), 800);
  };

  const handleHarvest = (e: React.MouseEvent) => {
    e.stopPropagation();
    harvestPlant(plot.id);
  };

  const waterProgress = plant
    ? Math.min(100, Math.round((plot.waterCount / plant.waterNeeded) * 100))
    : 0;

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`Garden plot: ${plant ? plant.name : 'Empty'}, Stage: ${STAGE_LABELS[plot.stage]}`}
      onClick={() => onSelectPlot(plot.id)}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') onSelectPlot(plot.id); }}
      className={`
        relative rounded-2xl cursor-pointer transition-all duration-200 select-none
        border-2 overflow-hidden min-h-[120px] flex flex-col items-center justify-between p-2
        ${isSelected
          ? 'border-sage-500 shadow-lg shadow-sage-200 scale-105'
          : 'border-sage-200 hover:border-sage-400 hover:shadow-md'
        }
        ${plot.stage === 'empty' ? 'bg-amber-50/80' : 'bg-green-50/80'}
        ${plot.stage === 'mature' ? 'bg-gradient-to-b from-yellow-50 to-green-50 border-yellow-400' : ''}
      `}
    >
      {/* Soil base */}
      <div className="absolute bottom-0 left-0 right-0 h-6 rounded-b-2xl soil-texture opacity-50" />

      {/* Watering animation */}
      {watering && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
          {['💧', '💧', '💧'].map((d, i) => (
            <span
              key={i}
              className="water-drop-anim absolute text-blue-400 text-lg"
              style={{
                animationDelay: `${i * 0.15}s`,
                left: `${35 + i * 15}%`,
                top: '10%',
              }}
            >
              {d}
            </span>
          ))}
        </div>
      )}

      {/* Plant SVG */}
      <div className="flex-1 flex items-center justify-center">
        {plant ? (
          <div className={plot.stage === 'mature' ? 'animate-bounce-gentle' : ''}>
            <PlantSVG
              plantId={plot.plantId!}
              stage={plot.stage}
              color={plant.color}
              accentColor={plant.accentColor}
              size={72}
              animate={plot.stage === 'mature'}
            />
          </div>
        ) : (
          <div className="flex flex-col items-center gap-1 text-sage-400">
            <Plus size={24} />
            <span className="text-xs font-semibold">Plant seed</span>
          </div>
        )}
      </div>

      {/* Plant info */}
      {plant && (
        <div className="w-full">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-bold text-sage-700 truncate">{plant.name}</span>
            <span className="text-xs text-gray-500 ml-1 whitespace-nowrap">
              {STAGE_LABELS[plot.stage]}
            </span>
          </div>
          {/* Water progress */}
          {plot.stage !== 'mature' && plot.stage !== 'empty' && (
            <div className="w-full bg-blue-100 rounded-full h-1.5 mb-1">
              <div
                className="bg-blue-400 h-1.5 rounded-full transition-all duration-500"
                style={{ width: `${waterProgress}%` }}
              />
            </div>
          )}
          {plot.stage === 'mature' && (
            <div className="text-center text-xs text-yellow-600 font-bold">🌸 Bloomed!</div>
          )}
        </div>
      )}

      {/* Action buttons */}
      <div className="flex gap-1 w-full mt-1">
        {canWaterNow && (
          <button
            onClick={handleWater}
            className="flex-1 flex items-center justify-center gap-1 bg-blue-100 hover:bg-blue-200 text-blue-700 text-xs font-bold py-1 px-2 rounded-lg transition-colors"
            aria-label={`Water ${plant?.name}`}
          >
            <Droplets size={12} />
            Water
          </button>
        )}
        {canHarvest && (
          <button
            onClick={handleHarvest}
            className="flex-1 flex items-center justify-center gap-1 bg-yellow-100 hover:bg-yellow-200 text-yellow-700 text-xs font-bold py-1 px-2 rounded-lg transition-colors"
            aria-label={`Harvest ${plant?.name}`}
          >
            <Scissors size={12} />
            Harvest
          </button>
        )}
      </div>

      {/* Mature glow */}
      {plot.stage === 'mature' && (
        <div className="absolute inset-0 rounded-2xl pointer-events-none border-2 border-yellow-300 animate-pulse-soft" />
      )}
    </div>
  );
}
