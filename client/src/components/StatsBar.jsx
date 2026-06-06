export default function StatsBar({ stats }) {
  if (!stats) return null

  return (
    <div className="border-b border-smoke/20 bg-ink/5">
      <div className="max-w-5xl mx-auto px-4 py-2 flex items-center gap-6 overflow-x-auto">
        <div className="flex items-center gap-2 shrink-0">
          <span className="font-mono text-xs text-ash/50 tracking-widest">TOTAL:</span>
          <span className="font-mono text-xs text-ink font-bold">{stats.total}</span>
        </div>
        <div className="w-px h-4 bg-smoke/20" />
        <div className="flex items-center gap-2 shrink-0">
          <span className="font-mono text-xs text-ash/50 tracking-widest">AVG HYPE:</span>
          <span className={`font-mono text-xs font-bold ${stats.avgHype > 60 ? 'text-ember' : 'text-classified'}`}>
            {stats.avgHype}/100
          </span>
        </div>
        <div className="w-px h-4 bg-smoke/20" />
        <div className="flex items-center gap-2 shrink-0">
          <span className="font-mono text-xs text-ash/50 tracking-widest">AVG CRED:</span>
          <span className={`font-mono text-xs font-bold ${stats.avgCredibility > 60 ? 'text-classified' : 'text-ember'}`}>
            {stats.avgCredibility}/100
          </span>
        </div>
        <div className="w-px h-4 bg-smoke/20" />
        <div className="flex items-center gap-2 shrink-0">
          <span className="font-mono text-xs text-ash/50 tracking-widest">TOP CATEGORY:</span>
          <span className="font-mono text-xs text-ink font-bold uppercase">{stats.topCategory}</span>
        </div>
      </div>
    </div>
  )
}
