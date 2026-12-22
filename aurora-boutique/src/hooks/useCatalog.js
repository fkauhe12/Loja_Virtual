import { useEffect, useState } from 'react'
import { products as demoProducts } from '../data/products'

export default function useCatalog() {
  const [catalog, setCatalog] = useState(demoProducts)

  useEffect(() => {
    let active = true
    fetch('/api/catalog', { headers: { Accept: 'application/json' } })
      .then(async response => {
        if (!response.ok) return null
        const contentType = response.headers.get('content-type') || ''
        if (!contentType.includes('application/json')) return null
        return response.json()
      })
      .then(result => {
        if (active && Array.isArray(result?.products)) setCatalog(result.products)
      })
      .catch(() => {})
    return () => { active = false }
  }, [])

  return catalog
}
