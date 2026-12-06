import { useGame } from '../context/GameContext';

const toastStyles = {
  success: 'bg-green-50 border-green-300 text-green-800',
  error: 'bg-red-50 border-red-300 text-red-800',
  info: 'bg-blue-50 border-blue-300 text-blue-800',
  reward: 'bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-300 text-amber-800',
};

export default function Toast() {
  const { toasts } = useGame();

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-xs w-full pointer-events-none">
      {toasts.map(toast => (
        <div
          key={toast.id}
          className={`toast-enter flex items-center gap-2 px-4 py-3 rounded-xl border shadow-lg text-sm font-semibold
            ${toastStyles[toast.type]} pointer-events-auto`}
          role="alert"
          aria-live="polite"
        >
          {toast.icon && <span className="text-lg flex-shrink-0">{toast.icon}</span>}
          <span className="flex-1">{toast.message}</span>
          {toast.type === 'reward' && (
            <span className="text-lg animate-bounce-gentle">✨</span>
          )}
        </div>
      ))}
    </div>
  );
}
