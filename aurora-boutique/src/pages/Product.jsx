import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, CreditCard, Minus, Plus, ShoppingBag, Sparkles } from 'lucide-react'
import { products } from '../data/products'
import { formatPrice } from '../config/store'
import { useCart } from '../hooks/useCart'
import { usePageMeta } from '../hooks/usePageMeta'
import ProductCard from '../components/ProductCard'

export default function Product() {
  const { id } = useParams()
  const product = products.find(item => item.id === id)
  const [quantity, setQuantity] = useState(1)
  const [variant, setVariant] = useState('')
  const { addItem, openCart } = useCart()
  usePageMeta(product?.name || 'Produto não encontrado', product ? `${product.name}: veja detalhes, preço e disponibilidade.` : 'O produto solicitado não foi encontrado.')

  if (!product) return <div className="empty-state page-shell"><h1>Produto não encontrado</h1><Link to="/colecao" className="text-link">Voltar à coleção</Link></div>

  const related = products.filter(item => item.id !== product.id && item.category === product.category).slice(0, 4)
  const installments = product.installments || 12

  return <>
    <div className="page-shell product-detail"><Link to="/colecao" className="back-link"><ArrowLeft size={16}/> Voltar à coleção</Link>
      <div className="detail-grid"><div className="detail-image"><img src={product.image} alt={product.name} fetchPriority="high"/></div>
        <div className="detail-copy"><p className="eyebrow">{product.category}</p><h1>{product.name}</h1>
          <div className="detail-price-block"><strong className="detail-price">{formatPrice(product.price)}</strong><span><CreditCard size={15}/> até {installments}x de <b>{formatPrice(product.price / installments)}</b></span><span className="pix-note"><Sparkles size={15}/> ou <b>{formatPrice(product.pixPrice)}</b> no Pix</span></div>
          <p className="detail-description">{product.description}</p>
          {product.sizes?.length > 0 && <label className="variant-field">Tamanho<select value={variant} onChange={event => setVariant(event.target.value)}><option value="">Selecione um tamanho</option>{product.sizes.map(size => <option key={size} value={size}>{size}</option>)}</select></label>}
          <div className="purchase-row"><div className="quantity-control" aria-label="Quantidade"><button onClick={() => setQuantity(value => Math.max(1, value - 1))} aria-label="Diminuir quantidade"><Minus size={16}/></button><span aria-live="polite">{quantity}</span><button onClick={() => setQuantity(value => value + 1)} aria-label="Aumentar quantidade"><Plus size={16}/></button></div><button className="button button-dark add-cart" disabled={Boolean(product.sizes?.length && !variant)} onClick={() => { addItem(product, quantity, variant); openCart() }}><ShoppingBag size={18}/> Adicionar à sacola</button></div>
          {product.sizes?.length > 0 && !variant && <p className="field-hint">Selecione o tamanho para continuar.</p>}
          <p className="detail-disclaimer">Disponibilidade e condições finais serão confirmadas pela loja no atendimento.</p>
        </div>
      </div>
    </div>
    {related.length > 0 && <section className="section related-section"><div className="section-heading"><div><p className="eyebrow">PARA COMPLETAR SEU LOOK</p><h2>Você também pode gostar</h2></div><Link to={`/colecao?categoria=${encodeURIComponent(product.category)}`} className="text-link">Ver todos <ArrowLeft size={16}/></Link></div><div className="product-grid">{related.map(item => <ProductCard key={item.id} product={item}/>)}</div></section>}
  </>
}
