import { Suspense, lazy } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Swords, Home as HomeIcon, User } from 'lucide-react';
import Hyperspeed from './components/Hyperspeed';

const Home = lazy(() => import('./pages/Home'));
const RoastPage = lazy(() => import('./pages/RoastPage'));
const BattlePage = lazy(() => import('./pages/BattlePage'));
const DeveloperPage = lazy(() => import('./pages/DeveloperPage'));

export default function App() {
  const location = useLocation();

  return (
    <>
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Hyperspeed
          effectOptions={{
            distortion: "turbulentDistortion",
            length: 300,
            speedUp: 1,
            fov: 75,
            colors: {
              background: 0x000000,
              roadColor: 0x110000,
              islandColor: 0x000000,
              shoulderLines: 0xffffff,
              brokenLines: 0xffffff,
              leftCars: [0xff3b30, 0xff6b6b, 0xff1744],
              rightCars: [0xff3b30, 0xff5252, 0xff8a80],
              sticks: 0xff3b30,
            },
          }}
        />
        <div 
          className="absolute inset-0" 
          style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.25), rgba(0,0,0,0.65))" }}
        ></div>
      </div>

      <div className="relative z-10 text-cream flex flex-col font-sans">
        <header className="border-b border-smoke/10 bg-black/50 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="font-display text-2xl tracking-widest text-cream group-hover:text-white transition-colors flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-ember animate-pulse" />
                LINK<span className="text-ember font-bold">ROASTER</span>
              </div>
            </Link>
            <nav className="flex items-center gap-8">
              <Link to="/" className={`font-mono text-xs tracking-widest flex items-center gap-2 transition-colors ${location.pathname === '/' ? 'text-gold' : 'text-ash hover:text-white'}`}>
                <HomeIcon size={14} /> ROAST
              </Link>
              <Link to="/battle" className={`font-mono text-xs tracking-widest flex items-center gap-2 transition-colors ${location.pathname === '/battle' ? 'text-ember' : 'text-ash hover:text-white'}`}>
                <Swords size={14} /> BATTLE
              </Link>
              <Link to="/developer" className={`font-mono text-xs tracking-widest flex items-center gap-2 transition-colors ${location.pathname === '/developer' ? 'text-ember' : 'text-ash hover:text-white'}`}>
                <User size={14} /> DEVELOPER INFO
              </Link>
            </nav>
          </div>
        </header>

        <main>
          <Suspense fallback={
            <div className="h-[60vh] flex flex-col items-center justify-center gap-4">
              <div className="w-8 h-8 border-4 border-smoke/20 border-t-gold rounded-full animate-spin" />
              <div className="font-mono text-xs text-ash tracking-widest animate-pulse">LOADING INTELLIGENCE...</div>
            </div>
          }>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/roast/:id" element={<RoastPage />} />
              <Route path="/battle" element={<BattlePage />} />
              <Route path="/developer" element={<DeveloperPage />} />
            </Routes>
          </Suspense>
        </main>

        <footer className="border-t border-smoke/10 mt-20 bg-black/80 backdrop-blur-md py-6">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <div className="font-display text-2xl text-white/10 tracking-widest mb-6">LINK ROASTER AI</div>
            <div className="font-mono text-[10px] text-ash/40 space-y-2 uppercase tracking-widest">
              <p>Powered by Google Gemini 2.5 Flash</p>
              <p>All roasts are AI-generated satire. Punchlines, not people.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
