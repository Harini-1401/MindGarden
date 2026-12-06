import { useState } from 'react';
import { useGame } from '../context/GameContext';
import { Volume2, VolumeX, Zap, ZapOff, Trash2, User, Save, AlertTriangle } from 'lucide-react';
import Modal from '../components/Modal';

export default function Settings() {
  const { state, updateSettings, updatePlayerName, resetGame } = useGame();
  const { settings } = state;

  const [nameInput, setNameInput] = useState(state.profile.name);
  const [nameSaved, setNameSaved] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [confirmText, setConfirmText] = useState('');

  const handleSaveName = () => {
    updatePlayerName(nameInput);
    setNameSaved(true);
    setTimeout(() => setNameSaved(false), 2000);
  };

  const handleReset = () => {
    if (confirmText.toLowerCase() === 'reset') {
      resetGame();
      setShowResetModal(false);
      setConfirmText('');
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="font-display text-3xl text-sage-700 mb-1">⚙️ Settings</h1>
        <p className="text-sage-500 text-sm">Personalise your garden experience.</p>
      </div>

      {/* Player name */}
      <SettingsSection title="👤 Gardener Profile" icon={User}>
        <div className="flex gap-3">
          <input
            type="text"
            value={nameInput}
            onChange={e => setNameInput(e.target.value.slice(0, 30))}
            placeholder="Your name"
            maxLength={30}
            className="flex-1 border-2 border-sage-200 rounded-xl px-4 py-2 font-semibold text-gray-700 focus:outline-none focus:border-sage-400 transition-colors"
          />
          <button
            onClick={handleSaveName}
            className={`px-4 py-2 rounded-xl font-bold transition-all ${
              nameSaved ? 'bg-green-500 text-white' : 'btn-primary'
            }`}
          >
            <Save size={16} className="inline mr-1" />
            {nameSaved ? 'Saved!' : 'Save'}
          </button>
        </div>
        <p className="text-xs text-gray-400 mt-1">This name appears in your garden profile.</p>
      </SettingsSection>

      {/* Sound settings */}
      <SettingsSection title="🎵 Sound & Music">
        <div className="space-y-3">
          <ToggleSetting
            label="Sound Effects"
            description="Soft sounds when planting, watering, and completing challenges"
            value={settings.soundEnabled}
            onChange={v => updateSettings({ soundEnabled: v })}
            iconOn={<Volume2 size={18} />}
            iconOff={<VolumeX size={18} />}
          />
          <ToggleSetting
            label="Background Music"
            description="Calming garden ambient music (requires audio files)"
            value={settings.musicEnabled}
            onChange={v => updateSettings({ musicEnabled: v })}
            iconOn={<Volume2 size={18} />}
            iconOff={<VolumeX size={18} />}
          />
        </div>
        <p className="text-xs text-gray-400 mt-2">The game is fully playable without sound.</p>
      </SettingsSection>

      {/* Animation settings */}
      <SettingsSection title="✨ Animations">
        <ToggleSetting
          label="Enable Animations"
          description="Plant sway, water drops, achievement celebrations and transitions"
          value={settings.animationsEnabled}
          onChange={v => updateSettings({ animationsEnabled: v })}
          iconOn={<Zap size={18} />}
          iconOff={<ZapOff size={18} />}
        />
        <p className="text-xs text-gray-400 mt-2">
          Disable animations if you prefer reduced motion or for performance.
        </p>
      </SettingsSection>

      {/* Game data */}
      <SettingsSection title="💾 Game Data">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 mb-4">
          <p className="text-sm text-blue-700 font-semibold">Your data stays on your device</p>
          <p className="text-xs text-blue-600 mt-1">
            MindGarden saves all progress locally in your browser. No account needed, no data sent anywhere.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-3 text-center mb-4">
          <div className="bg-green-50 rounded-xl p-2">
            <p className="text-lg font-bold text-green-700">{state.gameProgress.totalChallengesCompleted}</p>
            <p className="text-xs text-gray-500">Challenges</p>
          </div>
          <div className="bg-blue-50 rounded-xl p-2">
            <p className="text-lg font-bold text-blue-700">{state.gameProgress.totalPlantsGrown}</p>
            <p className="text-xs text-gray-500">Plants grown</p>
          </div>
          <div className="bg-yellow-50 rounded-xl p-2">
            <p className="text-lg font-bold text-yellow-700">{state.achievements.filter(a => a.isUnlocked).length}</p>
            <p className="text-xs text-gray-500">Badges</p>
          </div>
        </div>
      </SettingsSection>

      {/* Danger zone */}
      <SettingsSection title="⚠️ Reset Garden" className="border-red-200 bg-red-50/30">
        <div className="bg-red-50 border border-red-200 rounded-xl p-3 mb-4 flex gap-3">
          <AlertTriangle size={20} className="text-red-500 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-red-700">
            Resetting will permanently delete all progress: plants, currency, achievements, and challenges.
            This cannot be undone.
          </p>
        </div>
        <button
          onClick={() => setShowResetModal(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-red-600 bg-red-100 hover:bg-red-200 border border-red-300 transition-colors"
        >
          <Trash2 size={16} />
          Reset All Progress
        </button>
      </SettingsSection>

      {/* About */}
      <SettingsSection title="🌱 About MindGarden">
        <div className="text-sm text-gray-600 space-y-2">
          <p><strong>MindGarden v1.0</strong> — Grow Your Happiness</p>
          <p><em>Small Steps. Beautiful Growth.</em></p>
          <p>
            MindGarden is a cozy gardening game designed to gently encourage self-care habits through
            positive, low-pressure gameplay. It is a creative and interactive experience, not a
            medical or therapeutic tool.
          </p>
          <p className="text-xs text-gray-400">
            This game does not diagnose, treat, or cure any health condition. If you are struggling,
            please reach out to a qualified healthcare professional.
          </p>
        </div>
      </SettingsSection>

      {/* Reset confirmation modal */}
      <Modal
        isOpen={showResetModal}
        onClose={() => { setShowResetModal(false); setConfirmText(''); }}
        title="Reset Garden Progress?"
      >
        <div className="text-center">
          <div className="text-5xl mb-4">⚠️</div>
          <p className="text-gray-700 mb-2 font-semibold">This will delete everything:</p>
          <ul className="text-sm text-gray-600 mb-4 text-left space-y-1 bg-red-50 p-3 rounded-xl">
            <li>• All plants and garden areas</li>
            <li>• All seeds, water drops and sunshine points</li>
            <li>• All challenge history</li>
            <li>• All achievements and badges</li>
            <li>• All mini-game progress</li>
          </ul>
          <p className="text-sm text-gray-600 mb-3">
            Type <strong>reset</strong> below to confirm:
          </p>
          <input
            type="text"
            value={confirmText}
            onChange={e => setConfirmText(e.target.value)}
            placeholder="Type 'reset' to confirm"
            className="w-full border-2 border-red-300 rounded-xl px-4 py-2 mb-4 text-center font-bold focus:outline-none focus:border-red-500"
          />
          <div className="flex gap-3">
            <button
              onClick={() => { setShowResetModal(false); setConfirmText(''); }}
              className="flex-1 btn-secondary"
            >
              Cancel
            </button>
            <button
              onClick={handleReset}
              disabled={confirmText.toLowerCase() !== 'reset'}
              className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-xl transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Reset Garden
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

function SettingsSection({ title, children, icon: Icon, className }: {
  title: string;
  children: React.ReactNode;
  icon?: React.ElementType;
  className?: string;
}) {
  return (
    <div className={`card mb-4 ${className ?? ''}`}>
      <h2 className="font-display text-lg text-sage-700 mb-4 flex items-center gap-2">
        {Icon && <Icon size={20} />}
        {title}
      </h2>
      {children}
    </div>
  );
}

function ToggleSetting({ label, description, value, onChange, iconOn, iconOff }: {
  label: string;
  description: string;
  value: boolean;
  onChange: (v: boolean) => void;
  iconOn: React.ReactNode;
  iconOff: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-2 flex-1">
        <span className={`flex-shrink-0 ${value ? 'text-sage-500' : 'text-gray-400'}`}>
          {value ? iconOn : iconOff}
        </span>
        <div>
          <p className="font-semibold text-sm text-gray-700">{label}</p>
          <p className="text-xs text-gray-400">{description}</p>
        </div>
      </div>
      <button
        role="switch"
        aria-checked={value}
        onClick={() => onChange(!value)}
        className={`relative w-12 h-6 rounded-full transition-colors duration-200 flex-shrink-0 ${
          value ? 'bg-sage-500' : 'bg-gray-300'
        }`}
      >
        <span
          className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all duration-200 ${
            value ? 'left-6' : 'left-0.5'
          }`}
        />
      </button>
    </div>
  );
}
