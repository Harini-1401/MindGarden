import { useState } from 'react';
import { useGame } from '../context/GameContext';
import { SHOP_ITEMS } from '../data/decorations';
import { PLANTS } from '../data/plants';
import PlantSVG from '../components/PlantSVG';
import { ShopCategory } from '../types';
import { ShoppingCart, Check, Sprout, TreePine, Flower2, Star } from 'lucide-react';

const CATEGORY_CONFIGS: Record<ShopCategory, { label: string; icon: React.ElementType | null; emoji: string }> = {
  flowers: { label: 'Flowers', icon: Flower2, emoji: '🌸' },
  trees: { label: 'Trees', icon: TreePine, emoji: '🌳' },
  decorations: { label: 'Decorations', icon: Star, emoji: '🪴' },
  accessories: { label: 'Accessories', icon: null, emoji: '🎍' },
};

const DECORATION_SVGS: Record<string, React.ReactNode> = {
  bench: (
    <svg viewBox="0 0 60 40" width="60" height="40">
      <rect x="5" y="15" width="50" height="8" rx="2" fill="#a0714f" />
      <rect x="8" y="10" width="44" height="5" rx="1" fill="#c8a97a" />
      <rect x="10" y="23" width="5" height="15" rx="1" fill="#a0714f" />
      <rect x="45" y="23" width="5" height="15" rx="1" fill="#a0714f" />
    </svg>
  ),
  lamp: (
    <svg viewBox="0 0 24 60" width="24" height="60">
      <line x1="12" y1="60" x2="12" y2="22" stroke="#888" strokeWidth="2.5" />
      <ellipse cx="12" cy="18" rx="10" ry="7" fill="#ffe082" />
      <ellipse cx="12" cy="13" rx="8" ry="5" fill="#ffd54f" />
      <ellipse cx="12" cy="10" rx="5" ry="3" fill="#fff9c4" />
    </svg>
  ),
  birdhouse: (
    <svg viewBox="0 0 50 60" width="50" height="60">
      <line x1="25" y1="60" x2="25" y2="38" stroke="#a0714f" strokeWidth="3" />
      <polygon points="25,10 44,25 6,25" fill="#c8a97a" />
      <rect x="8" y="25" width="34" height="24" rx="2" fill="#d4aa70" />
      <circle cx="25" cy="35" r="5" fill="#5a3010" />
      <circle cx="23" cy="22" r="2" fill="#ff6b6b" />
    </svg>
  ),
  fountain: (
    <svg viewBox="0 0 64 64" width="64" height="64">
      <ellipse cx="32" cy="54" rx="24" ry="10" fill="#7ec8e3" opacity="0.8" />
      <rect x="28" y="22" width="8" height="30" rx="3" fill="#b0bec5" />
      <ellipse cx="32" cy="22" rx="14" ry="5" fill="#90a4ae" />
      {[0,60,120,180,240,300].map((a,i) => (
        <line key={i} x1="32" y1="18" x2={32+13*Math.cos(a*Math.PI/180)} y2={18+13*Math.sin(a*Math.PI/180)} stroke="#7ec8e3" strokeWidth="2" strokeLinecap="round" />
      ))}
    </svg>
  ),
  stones: (
    <svg viewBox="0 0 72 24" width="72" height="24">
      {[{x:7,y:12,rx:9,ry:6},{x:26,y:14,rx:10,ry:5},{x:46,y:11,rx:9,ry:6},{x:65,y:13,rx:7,ry:5}].map((s,i) => (
        <ellipse key={i} cx={s.x} cy={s.y} rx={s.rx} ry={s.ry} fill="#9e9e9e" opacity="0.85" />
      ))}
    </svg>
  ),
  butterfly: (
    <svg viewBox="0 0 48 36" width="48" height="36">
      <ellipse cx="24" cy="18" rx="3" ry="9" fill="#5a3010" />
      <ellipse cx="12" cy="14" rx="12" ry="9" fill="#ff9eb5" opacity="0.9" />
      <ellipse cx="36" cy="14" rx="12" ry="9" fill="#ff9eb5" opacity="0.9" />
      <ellipse cx="14" cy="24" rx="8" ry="6" fill="#ff7eb4" opacity="0.8" />
      <ellipse cx="34" cy="24" rx="8" ry="6" fill="#ff7eb4" opacity="0.8" />
    </svg>
  ),
  windchime: (
    <svg viewBox="0 0 36 60" width="36" height="60">
      <line x1="18" y1="6" x2="4" y2="6" stroke="#888" strokeWidth="2" />
      <line x1="18" y1="6" x2="32" y2="6" stroke="#888" strokeWidth="2" />
      {[4,13,22,31].map((x,i) => (
        <g key={i}>
          <line x1={x} y1="6" x2={x} y2={22+i*7} stroke="#aaa" strokeWidth="1.5" />
          <ellipse cx={x} cy={24+i*7} rx="3" ry="5" fill="#b0bec5" />
        </g>
      ))}
    </svg>
  ),
  lantern: (
    <svg viewBox="0 0 32 56" width="32" height="56">
      <line x1="16" y1="4" x2="16" y2="12" stroke="#888" strokeWidth="2" />
      <rect x="6" y="12" width="20" height="28" rx="4" fill="#ffe082" opacity="0.95" stroke="#ffc107" strokeWidth="1.5" />
      <line x1="6" y1="12" x2="26" y2="12" stroke="#f9a825" strokeWidth="1.5" />
      <line x1="6" y1="40" x2="26" y2="40" stroke="#f9a825" strokeWidth="1.5" />
      <line x1="16" y1="40" x2="16" y2="52" stroke="#888" strokeWidth="2" />
    </svg>
  ),
};

