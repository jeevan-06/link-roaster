import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search } from 'lucide-react';
import RoastForm from '../components/RoastForm';
import ActiveRoastCard from '../components/ActiveRoastCard';
import RoastFeed from '../components/RoastFeed';
import AnalyticsDashboard from '../components/AnalyticsDashboard';
import { useRoasts } from '../hooks/useRoasts';
import { api } from '../api';
import SplitText from '../components/SplitText';

export default function Home() {
  const [activeRoast, setActiveRoast] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState(null);
  const [isSearching, setIsSearching] = useState(false);

  const { roasts, loading, loadMore, hasMore, prependRoast } = useRoasts();

  const handleRoastComplete = (roast) => {
    setActiveRoast(roast);
    prependRoast(roast);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      setSearchResults(null);
      return;
    }
    setIsSearching(true);
    try {
      const data = await api.search(searchQuery);
      setSearchResults(data.roasts);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSearching(false);
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSearchResults(null);
  };

  const displayedRoasts = searchResults !== null ? searchResults : roasts;

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 space-y-16">
      <section className="text-center space-y-6 max-w-3xl mx-auto">
        <h1 className="font-display text-5xl md:text-7xl tracking-widest text-cream leading-tight">
          <SplitText
            text="THE ROAST"
            tag="span"
            splitType="chars"
            delay={40}
            duration={0.8}
            ease="power3.out"
            from={{ opacity: 0, y: 80 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            textAlign="center"
          />{' '}
          <SplitText
            text="DOSSIER"
            tag="span"
            className="text-ember block md:inline"
            splitType="chars"
            delay={40}
            duration={0.8}
            ease="power3.out"
            from={{ opacity: 0, y: 80 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            textAlign="center"
          />
        </h1>
        <p className="font-serif italic text-ash text-xl">
          We read it so you don't have to. Then we roast it.
        </p>
      </section>

      <section>
        <AnalyticsDashboard />
      </section>

      <section>
        <RoastForm onRoastComplete={handleRoastComplete} />
      </section>

      <AnimatePresence>
        {activeRoast && (
          <section>
            <ActiveRoastCard
              roast={activeRoast}
              onClose={() => setActiveRoast(null)}
              onDelete={(id) => {
                setActiveRoast(null);
                // Also remove from list if needed, handled by refresh usually, but good enough for now.
              }}
            />
          </section>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-6 opacity-95">
        <div className="flex-1 h-px bg-smoke" />
        <div className="font-mono text-[10px] uppercase tracking-widest">Global Feed</div>
        <div className="flex-1 h-px bg-smoke" />
      </div>

      <section className="space-y-8">
        <form onSubmit={handleSearch} className="flex gap-2 max-w-xl mx-auto">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-ash" size={16} />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search domains or keywords..."
              className="w-full pl-12 pr-4 py-3 bg-ink/30 border border-white/10 rounded-lg text-cream font-mono text-sm outline-none focus:border-gold transition-colors backdrop-blur-[8px]"
            />
          </div>
          <button type="submit" disabled={isSearching} className="px-6 py-3 bg-smoke/10 hover:bg-smoke/20 text-cream font-mono text-xs rounded-lg transition-colors border border-white/10 tracking-widest uppercase">
            {isSearching ? '...' : 'SEARCH'}
          </button>
          {searchResults !== null && (
            <button type="button" onClick={clearSearch} className="px-4 py-3 text-ash hover:text-cream font-mono text-xs transition-colors">
              CLEAR
            </button>
          )}
        </form>

        <RoastFeed
          roasts={displayedRoasts}
          loading={loading && searchResults === null}
          loadMore={loadMore}
          hasMore={hasMore && searchResults === null}
        />
      </section>
    </div>
  );
}
