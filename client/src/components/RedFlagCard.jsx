import { AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function RedFlagCard({ flags = [] }) {
  if (!flags || flags.length === 0) return null;

  return (
    <div className="space-y-3 mt-6">
      <h4 className="font-mono text-xs text-ember tracking-widest flex items-center gap-2">
        <AlertTriangle size={14} /> DETECTED RED FLAGS
      </h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {flags.map((flag, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="flex items-start gap-3 p-3 border border-ember/30 bg-ember/5 rounded-lg backdrop-blur-sm"
          >
            <AlertTriangle className="text-ember shrink-0 mt-0.5" size={16} />
            <span className="text-sm font-medium text-ember/90">{flag}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
