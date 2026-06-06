import { BarChart3, ShieldAlert, Activity, Hash } from 'lucide-react';
import { useStats } from '../hooks/useRoasts';

export default function AnalyticsDashboard() {
  const stats = useStats();

  if (!stats) return <div className="animate-pulse h-24 bg-smoke/10 rounded-xl" />;

  const getHostname = (u) => {
    try {
      return new URL(u.startsWith('http') ? u : `https://${u}`).hostname;
    } catch {
      return u;
    }
  };

  const cards = [
    { label: 'TOTAL ROASTS', value: stats.total || 0, icon: Hash, color: 'text-gold' },
    { label: 'AVG TRUST SCORE', value: stats.avgTrust || 0, icon: Activity, color: stats.avgTrust > 70 ? 'text-green-400' : 'text-yellow-400' },
    { label: 'MOST COMMON RED FLAG', value: stats.commonFlag || 'None', icon: ShieldAlert, color: 'text-ember' },
    { label: 'LATEST TARGET', value: stats.recent ? getHostname(stats.recent.url) : 'N/A', icon: BarChart3, color: 'text-blue-400' }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-8">
      {cards.map((c, i) => (
        <div key={i} className="p-5 border border-smoke/20 rounded-2xl bg-ink/30 backdrop-blur-md shadow-xl flex flex-col gap-2 hover:border-smoke/40 transition-colors">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] text-ash tracking-widest">{c.label}</span>
            <c.icon size={16} className={c.color} />
          </div>
          <div className="font-display text-2xl truncate text-cream">{c.value}</div>
        </div>
      ))}
    </div>
  );
}
