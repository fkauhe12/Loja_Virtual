import { Link } from 'react-router-dom'
import { Instagram, Mail, MapPin, MessageCircle, Clock } from 'lucide-react'
import { store } from '../config/store'
import Newsletter from './Newsletter'

export default function Footer() {
  const whatsapp = store.whatsappNumber ? `https://wa.me/${store.whatsappNumber}` : ''
  return <footer className="site-footer">
    <div className="footer-main">
      <div className="footer-brand"><Link to="/" className="brand footer-logo">{store.logoUrl ? <img src={store.logoUrl} alt={store.logoAlt}/> : <span>{store.name}<small>MODA & ACESSÓRIOS</small></span>}</Link><p>{store.tagline}</p><div className="social-links">{store.instagram && <a href={store.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram/></a>}{whatsapp && <a href={whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle/></a>}</div></div>
      <div className="footer-column"><h2>Institucional</h2><Link to="/sobre">Sobre a loja</Link><Link to="/contato">Fale conosco</Link><Link to="/faq">Perguntas frequentes</Link></div>
      <div className="footer-column"><h2>Ajuda e políticas</h2><Link to="/politicas#trocas">Trocas e devoluções</Link><Link to="/politicas#privacidade">Privacidade</Link><Link to="/politicas#entrega">Entrega e frete</Link><Link to="/politicas#termos">Termos de uso</Link></div>
      <Newsletter/>
    </div>
    <div className="footer-contact">{store.serviceHours && <span><Clock size={16}/>{store.serviceHours}</span>}{whatsapp && <a href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={16}/> Atendimento pelo WhatsApp</a>}{store.email && <a href={`mailto:${store.email}`}><Mail size={16}/>{store.email}</a>}{store.address && <span><MapPin size={16}/>{store.address}</span>}</div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} {store.name}. Todos os direitos reservados.</span><span>Desenvolvido com cuidado para sua experiência.</span></div>
  </footer>
}
