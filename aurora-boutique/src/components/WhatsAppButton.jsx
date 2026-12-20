import { Phone } from 'lucide-react'
import { store } from '../config/store'
export default function WhatsAppButton() {
  return <a className="whatsapp-float" href={`https://wa.me/${store.whatsappNumber}`} target="_blank" rel="noreferrer" aria-label="Fale conosco pelo WhatsApp"><Phone/><span>Fale conosco pelo WhatsApp</span></a>
}
