import { Link } from 'react-router-dom'
import { ArrowRight, Gift, Heart } from 'lucide-react'
import { categories, products } from '../data/products'
import { usePageMeta } from '../hooks/usePageMeta'
import ProductCarousel from '../components/ProductCarousel'

export default function Home() {
  usePageMeta('Início', 'Moda feminina, semijoias e acessórios escolhidos com carinho.')

  return <>
    <section className="hero" aria-labelledby="hero-title">
      <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=2000&q=90" alt="Inspiração de moda feminina" fetchPriority="high"/>
      <div className="hero-shade"/>
      <div className="hero-content"><p className="eyebrow">UMA NOVA FORMA DE SE EXPRESSAR</p><h1 id="hero-title">Moda que valoriza <em>a sua essência.</em></h1><Link className="button button-light" to="/colecao">Descubra <ArrowRight size={17}/></Link></div>
    </section>

    <section className="category-strip" aria-label="Explore por categoria">
      {categories.map(category => <Link key={category.name} to={`/colecao?categoria=${encodeURIComponent(category.name)}`}><span>{category.name}</span><ArrowRight size={15}/></Link>)}
    </section>

    <div className="home-collections">
      {categories.map(category => {
        const categoryProducts = products.filter(product => product.category === category.name).slice(0, 4)
        if (!categoryProducts.length) return null
        return <section className="section collection-showcase" key={category.name}>
          <div className="section-heading"><div><p className="eyebrow">ESCOLHAS PARA VOCÊ</p><h2>{category.name}</h2></div><Link to={`/colecao?categoria=${encodeURIComponent(category.name)}`} className="text-link">Ver tudo <ArrowRight size={16}/></Link></div>
          <ProductCarousel products={categoryProducts} category={category.name}/>
          <Link to={`/colecao?categoria=${encodeURIComponent(category.name)}`} className="button button-dark collection-see-all">Ver tudo</Link>
        </section>
      })}
    </div>

    <section className="editorial">
      <div className="editorial-image"><img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1200&q=85" alt="Detalhes de um look feminino" loading="lazy" decoding="async"/></div>
      <div className="editorial-copy"><p className="eyebrow">MAIS DO QUE VESTIR</p><h2>Seu estilo.<br/><em>Sua história.</em></h2><p>Peças escolhidas para acompanhar seus momentos e deixar espaço para você combinar tudo do seu jeito.</p><Link to="/sobre" className="button button-dark">Conheça a loja <ArrowRight size={17}/></Link></div>
    </section>

    <section className="first-order"><div className="first-order-icon"><Gift/><Heart/></div><div><strong>Um carinho para sua primeira compra</strong><p>Fale com a loja e descubra as novidades e condições disponíveis.</p></div><Link to="/contato" className="text-link">Entre em contato <ArrowRight size={16}/></Link></section>
  </>
}
