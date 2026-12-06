import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import {
  Flower2, Sun, Droplets, Sprout, ShoppingBag, Trophy,
  BarChart3, Gamepad2, Settings, Menu, X, Leaf
} from 'lucide-react';

const NavItem = ({ to, icon: Icon, label, onClick }: {
  to: string;
  icon: React.ElementType;
  label: string;
  onClick?: () => void;
}) => (
  <NavLink
    to={to}
    onClick={onClick}
    className={({ isActive }) =>
      `flex items-center gap-2 px-3 py-2 rounded-xl font-semibold text-sm transition-all duration-200
      ${isActive
        ? 'bg-sage-500 text-white shadow-md'
        : 'text-sage-700 hover:bg-sage-100 hover:text-sage-800'
      }`
    }
  >
    <Icon size={18} />
    <span className="hidden lg:inline">{label}</span>
  </NavLink>
);

export default function Navbar() {
  const { state } = useGame();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { to: '/garden', icon: Flower2, label: 'My Garden' },
    { to: '/challenges', icon: Sprout, label: 'Daily Challenges' },
    { to: '/seeds', icon: Leaf, label: 'Seed Collection' },
    { to: '/shop', icon: ShoppingBag, label: 'Garden Shop' },
    { to: '/achievements', icon: Trophy, label: 'Achievements' },
    { to: '/progress', icon: BarChart3, label: 'My Progress' },
    { to: '/minigames', icon: Gamepad2, label: 'Mini-Games' },
  ];

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-sage-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-4">
        {/* Top bar */}
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <NavLink to="/garden" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-gradient-to-br from-sage-400 to-sage-600 rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
              <Flower2 size={20} className="text-white" />
            </div>
            <div className="hidden sm:block">
              <span className="font-display text-sage-700 text-lg leading-none">MindGarden</span>
              <p className="text-xs text-sage-500 leading-none">Small Steps. Beautiful Growth.</p>
            </div>
          </NavLink>

          {/* Currency bar - desktop */}
          <div className="hidden md:flex items-center gap-2">
            <CurrencyBadge icon="🌱" value={state.currency.seeds} label="Seeds" color="bg-green-100 text-green-700" />
            <CurrencyBadge icon="💧" value={state.currency.waterDrops} label="Water" color="bg-blue-100 text-blue-700" />
            <CurrencyBadge icon="☀️" value={state.currency.sunshinePoints} label="Sunshine" color="bg-yellow-100 text-yellow-700" />
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            {/* Player name */}
            <div className="hidden sm:flex items-center gap-1 bg-cream-100 px-3 py-1 rounded-full text-sm font-semibold text-amber-700">
              <span>🌸</span>
              <span className="max-w-24 truncate">{state.profile.name}</span>
            </div>
            <NavLink to="/settings" className="p-2 rounded-xl text-sage-500 hover:bg-sage-100 hover:text-sage-700 transition-colors">
              <Settings size={18} />
            </NavLink>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2 rounded-xl text-sage-500 hover:bg-sage-100 transition-colors"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile currency bar */}
        <div className="md:hidden flex items-center gap-2 pb-2 overflow-x-auto">
          <CurrencyBadge icon="🌱" value={state.currency.seeds} label="Seeds" color="bg-green-100 text-green-700" />
          <CurrencyBadge icon="💧" value={state.currency.waterDrops} label="Water" color="bg-blue-100 text-blue-700" />
          <CurrencyBadge icon="☀️" value={state.currency.sunshinePoints} label="Sunshine" color="bg-yellow-100 text-yellow-700" />
        </div>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1 pb-2">
          {navItems.map(item => (
            <NavItem key={item.to} {...item} />
          ))}
        </nav>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden border-t border-sage-200 bg-white/95 backdrop-blur-sm animate-slideUp">
          <nav className="max-w-7xl mx-auto px-4 py-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {navItems.map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-3 py-2 rounded-xl font-semibold text-sm transition-all
                  ${isActive ? 'bg-sage-500 text-white' : 'text-sage-700 hover:bg-sage-100'}`
                }
              >
                <item.icon size={18} />
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

function CurrencyBadge({ icon, value, label, color }: {
  icon: string; value: number; label: string; color: string;
}) {
  return (
    <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold ${color} whitespace-nowrap`}>
      <span>{icon}</span>
      <span>{value}</span>
      <span className="hidden sm:inline opacity-70">{label}</span>
    </div>
  );
}
