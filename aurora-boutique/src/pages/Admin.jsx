import { useCallback, useEffect, useState } from 'react'
import { LogOut, PackagePlus, Pencil, ShieldCheck, Trash2 } from 'lucide-react'
import { formatPrice, store } from '../config/store'
import { adminDemoProducts } from '../data/adminDemoProducts'
import { usePageMeta } from '../hooks/usePageMeta'

const emptyProduct = {
  name: '',
  category: 'Roupas',
  type: 'roupa',
  audience: 'masculino',
  description: '',
  image: '',
  price: '',
  stock: '0',
  sizes: '',
  active: true,
  demo: false
}

const previewMode = import.meta.env.DEV || import.meta.env.VITE_ADMIN_PREVIEW === 'true'

async function adminRequest(action, options = {}) {
  const response = await fetch(`/api/admin?action=${action}`, {
    ...options,
    headers: {
      Accept: 'application/json',
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers
    }
  })
  const contentType = response.headers.get('content-type') || ''
  if (!contentType.includes('application/json')) throw new Error('API_UNAVAILABLE')
  const result = await response.json()
  if (!response.ok) {
    const error = new Error(result.error || 'Não foi possível concluir a solicitação.')
    error.code = result.code
    error.status = response.status
    throw error
  }
  return result
}

