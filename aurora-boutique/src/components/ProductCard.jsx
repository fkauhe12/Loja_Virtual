import { Link, useNavigate } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'
import { formatPrice } from '../config/store'
import { useCart } from '../hooks/useCart'

export default function ProductCard({ product }) {
  const { addItem, openCart } = useCart()
  const navigate = useNavigate()
  const handleQuickAdd = () => {
    if (product.sizes?.length) {
      navigate(`/produto/${product.id}`)
      return
    }
    addItem(product)
    openCart()
  }
  return <article className="product-card">
    <div className="product-image-wrap"><Link to={`/produto/${product.id}`} tabIndex={-1} aria-hidden="true"><img src={product.image} alt="" loading="lazy" decoding="async"/></Link>{product.badge && <span className="product-badge">{product.badge}</span>}<button className="quick-add" onClick={handleQuickAdd} aria-label={product.sizes?.length ? `Escolher tamanho de ${product.name}` : `Adicionar ${product.name} à sacola`}><ShoppingBag size={17}/></button></div>
    <div className="product-info"><Link to={`/produto/${product.id}`} className="product-name">{product.name}</Link><strong>{formatPrice(product.price)}</strong>{product.demo && <small className="price-note">Valor demonstrativo</small>}</div>
  </article>
}
