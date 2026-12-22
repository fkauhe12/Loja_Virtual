// Identidade pública da loja. Mantenha a marca e os contatos centralizados aqui.
export const store = {
  name: import.meta.env.VITE_STORE_NAME || 'G.M Multimarcas e Acessórios',
  tagline: 'Moda e acessórios para todos os estilos.',
  logoUrl: '/images/gm-multimarcas-logo.svg',
  logoAlt: 'G.M Multimarcas e Acessórios',
  announcement: 'Moda masculina, feminina e acessórios',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '', // DDI + DDD + número, somente dígitos
  email: import.meta.env.VITE_STORE_EMAIL || '',
  serviceHours: import.meta.env.VITE_STORE_SERVICE_HOURS || '',
  instagram: '',
  address: '',
  currency: 'BRL'
}

export const formatPrice = (value) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)
