import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { formatDistanceToNow } from 'date-fns'
import { Link } from 'react-router-dom'
import { ExternalLink, ShieldAlert } from 'lucide-react'

export default function RoastCard({ roast, index }) {
  const [expanded, setExpanded] = useState(false)
  const timeAgo = formatDistanceToNow(new Date(roast.created_at), { addSuffix: true })

  let trustColor = 'text-red-400';
  if (roast.trust_score >= 41 && roast.trust_score <= 70) trustColor = 'text-yellow-400';
  if (roast.trust_score >= 71) trustColor = 'text-green-400';

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="border border-smoke/20 bg-ink/30 backdrop-blur-sm rounded-xl overflow-hidden hover:border-smoke/40 transition-all duration-200 group flex flex-col"
    >
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="bg-ember/20 text-ember px-2 py-0.5 rounded font-mono text-[10px] tracking-widest uppercase">
              {roast.roast_style || 'Funny'}
            </span>
            <span className="font-mono text-[10px] text-ash/60">{timeAgo}</span>
          </div>
          <div className="flex items-center gap-1 font-mono text-[10px] tracking-widest">
            <span className="text-ash/50">TRUST</span>
            <span className={`${trustColor} font-bold text-xs`}>{roast.trust_score}</span>
          </div>
        </div>

        <Link to={`/roast/${roast.id}`} className="block group-hover:text-gold transition-colors mb-2">
          <h3 className="font-display text-xl text-cream leading-snug line-clamp-2">
            {roast.title}
          </h3>
        </Link>
        
        <a
          href={roast.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-ash hover:text-cream transition-colors truncate w-full mb-4"
          onClick={(e) => e.stopPropagation()}
        >
          {roast.url}
          <ExternalLink size={12} className="shrink-0" />
        </a>

        <div className="bg-smoke/5 border-l-2 border-gold p-3 rounded-r-lg mt-auto">
          <p className="font-serif text-sm italic text-cream leading-snug line-clamp-3">
            "{roast.verdict}"
          </p>
        </div>
      </div>

      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full border-t border-smoke/10 bg-smoke/5 px-5 py-3 font-mono text-[10px] text-ash hover:text-cream hover:bg-smoke/10 transition-colors text-left flex items-center justify-between uppercase tracking-widest"
      >
        <span>{expanded ? '▲ Collapse Report' : '▼ View Intel'}</span>
        {roast.red_flags?.length > 0 && (
          <span className="text-ember flex items-center gap-1">
            <ShieldAlert size={12} /> {roast.red_flags.length} FLAGS
          </span>
        )}
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-ink/50"
          >
            <div className="p-5 space-y-4 border-t border-smoke/10">
              <div>
                <div className="font-mono text-[10px] text-ash tracking-widest mb-1.5">SUMMARY</div>
                <p className="text-xs text-smoke/90 leading-relaxed">{roast.summary}</p>
              </div>

              <div>
                <div className="font-mono text-[10px] text-ash tracking-widest mb-1.5">THE ROAST</div>
                <p className="text-sm text-cream leading-relaxed">{roast.roast}</p>
              </div>

              {roast.red_flags?.length > 0 && (
                <div>
                  <div className="font-mono text-[10px] text-ember tracking-widest mb-1.5">RED FLAGS</div>
                  <ul className="space-y-1.5">
                    {roast.red_flags.map((f, i) => (
                      <li key={i} className="font-mono text-[10px] text-ember/90 flex gap-2 items-center bg-ember/5 px-2 py-1 rounded">
                        <ShieldAlert size={10} /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  )
}
