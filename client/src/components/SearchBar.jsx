import { useState, useCallback } from 'react'
import { api } from '../api'

export default function SearchBar({ onResults, onClear }) {
  const [query, setQuery] = useState('')
  const [searching, setSearching] = useState(false)

  const handleSearch = useCallback(async (q) => {
    if (!q || q.length < 2) {
      onClear()
      return
    }
    setSearching(true)
    try {
      const data = await api.search(q)
      onResults(data.roasts)
    } catch {
      // ignore
    } finally {
      setSearching(false)
    }
  }, [onResults, onClear])

  const handleChange = (e) => {
    const val = e.target.value
    setQuery(val)
    // Debounce
    clearTimeout(window._searchTimer)
    window._searchTimer = setTimeout(() => handleSearch(val), 400)
  }

  const handleClear = () => {
    setQuery('')
    onClear()
  }

  return (
    <div className="relative flex items-stretch border border-smoke/30 bg-cream">
      <span className="font-mono text-xs text-ash/50 px-3 flex items-center shrink-0">
        {searching ? '⟳' : '⌕'}
      </span>
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder="search dossiers..."
        className="flex-1 py-2 pr-2 bg-transparent font-mono text-xs text-ink placeholder-ash/30 outline-none"
      />
      {query && (
        <button
          onClick={handleClear}
          className="px-3 font-mono text-xs text-ash hover:text-ember transition-colors"
        >
          ✕
        </button>
      )}
    </div>
  )
}
