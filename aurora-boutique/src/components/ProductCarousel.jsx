import { ArrowRight } from 'lucide-react'
import ProductCard from './ProductCard'

export default function ProductCarousel({ products, category }) {
  return <div className="product-carousel">
    <p className="carousel-hint">Arraste para ver mais <ArrowRight size={15}/></p>
    <div className="product-carousel-track" role="region" aria-roledescription="carrossel" aria-label={`Produtos de ${category}`} tabIndex={0}>
      {products.map(product => <ProductCard key={product.id} product={product}/>)}
    </div>
  </div>
}
