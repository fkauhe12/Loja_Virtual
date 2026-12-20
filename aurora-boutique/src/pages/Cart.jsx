import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react'
import { useCart } from '../hooks/useCart'
import { formatPrice, store } from '../config/store'
import { usePageMeta } from '../hooks/usePageMeta'

export default function Cart() {
  const {items,total,removeItem,updateQuantity} = useCart()
  usePageMeta('Sacola', 'Revise os produtos escolhidos e consulte o pedido com a loja.')
  const message = encodeURIComponent(`Olá! Gostaria de consultar estes produtos:\n${items.map(i=>`${i.quantity}x ${i.name}${i.variant ? ` (${i.variant})` : ''} - ${formatPrice(i.price*i.quantity)}`).join('\n')}\nTotal estimado: ${formatPrice(total)}`)
  if (!items.length) return <div className="empty-state page-shell cart-empty"><ShoppingBag size={38}/><h1>Sua sacola está vazia</h1><p>Que tal descobrir algo especial para você?</p><Link to="/colecao" className="button button-dark">Explorar coleção</Link></div>
  return <div className="page-shell cart-page"><div className="page-intro"><p className="eyebrow">SEUS FAVORITOS</p><h1>Sacola de compras</h1></div><div className="cart-layout"><div className="cart-items">{items.map(item=>{const cartKey=item.cartKey||`${item.id}::${item.variant||''}`;return <article className="cart-item" key={cartKey}><img src={item.image} alt={item.name}/><div className="cart-item-info"><span className="product-category">{item.category}</span><strong>{item.name}</strong>{item.variant&&<span>Variação: {item.variant}</span>}<span>{formatPrice(item.price)}</span><div className="quantity-control small"><button onClick={()=>updateQuantity(cartKey,item.quantity-1)} aria-label={`Diminuir ${item.name}`}><Minus size={14}/></button><span>{item.quantity}</span><button onClick={()=>updateQuantity(cartKey,item.quantity+1)} aria-label={`Aumentar ${item.name}`}><Plus size={14}/></button></div></div><div className="cart-item-end"><strong>{formatPrice(item.price*item.quantity)}</strong><button className="remove-button" onClick={()=>removeItem(cartKey)} aria-label={`Remover ${item.name}`}><Trash2 size={17}/></button></div></article>})}</div><aside className="cart-summary"><h2>Resumo do pedido</h2><div><span>Subtotal</span><strong>{formatPrice(total)}</strong></div><small>Frete e formas de pagamento serão confirmados pela loja.</small><a className="button button-green checkout-button" href={`https://wa.me/${store.whatsappNumber}?text=${message}`} target="_blank" rel="noreferrer">Consultar pedido pelo WhatsApp</a><p>Esta etapa é uma consulta, não um checkout ou pagamento online.</p></aside></div></div>
}
