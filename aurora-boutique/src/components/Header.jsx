import { useCallback, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Menu, Search, ShoppingBag, X } from 'lucide-react'
import { store } from '../config/store'
import { useCart } from '../hooks/useCart'
import { useDialogFocus } from '../hooks/useDialogFocus'

const categories = [
  ['Semijoias', '/colecao?categoria=Semijoias'],
  ['Roupas', '/colecao?categoria=Roupas'],
  ['Acessórios', '/colecao?categoria=Acessórios']
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const { count, openCart } = useCart()
  const navigate = useNavigate()
  const location = useLocation()
  const currentCategory = new URLSearchParams(location.search).get('categoria')
  const onCollection = location.pathname === '/colecao'
  const closeMenu = useCallback(() => setMenuOpen(false), [])
  const menuDialogRef = useDialogFocus(menuOpen, closeMenu)

  const submitSearch = event => {
    event.preventDefault()
    const term = query.trim()
    navigate(`/colecao${term ? `?busca=${encodeURIComponent(term)}` : ''}`)
    setSearchOpen(false)
    setMenuOpen(false)
  }

  const Logo = () => <Link to="/" className="brand" aria-label={`${store.name} — início`}>
    {store.logoUrl ? <img src={store.logoUrl} alt={store.logoAlt}/> : <span>{store.name}<small>MODA & ACESSÓRIOS</small></span>}
  </Link>

  return <header className="site-header">
    <div className="announcement">{store.announcement}</div>
    <div className="header-main">
      <div className="header-leading">
        <button className="icon-button mobile-only" aria-label="Abrir menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}><Menu/></button>
        <button className="icon-button desktop-search" aria-label="Abrir busca" aria-expanded={searchOpen} onClick={() => setSearchOpen(value => !value)}><Search/></button>
      </div>
      <Logo/>
      <div className="header-actions">
        <button className="icon-button mobile-search" aria-label="Abrir busca" aria-expanded={searchOpen} onClick={() => setSearchOpen(value => !value)}><Search/></button>
        <button className="icon-button bag-link" aria-label={`Abrir sacola com ${count} ${count === 1 ? 'item' : 'itens'}`} onClick={openCart}><ShoppingBag/><span className="bag-count">{count}</span></button>
      </div>
    </div>
    <nav className="desktop-nav" aria-label="Navegação principal">
      <Link className={onCollection && !currentCategory ? 'active' : ''} to="/colecao">Novidades</Link>
      {categories.map(([label, to]) => <Link key={label} className={onCollection && currentCategory === label ? 'active' : ''} to={to}>{label}</Link>)}
      <NavLink to="/sobre">A loja</NavLink>
    </nav>

    {searchOpen && <form className="search-bar" role="search" onSubmit={submitSearch}>
      <Search size={18} aria-hidden="true"/><label className="visually-hidden" htmlFor="site-search">Buscar produtos</label><input id="site-search" autoFocus value={query} onChange={event => setQuery(event.target.value)} placeholder="O que você está procurando?"/>
      <button type="submit">Buscar</button><button type="button" className="icon-button" onClick={() => setSearchOpen(false)} aria-label="Fechar busca"><X size={18}/></button>
    </form>}

    {menuOpen && <div className="drawer-backdrop menu-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setMenuOpen(false) }}>
      <aside className="menu-drawer" ref={menuDialogRef} role="dialog" aria-modal="true" aria-label="Menu de navegação">
        <div className="menu-drawer-top"><button className="icon-button" onClick={() => setMenuOpen(false)} aria-label="Fechar menu"><X/></button><Logo/></div>
        <nav aria-label="Navegação mobile">
          <Link to="/" onClick={() => setMenuOpen(false)}>Início</Link>
          <Link to="/colecao" onClick={() => setMenuOpen(false)}>Catálogo</Link>
          <Link to="/contato" onClick={() => setMenuOpen(false)}>Contato</Link>
        </nav>
        <div className="menu-drawer-bottom"><span>Quer ajuda com um pedido?</span><Link to="/faq" onClick={() => setMenuOpen(false)}>Acesse as perguntas frequentes</Link></div>
      </aside>
    </div>}
  </header>
}
