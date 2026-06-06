import { motion } from 'framer-motion'
import RoastCard from './RoastCard'

export default function RoastFeed({ roasts, loading, loadMore, hasMore }) {
  return (
    <div className="w-full">
      {roasts.length === 0 && !loading ? (
        <div className="text-center py-20 bg-ink/30 border border-smoke/10 rounded-2xl">
          <div className="font-display text-4xl text-ash/30 mb-4">NO INTEL FOUND</div>
          <p className="font-mono text-sm text-ash/60">
            Submit a URL above to generate the first dossier.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {roasts.map((roast, i) => (
            <RoastCard key={roast.id} roast={roast} index={i} />
          ))}
        </div>
      )}

      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="border border-smoke/20 bg-ink/30 p-5 rounded-xl animate-pulse">
              <div className="h-3 bg-smoke/10 w-1/3 mb-4 rounded" />
              <div className="h-6 bg-smoke/10 w-full mb-3 rounded" />
              <div className="h-6 bg-smoke/10 w-2/3 mb-6 rounded" />
              <div className="space-y-2 mt-auto">
                <div className="h-2 bg-smoke/5 w-full rounded" />
                <div className="h-2 bg-smoke/5 w-full rounded" />
                <div className="h-2 bg-smoke/5 w-4/5 rounded" />
              </div>
            </div>
          ))}
        </div>
      )}

      {hasMore && !loading && roasts.length > 0 && (
        <div className="mt-12 text-center">
          <button
            onClick={loadMore}
            className="font-mono text-xs tracking-widest border border-smoke/30 text-cream px-8 py-4 rounded-lg hover:bg-smoke/10 transition-colors"
          >
            LOAD MORE DOSSIERS
          </button>
        </div>
      )}
    </div>
  )
}
