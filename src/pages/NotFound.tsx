import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
      <div className="text-8xl mb-6 animate-bounce-gentle">🌱</div>
      <h1 className="font-display text-4xl text-sage-700 mb-2">Lost in the Garden?</h1>
      <p className="text-sage-500 mb-6">This path doesn't lead anywhere yet. Let's find our way back.</p>
      <Link to="/garden" className="btn-primary text-lg px-6 py-3">
        Return to My Garden 🌸
      </Link>
    </div>
  );
}
