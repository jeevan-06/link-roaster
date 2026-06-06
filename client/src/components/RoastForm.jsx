import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'
import { api } from '../api'

const PLACEHOLDER_URLS = [
  'https://openai.com/blog/chatgpt',
  'https://techcrunch.com/...',
  'https://www.nytimes.com/...',
]

const ERROR_MESSAGES = {
  INVALID_URL: "That doesn't look like a real URL. Include https://",
  SOCIAL_BLOCK: "Social media blocks our bots. Even we can't sneak in.",
  DOMAIN_NOT_FOUND: "That domain doesn't exist. Double-check the URL.",
  TIMEOUT: "Page took too long. It might be down.",
  ACCESS_DENIED: "Access denied. This page blocks automated access.",
  NOT_FOUND: "404 — that page doesn't exist.",
  NO_CONTENT: "No readable text found. Maybe a JS-heavy page?",
  AI_RATE_LIMIT: "AI overloaded. Wait a moment and try again.",
  AI_ERROR: "The roast machine jammed. Try again.",
  TOO_MANY_REQUESTS: "Slow down! Max 8 roasts per minute.",
}

const PERSONALITIES = ['Funny', 'Savage', 'Professional', 'Sarcastic'];

const DEMO_URLS = [
  { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Main_Page' },
  { label: 'GitHub', url: 'https://github.com' },
  { label: 'OpenAI', url: 'https://openai.com' },
  { label: 'Medium Blog', url: 'https://medium.com' }
];

export default function RoastForm({ onRoastComplete }) {
  const [url, setUrl] = useState('')
  const [personality, setPersonality] = useState('Funny')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [stage, setStage] = useState(null) 
  const [placeholderIdx] = useState(() => Math.floor(Math.random() * PLACEHOLDER_URLS.length))
  const inputRef = useRef(null)

  const STAGES = [
    { key: 'scraping', label: 'INTERCEPTING TRANSMISSION...' },
    { key: 'analyzing', label: 'ANALYZING INTELLIGENCE...' },
    { key: 'saving', label: 'FILING REPORT...' },
  ]

  const handleSubmit = async (e) => {
    e?.preventDefault()
    const trimmed = url.trim()
    if (!trimmed) return

    try {
      const parsed = new URL(trimmed.startsWith('http') ? trimmed : `https://${trimmed}`)
      if (!['http:', 'https:'].includes(parsed.protocol)) throw new Error()
    } catch {
      setError("That doesn't look like a real URL. Include https://")
      inputRef.current?.focus()
      return
    }

    setLoading(true)
    setError(null)

    const stageTimers = []
    stageTimers.push(setTimeout(() => setStage('scraping'), 0))
    stageTimers.push(setTimeout(() => setStage('analyzing'), 3000))
    stageTimers.push(setTimeout(() => setStage('saving'), 8000))

    try {
      const targetUrl = trimmed.startsWith('http') ? trimmed : `https://${trimmed}`;
      const data = await api.roast(targetUrl, personality);
      stageTimers.forEach(clearTimeout)
      setStage(null)
      setUrl('')
      if(onRoastComplete) onRoastComplete(data.roast)
      toast.success('Dossier filed successfully.')
    } catch (err) {
      stageTimers.forEach(clearTimeout)
      setStage(null)
      const msg = ERROR_MESSAGES[err.code] || err.message || 'Something went wrong.'
      setError(msg)
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText()
      if (text) {
        setUrl(text.trim())
        setError(null)
      }
    } catch {
      inputRef.current?.focus()
    }
  }

  const currentStageIdx = STAGES.findIndex(s => s.key === stage)

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="classified-stamp text-ember text-xs">SUBMIT TARGET</div>
        </div>
        <div className="flex items-center gap-3">
          <label className="font-mono text-xs text-ash">STYLE:</label>
          <select 
            value={personality}
            onChange={(e) => setPersonality(e.target.value)}
            disabled={loading}
            className="bg-ink text-cream border border-smoke/30 font-mono text-xs py-1 px-2 rounded-md outline-none focus:border-gold"
          >
            {PERSONALITIES.map(p => <option key={p} value={p}>{p.toUpperCase()}</option>)}
          </select>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="relative">
        <div className={`
          relative border-2 transition-all duration-200 rounded-xl overflow-hidden shadow-xl
          ${error ? 'border-ember' : 'border-smoke/30'}
          ${loading ? 'border-gold opacity-80' : 'hover:border-smoke/60'}
          bg-ink/40 backdrop-blur-md
        `}>
          <div className="flex flex-col sm:flex-row items-stretch">
            <div className="flex-1 relative">
              <input
                ref={inputRef}
                type="text"
                value={url}
                onChange={(e) => { setUrl(e.target.value); setError(null) }}
                placeholder={PLACEHOLDER_URLS[placeholderIdx]}
                disabled={loading}
                className="
                  w-full px-6 py-5 bg-transparent
                  font-mono text-sm text-cream placeholder-ash/40
                  outline-none border-none focus:ring-0
                  disabled:opacity-50 disabled:cursor-not-allowed
                "
              />
            </div>
            <div className="flex sm:border-l sm:border-smoke/20 border-t border-smoke/20 sm:border-t-0">
              <button
                type="button"
                onClick={handlePaste}
                disabled={loading}
                className="
                  px-4 py-4 sm:py-5 flex-1 sm:flex-none border-r border-smoke/20 sm:border-r-0
                  font-mono text-xs text-ash hover:text-cream hover:bg-smoke/10
                  transition-colors disabled:opacity-30
                "
              >
                PASTE
              </button>
              <button
                type="submit"
                disabled={loading || !url.trim()}
                className="
                  px-8 py-4 sm:py-5 flex-1 sm:flex-none
                  bg-ember/90 text-cream font-display text-lg tracking-widest
                  hover:bg-ember active:scale-95
                  transition-all duration-150
                  disabled:opacity-40 disabled:cursor-not-allowed
                "
              >
                {loading ? '...' : 'ROAST'}
              </button>
            </div>
          </div>
        </div>
      </form>

      <AnimatePresence>
        {loading && stage && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-4 border border-gold/30 bg-gold/5 p-4 rounded-xl backdrop-blur-sm"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-xs text-gold tracking-widest">
                {STAGES.find(s => s.key === stage)?.label}
              </span>
              <span className="font-mono text-xs text-ash/60">
                STAGE {currentStageIdx + 1}/{STAGES.length}
              </span>
            </div>
            <div className="flex gap-2">
              {STAGES.map((s, i) => (
                <div
                  key={s.key}
                  className={`h-1.5 rounded-full flex-1 transition-all duration-500 ${
                    i <= currentStageIdx ? 'bg-gold' : 'bg-smoke/20'
                  }`}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-3 overflow-hidden"
          >
            <div className="border border-ember/50 bg-ember/10 px-4 py-3 rounded-lg flex items-start gap-3">
              <span className="font-mono text-ember text-xs mt-0.5 shrink-0">⚠ ERROR:</span>
              <span className="font-mono text-xs text-cream/90">{error}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <span className="font-mono text-[10px] text-ash tracking-widest uppercase">DEMO TARGETS:</span>
        {DEMO_URLS.map(demo => (
          <button
            key={demo.label}
            type="button"
            onClick={() => { setUrl(demo.url); setError(null); }}
            disabled={loading}
            className="font-mono text-xs px-3 py-1 bg-smoke/10 backdrop-blur-[8px] hover:bg-smoke/20 text-cream/90 hover:text-cream rounded-full border border-white/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {demo.label}
          </button>
        ))}
      </div>
    </div>
  )
}
