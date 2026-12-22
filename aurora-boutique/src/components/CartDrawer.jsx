import { Link } from 'react-router-dom'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { formatPrice, store } from '../config/store'
import { useCart } from '../hooks/useCart'
import { useDialogFocus } from '../hooks/useDialogFocus'

export default function CartDrawer() {
  const { items, total, cartOpen, closeCart, removeItem, updateQuantity } = useCart()
  const message = encodeURIComponent(`Olá! Gostaria de consultar estes produtos:\n${items.map(item => `${item.quantity}x ${item.name}${item.variant ? ` (${item.variant})` : ''} - ${formatPrice(item.price * item.quantity)}`).join('\n')}\nTotal de demonstração: ${formatPrice(total)}\nPeço confirmação dos valores e da disponibilidade.`)
  const dialogRef = useDialogFocus(cartOpen, closeCart)

  if (!cartOpen) return null

  return <div className="drawer-backdrop cart-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) closeCart() }}>
    <aside className="cart-drawer" ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="cart-drawer-title">
      <div className="drawer-head cart-drawer-head"><h2 id="cart-drawer-title">Sacola <span>{items.reduce((count, item) => count + item.quantity, 0)}</span></h2><button className="icon-button" onClick={closeCart} aria-label="Fechar sacola"><X/></button></div>
      {items.length ? <>
        <div className="cart-drawer-items">{items.map(item => {
          const cartKey = item.cartKey || `${item.id}::${item.variant || ''}`
          return <article className="drawer-item" key={cartKey}>
            <Link to={`/produto/${item.id}`} onClick={closeCart} className="drawer-item-image"><img src={item.image} alt={item.name}/></Link>
            <div className="drawer-item-copy"><Link to={`/produto/${item.id}`} onClick={closeCart}>{item.name}</Link>{item.variant && <small>Variação: {item.variant}</small>}<div className="quantity-control small"><button onClick={() => updateQuantity(cartKey, item.quantity - 1)} aria-label={`Diminuir ${item.name}`}><Minus size={14}/></button><span>{item.quantity}</span><button onClick={() => updateQuantity(cartKey, item.quantity + 1)} aria-label={`Aumentar ${item.name}`}><Plus size={14}/></button></div></div>
            <div className="drawer-item-end"><strong>{formatPrice(item.price * item.quantity)}</strong><button className="remove-button" onClick={() => removeItem(cartKey)} aria-label={`Remover ${item.name}`}><Trash2 size={16}/></button></div>
          </article>
        })}</div>
        <div className="cart-drawer-footer"><div className="drawer-total"><span>Total demonstrativo</span><strong>{formatPrice(total)}</strong></div>{store.whatsappNumber ? <a className="button button-green" href={`https://wa.me/${store.whatsappNumber}?text=${message}`} target="_blank" rel="noreferrer">Consultar pelo WhatsApp</a> : <Link className="button button-green" to="/contato" onClick={closeCart}>Consultar canais de atendimento</Link>}<button className="button button-outline" onClick={closeCart}>Continuar comprando</button><Link className="drawer-full-cart-link" to="/sacola" onClick={closeCart}>Ver página completa da sacola</Link><small>Produtos e valores são de demonstração. Nenhum pagamento é processado neste site.</small></div>
      </> : <div className="drawer-empty"><ShoppingBag size={30}/><h3>Sua sacola está vazia</h3><p>Encontre algo especial para você.</p><Link to="/colecao" className="button button-dark" onClick={closeCart}>Ver coleção</Link><Link to="/sacola" className="drawer-full-cart-link" onClick={closeCart}>Abrir página da sacola</Link></div>}
    </aside>
  </div>
}
