import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { Swords, Calendar, Search, Zap, Lock, Globe, Clock, MousePointer2, Smartphone } from 'lucide-react';
import { api } from '../api';
import ElectricBorder from '../components/ElectricBorder';
import CircularGallery from '../components/CircularGallery';

const galleryItems = [
  { text: 'Internet', image: '/assets/gallery/internet_globe.png' },
  { text: 'Google Search', image: '/assets/gallery/google_search.png' },
  { text: 'Web Development', image: '/assets/gallery/web_development.png' },
  { text: 'Cyber Security', image: '/assets/gallery/cyber_security.png' },
  { text: 'Artificial Intelligence', image: '/assets/gallery/artificial_intelligence.png' },
  { text: 'Cloud Computing', image: '/assets/gallery/cloud_computing.png' },
  { text: 'Mobile Technology', image: '/assets/gallery/mobile_technology.png' }
];

export default function BattlePage() {
  const [urlA, setUrlA] = useState('');
  const [urlB, setUrlB] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleBattle = async (e) => {
    e.preventDefault();
    if (!urlA.trim() || !urlB.trim()) {
      toast.error('Both URLs are required for a battle.');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const targetA = urlA.startsWith('http') ? urlA : `https://${urlA}`;
      const targetB = urlB.startsWith('http') ? urlB : `https://${urlB}`;
      const data = await api.battle(targetA, targetB);
      setResult(data);
      toast.success('Battle concluded.');
    } catch (err) {
      toast.error(err.message || 'Battle failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 space-y-12">
      <section className="text-center space-y-4">
        <h1 className="font-display text-5xl md:text-7xl tracking-widest text-cream flex items-center justify-center gap-4">
          <Swords className="text-ember" size={56} />
          ROAST <span className="text-ember">BATTLE</span>
        </h1>
        <p className="font-serif italic text-ash text-xl">
          Two URLs enter. One URL leaves.
        </p>
      </section>

      <form onSubmit={handleBattle} className="bg-ink/55 border border-smoke/20 p-8 rounded-2xl backdrop-blur-[8px] shadow-2xl max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 items-end">
          <div className="space-y-2">
            <label className="font-mono text-[10px] text-ash tracking-widest uppercase">CONTENDER A</label>
            <input
              type="text"
              value={urlA}
              onChange={e => setUrlA(e.target.value)}
              placeholder="https://site-a.com"
              disabled={loading}
              className="w-full px-4 py-3 bg-black/50 border border-smoke/30 rounded-lg text-cream font-mono text-sm outline-none focus:border-gold transition-colors"
            />
          </div>
          <div className="space-y-2">
            <label className="font-mono text-[10px] text-ash tracking-widest uppercase">CONTENDER B</label>
            <input
              type="text"
              value={urlB}
              onChange={e => setUrlB(e.target.value)}
              placeholder="https://site-b.com"
              disabled={loading}
              className="w-full px-4 py-3 bg-black/50 border border-smoke/30 rounded-lg text-cream font-mono text-sm outline-none focus:border-gold transition-colors"
            />
          </div>
        </div>
        <div className="mt-8 flex justify-center">
          <button
            type="submit"
            disabled={loading || !urlA.trim() || !urlB.trim()}
            className="px-12 py-4 bg-ember/90 text-cream font-display text-xl tracking-widest hover:bg-ember active:scale-95 transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg shadow-lg flex items-center gap-3"
          >
            {loading ? <span className="animate-pulse">EVALUATING...</span> : <><Swords size={20} /> INITIATE BATTLE</>}
          </button>
        </div>
      </form>

      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto space-y-8 mt-12"
          >
            <div className="text-center space-y-2">
              <h2 className="font-mono text-xs tracking-widest text-gold uppercase">THE VERDICT IS IN</h2>
              <div className="font-display text-4xl text-cream">
                {result.battle.winner === 'TIE' ? 'IT\'S A TIE!' : `WINNER: CONTENDER ${result.battle.winner}`}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {result.battle.winner === 'A' ? (
                <ElectricBorder color="#ff3b30" speed={0.6} chaos={0.04} borderRadius={16} className="h-full">
                  <div className="p-6 rounded-2xl bg-ink/40 h-full">
                    <h3 className="font-mono text-[10px] tracking-widest text-ash mb-4 uppercase">CONTENDER A: {result.pageA.title}</h3>
                    <div className="font-display text-5xl mb-4 text-cream">{result.battle.scoreA}<span className="text-lg text-ash">/100</span></div>
                    <p className="text-sm text-smoke/90 italic leading-relaxed">"{result.battle.summaryA}"</p>
                  </div>
                </ElectricBorder>
              ) : (
                <div className={`p-6 rounded-2xl border ${result.battle.winner === 'A' ? 'border-gold bg-gold/5' : 'border-smoke/20 bg-ink/30'} h-full`}>
                  <h3 className="font-mono text-[10px] tracking-widest text-ash mb-4 uppercase">CONTENDER A: {result.pageA.title}</h3>
                  <div className="font-display text-5xl mb-4 text-cream">{result.battle.scoreA}<span className="text-lg text-ash">/100</span></div>
                  <p className="text-sm text-smoke/90 italic leading-relaxed">"{result.battle.summaryA}"</p>
                </div>
              )}

              {result.battle.winner === 'B' ? (
                <ElectricBorder color="#ff3b30" speed={0.6} chaos={0.04} borderRadius={16} className="h-full">
                  <div className="p-6 rounded-2xl bg-ink/40 h-full">
                    <h3 className="font-mono text-[10px] tracking-widest text-ash mb-4 uppercase">CONTENDER B: {result.pageB.title}</h3>
                    <div className="font-display text-5xl mb-4 text-cream">{result.battle.scoreB}<span className="text-lg text-ash">/100</span></div>
                    <p className="text-sm text-smoke/90 italic leading-relaxed">"{result.battle.summaryB}"</p>
                  </div>
                </ElectricBorder>
              ) : (
                <div className={`p-6 rounded-2xl border ${result.battle.winner === 'B' ? 'border-gold bg-gold/5' : 'border-smoke/20 bg-ink/30'} h-full`}>
                  <h3 className="font-mono text-[10px] tracking-widest text-ash mb-4 uppercase">CONTENDER B: {result.pageB.title}</h3>
                  <div className="font-display text-5xl mb-4 text-cream">{result.battle.scoreB}<span className="text-lg text-ash">/100</span></div>
                  <p className="text-sm text-smoke/90 italic leading-relaxed">"{result.battle.summaryB}"</p>
                </div>
              )}
            </div>

            <div className="p-8 rounded-2xl border border-smoke/20 bg-ink/30 text-center space-y-4">
              <h3 className="font-mono text-[10px] tracking-widest text-ash uppercase">AI REASONING</h3>
              <p className="text-lg text-cream leading-relaxed">{result.battle.reasoning}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="mt-24 space-y-12">
        <div className="text-center space-y-2">
          <h2 className="font-display text-3xl tracking-widest text-cream flex items-center justify-center gap-3">
            <Globe className="text-ember" size={28} />
            INTERNET INTEL
          </h2>
          <p className="font-serif italic text-ash text-sm">Explore the digital universe</p>
        </div>

        <div className="h-[500px] w-full relative">
          <CircularGallery
            items={galleryItems}
            bend={2}
            textColor="#ffffff"
            borderRadius={0.08}
            scrollEase={0.02}
            scrollSpeed={1.5}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-8 pt-8 drop-shadow-[0_0_20px_rgba(255,59,48,0.1)]">
          <ElectricBorder color="#ff3b30" speed={0.4} chaos={0.02} borderRadius={16} className="h-full electric-border-subtle">
            <div className="p-8 rounded-2xl bg-ink/30 backdrop-blur-[6px] shadow-xl space-y-6 h-full">
              <h3 className="font-display text-xl tracking-widest text-ember flex items-center gap-3">
                <Swords size={20} />
                BATTLE INTEL
              </h3>
              <ul className="space-y-4 text-sm text-white/95 font-sans">
                <li className="flex items-start gap-4">
                  <Calendar className="text-ember shrink-0 mt-0.5" size={16} />
                  <span>First website ever created: CERN (1991)</span>
                </li>
                <li className="flex items-start gap-4">
                  <Search className="text-ember shrink-0 mt-0.5" size={16} />
                  <span>Google processes billions of searches daily</span>
                </li>
                <li className="flex items-start gap-4">
                  <Zap className="text-ember shrink-0 mt-0.5" size={16} />
                  <span>A page loading in under 2 seconds improves trust</span>
                </li>
                <li className="flex items-start gap-4">
                  <Lock className="text-ember shrink-0 mt-0.5" size={16} />
                  <span>HTTPS is now a ranking factor</span>
                </li>
                <li className="flex items-start gap-4">
                  <Swords className="text-ember shrink-0 mt-0.5" size={16} />
                  <span>Broken pages lose user confidence instantly</span>
                </li>
              </ul>
            </div>
          </ElectricBorder>

          <ElectricBorder color="#ff3b30" speed={0.4} chaos={0.02} borderRadius={16} className="h-full electric-border-subtle">
            <div className="p-8 rounded-2xl bg-ink/30 backdrop-blur-[6px] shadow-xl space-y-6 h-full">
              <h3 className="font-display text-xl tracking-widest text-ember flex items-center gap-3">
                <Globe size={20} />
                INTERNET FACTS
              </h3>
              <ul className="space-y-4 text-sm text-white/95 font-sans">
                <li className="flex items-start gap-4">
                  <Globe className="text-ember shrink-0 mt-0.5" size={16} />
                  <span>Over 1 billion websites exist</span>
                </li>
                <li className="flex items-start gap-4">
                  <Clock className="text-ember shrink-0 mt-0.5" size={16} />
                  <span>Most users leave after 3 seconds of waiting</span>
                </li>
                <li className="flex items-start gap-4">
                  <MousePointer2 className="text-ember shrink-0 mt-0.5" size={16} />
                  <span>Red buttons often improve CTA visibility</span>
                </li>
                <li className="flex items-start gap-4">
                  <Smartphone className="text-ember shrink-0 mt-0.5" size={16} />
                  <span>Mobile traffic dominates web usage</span>
                </li>
              </ul>
            </div>
          </ElectricBorder>
        </div>
      </section>
    </div>
  );
}
