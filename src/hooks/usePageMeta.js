import { useEffect } from 'react'

const BASE = 'SOMA — The body, explained.'

export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} — SOMA` : BASE
    if (description) {
      const meta = document.querySelector('meta[name="description"]')
      if (meta) meta.setAttribute('content', description)
    }
    return () => {
      document.title = BASE
    }
  }, [title, description])
}