export default function GardenShop() {
  const { state, purchaseItem } = useGame();
  const [activeCategory, setActiveCategory] = useState<ShopCategory | 'all'>('all');
  const [purchasedEffect, setPurchasedEffect] = useState<string | null>(null);

  const filtered = activeCategory === 'all'
    ? SHOP_ITEMS
    : SHOP_ITEMS.filter(i => i.category === activeCategory);

  const handlePurchase = (itemId: string) => {
    const success = purchaseItem(itemId);
    if (success) {
      setPurchasedEffect(itemId);
      setTimeout(() => setPurchasedEffect(null), 1000);
    }
  };

  const getBalance = (type: string) => {
    if (type === 'seeds') return state.currency.seeds;
    if (type === 'waterDrops') return state.currency.waterDrops;
    return state.currency.sunshinePoints;
  };

  const getItemSeedCount = (plantId: string | undefined) => {
    if (!plantId) return 0;
    return state.inventory.seeds[plantId] ?? 0;
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="font-display text-3xl text-sage-700 mb-1">🛍️ Garden Shop</h1>
        <p className="text-sage-500 text-sm">Spend your earned rewards to grow and decorate your garden.</p>
      </div>

      {/* Balances */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <BalanceCard icon="🌱" label="Seeds" value={state.currency.seeds} color="bg-green-50 border-green-200 text-green-700" />
        <BalanceCard icon="💧" label="Water Drops" value={state.currency.waterDrops} color="bg-blue-50 border-blue-200 text-blue-700" />
        <BalanceCard icon="☀️" label="Sunshine" value={state.currency.sunshinePoints} color="bg-yellow-50 border-yellow-200 text-yellow-700" />
      </div>

      {/* Category tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setActiveCategory('all')}
          className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
            activeCategory === 'all' ? 'bg-sage-500 text-white shadow' : 'bg-white text-sage-600 border border-sage-200 hover:bg-sage-50'
          }`}
        >
          All Items
        </button>
        {Object.entries(CATEGORY_CONFIGS).map(([cat, cfg]) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat as ShopCategory)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-1 ${
              activeCategory === cat ? 'bg-sage-500 text-white shadow' : 'bg-white text-sage-600 border border-sage-200 hover:bg-sage-50'
            }`}
          >
            {cfg.emoji} {cfg.label}
          </button>
        ))}
      </div>

      {/* Shop items */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(item => {
          const balance = getBalance(item.priceType);
          const canAfford = balance >= item.price;
          const plant = item.plantId ? PLANTS.find(p => p.id === item.plantId) : null;
          const isBeingPurchased = purchasedEffect === item.id;
          const seedsOwned = getItemSeedCount(item.plantId);

          const priceLabels: Record<string, string> = {
            seeds: '🌱',
            waterDrops: '💧',
            sunshinePoints: '☀️',
          };

          return (
            <div
              key={item.id}
              className={`card-hover border-2 transition-all duration-300 ${
                isBeingPurchased ? 'animate-celebrate border-green-300 bg-green-50' :
                canAfford ? 'border-sage-200 hover:border-sage-400' : 'border-gray-200 opacity-70'
              }`}
            >
              {/* Item illustration */}
              <div className="flex items-center justify-center h-28 bg-gradient-to-b from-green-50 to-sage-50 rounded-xl mb-3 overflow-hidden">
                {plant ? (
                  <PlantSVG
                    plantId={plant.id}
                    stage="mature"
                    color={plant.color}
                    accentColor={plant.accentColor}
                    size={90}
                    animate={false}
                  />
                ) : item.decorationId ? (
                  <div className="flex items-center justify-center p-2">
                    {DECORATION_SVGS[item.decorationId!] ?? <span className="text-4xl">🌸</span>}
                  </div>
                ) : (
                  <span className="text-4xl">🌸</span>
                )}
              </div>

              {/* Info */}
              <div className="flex items-start justify-between mb-1">
                <h3 className="font-bold text-gray-800">{item.name}</h3>
                <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                  CATEGORY_CONFIGS[item.category]
                    ? 'bg-sage-100 text-sage-700'
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  {CATEGORY_CONFIGS[item.category]?.emoji} {item.category}
                </span>
              </div>
              <p className="text-xs text-gray-500 mb-3">{item.description}</p>

              {/* Seeds owned indicator */}
              {item.plantId && (
                <p className="text-xs text-sage-600 mb-2 font-semibold">
                  You have: {seedsOwned} seeds
                </p>
              )}

              {/* Price + buy */}
              <div className="flex items-center justify-between">
                <div className={`flex items-center gap-1 font-bold text-lg ${canAfford ? 'text-amber-700' : 'text-red-400'}`}>
                  <span>{priceLabels[item.priceType]}</span>
                  <span>{item.price}</span>
                </div>
                <button
                  onClick={() => handlePurchase(item.id)}
                  disabled={!canAfford}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold text-sm transition-all
                    ${canAfford
                      ? 'bg-sage-500 hover:bg-sage-600 text-white shadow-sm hover:shadow-md active:scale-95'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    }`}
                >
                  {isBeingPurchased ? (
                    <><Check size={14} /> Done!</>
                  ) : (
                    <><ShoppingCart size={14} /> Buy</>
                  )}
                </button>
              </div>

              {!canAfford && (
                <p className="text-xs text-red-400 mt-1">
                  Need {item.price - balance} more {item.priceType === 'seeds' ? 'seeds' : item.priceType === 'waterDrops' ? 'water drops' : 'sunshine points'}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 text-center text-xs text-gray-400">
        All items are purchased with in-game currency earned through self-care activities. No real money needed. 🌸
      </div>
    </div>
  );
}

function BalanceCard({ icon, label, value, color }: { icon: string; label: string; value: number; color: string }) {
  return (
    <div className={`rounded-xl p-3 text-center border ${color}`}>
      <p className="text-xl">{icon}</p>
      <p className="text-xl font-bold">{value}</p>
      <p className="text-xs opacity-75">{label}</p>
    </div>
  );
}
