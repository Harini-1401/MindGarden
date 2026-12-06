import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { GameProvider } from './context/GameContext';
import Navbar from './components/Navbar';
import Toast from './components/Toast';
import AchievementPopup from './components/AchievementPopup';
import MyGarden from './pages/MyGarden';
import DailyChallenges from './pages/DailyChallenges';
import SeedCollection from './pages/SeedCollection';
import GardenShop from './pages/GardenShop';
import Achievements from './pages/Achievements';
import MyProgress from './pages/MyProgress';
import MiniGames from './pages/MiniGames';
import Settings from './pages/Settings';
import NotFound from './pages/NotFound';

function App() {
  return (
    <BrowserRouter>
      <GameProvider>
        <div className="min-h-screen bg-gradient-to-b from-sky-100 via-green-50 to-green-100 font-body">
          <Navbar />
          <main className="pb-8">
            <Routes>
              <Route path="/" element={<Navigate to="/garden" replace />} />
              <Route path="/garden" element={<MyGarden />} />
              <Route path="/challenges" element={<DailyChallenges />} />
              <Route path="/seeds" element={<SeedCollection />} />
              <Route path="/shop" element={<GardenShop />} />
              <Route path="/achievements" element={<Achievements />} />
              <Route path="/progress" element={<MyProgress />} />
              <Route path="/minigames" element={<MiniGames />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Toast />
          <AchievementPopup />
        </div>
      </GameProvider>
    </BrowserRouter>
  );
}

export default App;
