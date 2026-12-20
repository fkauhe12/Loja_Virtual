import { useState } from 'react'
import { ArrowRight } from 'lucide-react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('')

  const submit = event => {
    event.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus('Informe um e-mail válido.')
      return
    }
    setStatus('E-mail validado. O envio da newsletter ainda não está integrado.')
    setEmail('')
  }

  return <div className="newsletter"><p className="eyebrow">UM CARINHO NA SUA CAIXA DE ENTRADA</p><h3>Receba as novidades</h3><p>Assine nossa newsletter e receba novidades em primeira mão.</p>
    <form onSubmit={submit} noValidate><label className="visually-hidden" htmlFor="newsletter-email">E-mail</label><input id="newsletter-email" type="email" value={email} onChange={event => { setEmail(event.target.value); setStatus('') }} placeholder="Seu e-mail" autoComplete="email" required/><button type="submit" aria-label="Validar inscrição na newsletter"><ArrowRight/></button></form>
    {status && <small className="form-feedback" role="status">{status}</small>}<small>Seus dados não são enviados nesta demonstração.</small>
  </div>
}
