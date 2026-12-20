import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal } from 'lucide-react'
import { products, categories } from '../data/products'
import ProductCard from '../components/ProductCard'
import { usePageMeta } from '../hooks/usePageMeta'

export default function Collection() {
  const [params, setParams] = useSearchParams()
  const initialCategory = params.get('categoria') || 'Todas'
  const [category, setCategory] = useState(initialCategory)
  const [search, setSearch] = useState(params.get('busca') || '')
  const [sort, setSort] = useState('featured')
  usePageMeta('Catálogo', 'Explore roupas, semijoias e acessórios da coleção.')

  useEffect(() => {
    setCategory(params.get('categoria') || 'Todas')
    setSearch(params.get('busca') || '')
  }, [params])

  const selectCategory = value => {
    setCategory(value)
    const nextParams = new URLSearchParams(params)
    if (value === 'Todas') nextParams.delete('categoria')
    else nextParams.set('categoria', value)
    setParams(nextParams, { replace: true })
  }

  const filtered = useMemo(() => products.filter(p => (category === 'Todas' || p.category === category) && p.name.toLowerCase().includes(search.toLowerCase())), [category, search])
  const sorted = useMemo(() => [...filtered].sort((a, b) => {
    if (sort === 'price-asc') return a.price - b.price
    if (sort === 'price-desc') return b.price - a.price
    return products.indexOf(a) - products.indexOf(b)
  }), [filtered, sort])

  const resetFilters = () => {
    setCategory('Todas')
    setSearch('')
    setParams({}, { replace: true })
  }

  return <div className="page-shell collection-page">
    <div className="page-intro"><p className="eyebrow">ESCOLHA COM CALMA</p><h1>Nossa coleção</h1><p>Peças para acompanhar seu jeito de ser.</p></div>
    <div className="collection-tools"><div className="filter-pills" aria-label="Filtrar por categoria">{['Todas', ...categories.map(item => item.name)].map(item => <button type="button" className={category === item ? 'active' : ''} aria-pressed={category === item} onClick={() => selectCategory(item)} key={item}>{item}</button>)}</div>
      <div className="collection-controls"><label className="collection-search"><Search size={17}/><span className="visually-hidden">Buscar produto</span><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Buscar produto"/></label><label className="sort-control"><SlidersHorizontal size={15}/><span className="visually-hidden">Ordenar produtos</span><select value={sort} onChange={event => setSort(event.target.value)}><option value="featured">Destaques</option><option value="price-asc">Menor preço</option><option value="price-desc">Maior preço</option></select></label></div>
    </div>
    <p className="result-count" aria-live="polite">{sorted.length} {sorted.length === 1 ? 'produto encontrado' : 'produtos encontrados'}</p>
    {sorted.length ? <div className="product-grid">{sorted.map(product => <ProductCard key={product.id} product={product}/>)}</div> : <div className="empty-state"><h2>Nenhum produto encontrado</h2><p>Tente outro termo ou escolha uma categoria diferente.</p><button className="button button-dark" onClick={resetFilters}>Limpar filtros</button></div>}
  </div>
}
