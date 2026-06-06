import { motion } from 'framer-motion';

export default function TrustScore({ score, reasoning }) {
  const radius = 35;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  let colorClass = 'text-red-500';
  if (score >= 41 && score <= 70) colorClass = 'text-yellow-500';
  if (score >= 71) colorClass = 'text-green-500';

  return (
    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 p-4 border border-smoke/20 rounded-xl bg-ink/5 backdrop-blur-md">
      <div className="relative w-24 h-24 shrink-0">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r={radius} stroke="currentColor" strokeWidth="8" fill="transparent" className="text-smoke/10" />
          <motion.circle
            cx="50"
            cy="50"
            r={radius}
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className={colorClass}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-2xl font-bold">{score}</span>
          <span className="text-[10px] text-ash tracking-widest uppercase">Trust</span>
        </div>
      </div>
      <div className="flex-1 text-center sm:text-left mt-2 sm:mt-0">
        <h4 className="font-mono text-xs text-ash tracking-widest mb-1">AI TRUST ANALYSIS</h4>
        <p className="text-sm text-smoke/90 leading-relaxed">
          {reasoning || "Analyzed based on source credibility, transparency, and bias."}
        </p>
      </div>
    </div>
  );
}