export default function Admin() {
  const [view, setView] = useState('checking')
  const [setupMessage, setSetupMessage] = useState('')
  const [message, setMessage] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [products, setProducts] = useState([])
  const [form, setForm] = useState(emptyProduct)
  const [editingId, setEditingId] = useState('')
  const [saving, setSaving] = useState(false)

  usePageMeta('Administração', `Área administrativa da ${store.name}.`)

  const loadProducts = useCallback(async () => {
    const result = await adminRequest('products')
    setProducts(result.products)
  }, [])

  useEffect(() => {
    let active = true

    if (previewMode) {
      setProducts(adminDemoProducts)
      setView('login')
      return () => { active = false }
    }

    adminRequest('session')
      .then(async result => {
        if (!active) return
        if (result.authenticated) {
          setView('dashboard')
          await loadProducts()
        } else setView('login')
      })
      .catch(error => {
        if (!active) return
        setSetupMessage(error.code === 'ADMIN_NOT_CONFIGURED'
          ? 'O acesso administrativo será ativado quando a loja conectar o banco e configurar as credenciais no servidor.'
          : 'A API administrativa ainda não está conectada a este ambiente. A tela pode ser revisada com npm run dev.')
        setView('setup')
      })

    return () => { active = false }
  }, [loadProducts])

  const handleLogin = async event => {
    event.preventDefault()
    setMessage('')
    try {
      await adminRequest('login', { method: 'POST', body: JSON.stringify({ email, password }) })
      setPassword('')
      setView('dashboard')
      await loadProducts()
    } catch (error) {
      setMessage(error.code === 'ADMIN_NOT_CONFIGURED'
        ? 'O acesso ainda não foi configurado no servidor.'
        : error.message === 'API_UNAVAILABLE'
          ? 'A API de autenticação não está ativa neste servidor.'
          : error.message)
    }
  }

  const openDemo = () => {
    setProducts(adminDemoProducts.map(product => ({ ...product, sizes: [...product.sizes] })))
    setMessage('')
    setView('dashboard')
  }

  const startNew = () => {
    setForm({ ...emptyProduct })
    setEditingId('')
    setMessage('')
  }

  const startEdit = product => {
    setForm({ ...product, price: String(product.price), stock: String(product.stock), sizes: (product.sizes || []).join(', ') })
    setEditingId(product.id)
    setMessage('')
  }

  const handleSave = async event => {
    event.preventDefault()
    setSaving(true)
    setMessage('')
    const payload = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      sizes: form.sizes.split(',').map(value => value.trim()).filter(Boolean),
      ...(previewMode ? { demo: true } : {})
    }

    try {
      if (previewMode) {
        if (editingId) {
          setProducts(current => current.map(product => product.id === editingId ? { ...product, ...payload } : product))
        } else {
          setProducts(current => [{ ...payload, id: `preview-${Date.now()}` }, ...current])
        }
        startNew()
        setMessage('Prévia atualizada. Essa alteração existe somente nesta sessão e não foi salva em banco.')
      } else {
        await adminRequest(`products${editingId ? `&id=${encodeURIComponent(editingId)}` : ''}`, {
          method: editingId ? 'PATCH' : 'POST',
          body: JSON.stringify(payload)
        })
        await loadProducts()
        startNew()
        setMessage('Produto salvo no catálogo conectado.')
      }
    } catch (error) {
      setMessage(error.message === 'API_UNAVAILABLE' ? 'A API administrativa não está ativa.' : error.message)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async product => {
    if (!window.confirm(`Remover “${product.name}” da lista?`)) return
    try {
      if (previewMode) {
        setProducts(current => current.filter(item => item.id !== product.id))
        if (editingId === product.id) startNew()
        setMessage('Item removido apenas desta prévia. A lista original volta ao recarregar a página.')
      } else {
        await adminRequest(`products&id=${encodeURIComponent(product.id)}`, { method: 'DELETE' })
        await loadProducts()
        if (editingId === product.id) startNew()
        setMessage('Produto removido do catálogo conectado.')
      }
    } catch (error) {
      setMessage(error.message === 'API_UNAVAILABLE' ? 'A API administrativa não está ativa.' : error.message)
    }
  }

  const handleLogout = async () => {
    if (previewMode) {
      setView('login')
      setMessage('')
      return
    }
    try {
      await adminRequest('logout', { method: 'POST' })
    } finally {
      setView('login')
      setProducts([])
    }
  }

  if (view === 'checking') {
    return <main className="admin-page"><div className="admin-state"><span className="admin-kicker"><ShieldCheck size={16} /> G.M · ÁREA ADMINISTRATIVA</span><h1>Verificando acesso</h1><p>Conferindo a sessão administrativa…</p></div></main>
  }

  if (view === 'setup') {
    return <main className="admin-page"><section className="admin-state"><span className="admin-kicker"><ShieldCheck size={16} /> G.M · ÁREA ADMINISTRATIVA</span><h1>Painel da loja</h1><p>{setupMessage}</p><div className="admin-setup-steps"><strong>Endereço do painel</strong><code>/admin</code><code>http://localhost:5173/admin</code></div><small>Não existe senha padrão. O login será conectado ao servidor quando a infraestrutura do projeto for definida.</small></section></main>
  }

  if (view === 'login') {
    return <main className="admin-page admin-auth-page">
      <section className="admin-login">
        <a className="admin-brand" href="/" aria-label={`Voltar para ${store.name}`}>
          <img src={store.logoUrl} alt={store.logoAlt} />
          <span>ADMINISTRAÇÃO</span>
        </a>
        <span className="admin-kicker"><ShieldCheck size={16} /> ÁREA DA LOJA</span>
        <h1>Acesso administrativo</h1>
        <p>Entre para organizar os produtos e as informações da loja.</p>
        <form onSubmit={handleLogin}>
          <label>E-mail<input type="email" autoComplete="username" required disabled={previewMode} value={email} onChange={event => setEmail(event.target.value)} placeholder={previewMode ? 'Será definido na integração' : 'E-mail administrativo'} /></label>
          <label>Senha<input type="password" autoComplete="current-password" required disabled={previewMode} value={password} onChange={event => setPassword(event.target.value)} placeholder={previewMode ? 'Será definida na integração' : 'Senha administrativa'} /></label>
          {message && <p className="admin-feedback" role="alert">{message}</p>}
          {previewMode
            ? <button className="button button-dark" type="button" onClick={openDemo}>Abrir prévia do painel</button>
            : <button className="button button-dark" type="submit">Entrar no painel</button>}
        </form>
        {previewMode && <div className="admin-demo-note" role="note"><strong>Prévia de interface</strong><span>Este botão não valida credenciais. O painel e os exemplos servem para revisar o front-end; nenhuma alteração fica salva.</span></div>}
        <a className="admin-back-link" href="/">Voltar à loja</a>
      </section>
    </main>
  }

  return <main className="admin-page admin-dashboard">
    <header className="admin-dashboard-head">
      <div>
        <span className="admin-kicker"><ShieldCheck size={16} /> G.M · {previewMode ? 'PRÉVIA ADMINISTRATIVA' : 'PAINEL DA LOJA'}</span>
        <h1>Produtos</h1>
        <p>Organize o catálogo de roupas, acessórios e estoque.</p>
      </div>
      <button type="button" className="admin-logout" onClick={handleLogout}><LogOut size={16} /> {previewMode ? 'Voltar ao acesso' : 'Sair'}</button>
    </header>

    {previewMode && <div className="admin-demo-banner" role="note"><strong>Modo de demonstração</strong><span>Itens e alterações são temporários e não representam o catálogo real. Recarregar a página restaura os exemplos.</span></div>}

    <div className="admin-content">
      <section className="admin-product-list">
        <div className="admin-section-heading"><h2>Catálogo</h2><span>{products.length} {products.length === 1 ? 'produto' : 'produtos'}</span></div>
        {message && <p className="admin-feedback" role="status">{message}</p>}
        {products.length
          ? <div className="admin-table-wrap"><table><thead><tr><th>Produto</th><th>Categoria</th><th>Preço</th><th>Estoque</th><th>Ações</th></tr></thead><tbody>{products.map(product => <tr key={product.id}>
            <td><strong>{product.name}</strong><small>{product.audience === 'masculino' ? 'Masculino' : product.audience}{product.demo && ' · Demonstrativo'}</small></td>
            <td>{product.category}</td><td>{formatPrice(product.price)}</td><td>{product.stock}</td>
            <td><div className="admin-row-actions"><button type="button" onClick={() => startEdit(product)} aria-label={`Editar ${product.name}`}><Pencil size={16} /></button><button type="button" onClick={() => handleDelete(product)} aria-label={`Remover ${product.name}`}><Trash2 size={16} /></button></div></td>
          </tr>)}</tbody></table></div>
          : <p className="admin-empty">Nenhum produto listado. Adicione um item para testar a tela.</p>}
      </section>

      <section className="admin-product-form">
        <div className="admin-section-heading"><h2>{editingId ? 'Editar produto' : 'Novo produto'}</h2><PackagePlus size={18} /></div>
        <form onSubmit={handleSave}>
          <label>Nome<input maxLength="120" required value={form.name} onChange={event => setForm({ ...form, name: event.target.value })} /></label>
          <div className="admin-form-grid">
            <label>Categoria<input maxLength="60" required value={form.category} onChange={event => setForm({ ...form, category: event.target.value })} /></label>
            <label>Tipo<select value={form.type} onChange={event => setForm({ ...form, type: event.target.value })}><option value="roupa">Roupa</option><option value="acessorio">Acessório</option><option value="kit">Kit</option></select></label>
          </div>
          <div className="admin-form-grid">
            <label>Público<select value={form.audience} onChange={event => setForm({ ...form, audience: event.target.value })}><option value="feminino">Feminino</option><option value="masculino">Masculino</option><option value="unissex">Unissex</option></select></label>
            <label>Preço (R$)<input type="number" min="0" step="0.01" required value={form.price} onChange={event => setForm({ ...form, price: event.target.value })} /></label>
          </div>
          <div className="admin-form-grid">
            <label>Estoque<input type="number" min="0" step="1" required value={form.stock} onChange={event => setForm({ ...form, stock: event.target.value })} /></label>
            <label>Tamanhos separados por vírgula<input value={form.sizes} onChange={event => setForm({ ...form, sizes: event.target.value })} placeholder="P, M, G" /></label>
          </div>
          <label>Imagem (URL HTTPS ou /images/)<input type="text" value={form.image} onChange={event => setForm({ ...form, image: event.target.value })} placeholder="https://… ou /images/produto.jpg" /></label>
          <label>Descrição<textarea rows="4" maxLength="2000" value={form.description} onChange={event => setForm({ ...form, description: event.target.value })} /></label>
          <div className="admin-checkboxes"><label><input type="checkbox" checked={form.active} onChange={event => setForm({ ...form, active: event.target.checked })} /> Visível na loja</label>{!previewMode && <label><input type="checkbox" checked={form.demo} onChange={event => setForm({ ...form, demo: event.target.checked })} /> Dado demonstrativo</label>}</div>
          <div className="admin-form-actions"><button className="button button-dark" type="submit" disabled={saving}>{saving ? 'Salvando…' : editingId ? 'Salvar alterações' : 'Adicionar à prévia'}</button>{editingId && <button className="button button-outline" type="button" onClick={startNew}>Cancelar</button>}</div>
          <small>{previewMode ? 'O formulário permite revisar o fluxo visual. As alterações existem só até recarregar esta página.' : 'O cadastro salva no catálogo conectado. Upload de imagens e gestão de pedidos são etapas próprias.'}</small>
        </form>
      </section>
    </div>
  </main>
}
