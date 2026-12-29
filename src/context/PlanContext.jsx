import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'soma:plan:v1'
const VALID_TYPES = new Set(['muscle', 'organ', 'pain', 'exercise'])
const PlanContext = createContext(null)

function loadPlan() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((item) => item && VALID_TYPES.has(item.type) && typeof item.id === 'string')
  } catch {
    return []
  }
}

export function PlanProvider({ children }) {
  const [items, setItems] = useState(loadPlan)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      /* storage can be unavailable in private mode — the plan still works for this visit */
    }
  }, [items])

  // Keep multiple open tabs in sync.
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY) setItems(loadPlan())
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const has = useCallback((type, id) => items.some((i) => i.type === type && i.id === id), [items])

  const toggle = useCallback((type, id) => {
    setItems((prev) => {
      const exists = prev.some((i) => i.type === type && i.id === id)
      return exists ? prev.filter((i) => !(i.type === type && i.id === id)) : [...prev, { type, id }]
    })
  }, [])

  const remove = useCallback((type, id) => {
    setItems((prev) => prev.filter((i) => !(i.type === type && i.id === id)))
  }, [])

  const addMany = useCallback((type, ids) => {
    setItems((prev) => {
      const next = [...prev]
      for (const id of ids) {
        if (!next.some((i) => i.type === type && i.id === id)) next.push({ type, id })
      }
      return next
    })
  }, [])

  const clear = useCallback(() => setItems([]), [])

  const value = useMemo(
    () => ({ items, count: items.length, has, toggle, remove, addMany, clear }),
    [items, has, toggle, remove, addMany, clear],
  )

  return <PlanContext.Provider value={value}>{children}</PlanContext.Provider>
}

export function usePlan() {
  const ctx = useContext(PlanContext)
  if (!ctx) throw new Error('usePlan must be used inside PlanProvider')
  return ctx
}
