import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ExternalLink, X, Share2, Trash2 } from 'lucide-react'
import TrustScore from './TrustScore'
import RedFlagCard from './RedFlagCard'
import { api } from '../api'
import toast from 'react-hot-toast'

export default function ActiveRoastCard({ roast, onClose, onDelete }) {
  if (!roast) return null

  const handleDelete = async () => {
    if(!window.confirm('Are you sure you want to delete this report?')) return;
    try {
      await api.deleteRoast(roast.id);
      toast.success('Report deleted.');
      if(onClose) onClose();
      if(onDelete) onDelete(roast.id);
    } catch (e) {
      toast.error('Failed to delete report.');
    }
  }

  const handleShare = () => {
    const url = `${window.location.origin}/roast/${roast.id}`;
    if (navigator.share) {
      navigator.share({ title: roast.title, text: roast.verdict, url }).catch(()=>{});
    } else {
      navigator.clipboard.writeText(url);
      toast.success('Link copied to clipboard!');
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="border border-smoke/30 bg-ink/60 backdrop-blur-xl rounded-2xl overflow-hidden shadow-2xl"
    >
      <div className="bg-ink border-b border-smoke/20 px-6 py-4 flex items-center justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <span className="bg-ember/20 text-ember px-2 py-1 rounded font-mono text-xs tracking-widest uppercase">
            {roast.roast_style || 'Funny'}
          </span>
          <span className="font-mono text-xs text-ash/60">
            ID: {roast.id?.split('-')[0]}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={handleShare} className="p-2 text-ash hover:text-cream transition-colors rounded-full hover:bg-smoke/10" title="Share Report">
            <Share2 size={16} />
          </button>
          <button onClick={handleDelete} className="p-2 text-ash hover:text-ember transition-colors rounded-full hover:bg-smoke/10" title="Delete Report">
            <Trash2 size={16} />
          </button>
          {onClose && (
            <button onClick={onClose} className="p-2 text-ash hover:text-cream transition-colors rounded-full hover:bg-smoke/10">
              <X size={18} />
            </button>
          )}
        </div>
      </div>

      <div className="p-6 md:p-8 space-y-8">
        <div className="space-y-3">
          <h2 className="font-display text-3xl md:text-4xl text-cream leading-tight">
            {roast.title}
          </h2>
          <a
            href={roast.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-ash hover:text-gold transition-colors font-mono text-sm break-all"
          >
            {roast.url}
            <ExternalLink size={14} />
          </a>
        </div>

        <TrustScore score={roast.trust_score} />

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <h3 className="font-mono text-xs text-gold tracking-widest">EXECUTIVE SUMMARY</h3>
            <p className="text-smoke/90 text-sm leading-relaxed border-l-2 border-gold/30 pl-4 py-1">
              {roast.summary}
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="font-mono text-xs text-ember tracking-widest">THE ROAST</h3>
            <p className="text-cream text-base leading-relaxed italic border-l-2 border-ember/30 pl-4 py-1 font-serif">
              "{roast.roast}"
            </p>
          </div>
        </div>

        <div className="bg-smoke/5 border border-smoke/10 p-6 rounded-xl text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent opacity-50"></div>
          <h3 className="font-mono text-xs text-ash tracking-widest mb-3">FINAL VERDICT</h3>
          <p className="font-display text-2xl md:text-3xl text-gold">
            {roast.verdict}
          </p>
        </div>

        <RedFlagCard flags={roast.red_flags} />
      </div>
    </motion.div>
  )
}
