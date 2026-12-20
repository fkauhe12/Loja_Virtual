// Identidade provisória. Atualize este arquivo quando receber os dados da cliente.
export const store = {
  name: import.meta.env.VITE_STORE_NAME || 'Aurora Boutique',
  tagline: 'Moda que valoriza a sua essência.',
  logoUrl: '', // Ex.: '/images/logo.svg'
  logoAlt: 'Logo da loja',
  announcement: 'Envio para todo o Brasil',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '5584999999999', // DDI + DDD + número, somente dígitos
  email: 'contato@sualoja.com.br',
  serviceHours: 'Segunda a sábado, das 8h às 17h',
  instagram: '',
  address: '',
  currency: 'BRL'
}

export const formatPrice = (value) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)
