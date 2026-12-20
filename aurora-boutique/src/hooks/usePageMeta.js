import { useEffect } from 'react'
import { store } from '../config/store'

export function usePageMeta(pageTitle, description) {
  useEffect(() => {
    document.title = pageTitle === 'Início' ? `${store.name} — Moda & Acessórios` : `${pageTitle} | ${store.name}`
    const descriptionElement = document.querySelector('meta[name="description"]')
    if (descriptionElement && description) descriptionElement.setAttribute('content', description)
    const hash = window.location.hash.slice(1)
    if (hash) {
      const frame = window.requestAnimationFrame(() => document.getElementById(decodeURIComponent(hash))?.scrollIntoView())
      return () => window.cancelAnimationFrame(frame)
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pageTitle, description])
}
