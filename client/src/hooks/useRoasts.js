import { useState, useEffect, useCallback } from 'react'
import { api } from '../api'

export function useRoasts(initialCategory = 'all') {
  const [roasts, setRoasts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [category, setCategory] = useState(initialCategory)
  const [offset, setOffset] = useState(0)
  const [hasMore, setHasMore] = useState(true)
  const LIMIT = 12

  const fetchRoasts = useCallback(async (reset = false) => {
    const currentOffset = reset ? 0 : offset
    setLoading(true)
    try {
      const data = await api.getRoasts({ limit: LIMIT, offset: currentOffset, category })
      if (reset) {
        setRoasts(data.roasts)
      } else {
        setRoasts(prev => [...prev, ...data.roasts])
      }
      setHasMore(data.roasts.length === LIMIT)
      setOffset(currentOffset + LIMIT)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [category, offset])

  useEffect(() => {
    setOffset(0)
    setHasMore(true)
    fetchRoasts(true)
  }, [category])

  const loadMore = () => {
    if (!loading && hasMore) fetchRoasts(false)
  }

  const prependRoast = useCallback((roast) => {
    setRoasts(prev => [roast, ...prev])
  }, [])

  return { roasts, loading, error, category, setCategory, loadMore, hasMore, prependRoast }
}

export function useStats() {
  const [stats, setStats] = useState(null)

  useEffect(() => {
    api.getStats().then(setStats).catch(() => {})
  }, [])

  return stats
}

export function useTrending() {
  const [trending, setTrending] = useState([])

  useEffect(() => {
    api.getTrending().then(d => setTrending(d.roasts || [])).catch(() => {})
  }, [])

  return trending
}
