import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal } from 'lucide-react'
import { audiences, categories, catalogNotice } from '../data/products'
import ProductCard from '../components/ProductCard'
import { usePageMeta } from '../hooks/usePageMeta'
import useCatalog from '../hooks/useCatalog'

const normalizeSearch = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR')

export default function Collection() {
  const [params, setParams] = useSearchParams()
  const initialCategory = params.get('categoria') || 'Todas'
  const initialAudience = params.get('publico') || 'todos'
  const [category, setCategory] = useState(initialCategory)
  const [audience, setAudience] = useState(initialAudience)
  const [search, setSearch] = useState(params.get('busca') || '')
  const [sort, setSort] = useState('featured')
  const catalog = useCatalog()
  usePageMeta('Catálogo', 'Explore roupas, semijoias e acessórios da coleção.')

  useEffect(() => {
    setCategory(params.get('categoria') || 'Todas')
    setAudience(params.get('publico') || 'todos')
    setSearch(params.get('busca') || '')
  }, [params])

  const selectCategory = value => {
    setCategory(value)
    const nextParams = new URLSearchParams(params)
    if (value === 'Todas') nextParams.delete('categoria')
    else nextParams.set('categoria', value)
    setParams(nextParams, { replace: true })
  }

  const selectAudience = value => {
    setAudience(value)
    const nextParams = new URLSearchParams(params)
    if (value === 'todos') nextParams.delete('publico')
    else nextParams.set('publico', value)
    setParams(nextParams, { replace: true })
  }

  const updateSearch = value => {
    setSearch(value)
    const nextParams = new URLSearchParams(params)
    if (value.trim()) nextParams.set('busca', value)
    else nextParams.delete('busca')
    setParams(nextParams, { replace: true })
  }

  const filtered = useMemo(() => catalog.filter(product => {
    const matchesCategory = category === 'Todas' || product.category === category
    const matchesAudience = audience === 'todos' || product.audience === audience
    const searchableText = normalizeSearch(`${product.name} ${product.description}`)
    return matchesCategory && matchesAudience && searchableText.includes(normalizeSearch(search.trim()))
  }), [catalog, category, audience, search])
  const sorted = useMemo(() => [...filtered].sort((a, b) => {
    if (sort === 'price-asc') return a.price - b.price
    if (sort === 'price-desc') return b.price - a.price
    return catalog.indexOf(a) - catalog.indexOf(b)
  }), [catalog, filtered, sort])

  const resetFilters = () => {
    setCategory('Todas')
    setAudience('todos')
    setSearch('')
    setParams({}, { replace: true })
  }

  const emptyMessage = category === 'Kits'
    ? 'Os kits e valores padronizados aguardam definição comercial da loja.'
    : audience === 'masculino'
      ? 'Ainda não há produtos demonstrativos cadastrados para esse público.'
      : 'Tente outro termo ou escolha um público ou categoria diferente.'

  return <div className="page-shell collection-page">
    <div className="page-intro"><p className="eyebrow">ESCOLHA COM CALMA</p><h1>Nossa coleção</h1><p>Peças para acompanhar seu jeito de ser.</p></div>
    {catalog.some(product => product.demo) && <p className="catalog-notice">{catalogNotice}</p>}
    <div className="collection-tools">
      <div className="filter-groups">
        <fieldset className="filter-group"><legend>Público</legend><div className="filter-pills">{audiences.map(item => <button type="button" className={audience === item.value ? 'active' : ''} aria-pressed={audience === item.value} onClick={() => selectAudience(item.value)} key={item.value}>{item.label}</button>)}</div></fieldset>
        <fieldset className="filter-group"><legend>Categoria</legend><div className="filter-pills">{['Todas', ...categories.map(item => item.name)].map(item => <button type="button" className={category === item ? 'active' : ''} aria-pressed={category === item} onClick={() => selectCategory(item)} key={item}>{item}</button>)}</div></fieldset>
      </div>
      <div className="collection-controls"><label className="collection-search"><Search size={17}/><span className="visually-hidden">Buscar produto</span><input value={search} onChange={event => updateSearch(event.target.value)} placeholder="Buscar produto"/></label><label className="sort-control"><SlidersHorizontal size={15}/><span className="visually-hidden">Ordenar produtos</span><select value={sort} onChange={event => setSort(event.target.value)}><option value="featured">Destaques</option><option value="price-asc">Menor preço</option><option value="price-desc">Maior preço</option></select></label></div>
    </div>
    <p className="result-count" aria-live="polite">{sorted.length} {sorted.length === 1 ? 'produto encontrado' : 'produtos encontrados'}</p>
    {sorted.length ? <div className="product-grid">{sorted.map(product => <ProductCard key={product.id} product={product}/>)}</div> : <div className="empty-state"><h2>Nenhum produto encontrado</h2><p>{emptyMessage}</p><button className="button button-dark" onClick={resetFilters}>Limpar filtros</button></div>}
  </div>
}
