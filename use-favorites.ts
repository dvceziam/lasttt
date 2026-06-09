"use client"

import { useCallback, useEffect, useState } from "react"

const KEY = "sambungkata:favorites"

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY)
      if (raw) setFavorites(JSON.parse(raw))
    } catch {
      // ignore
    }
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (!loaded) return
    try {
      localStorage.setItem(KEY, JSON.stringify(favorites))
    } catch {
      // ignore
    }
  }, [favorites, loaded])

  const toggle = useCallback((word: string) => {
    setFavorites((prev) =>
      prev.includes(word) ? prev.filter((w) => w !== word) : [...prev, word],
    )
  }, [])

  const clear = useCallback(() => setFavorites([]), [])

  const has = useCallback(
    (word: string) => favorites.includes(word),
    [favorites],
  )

  return { favorites, toggle, clear, has, loaded }
}
