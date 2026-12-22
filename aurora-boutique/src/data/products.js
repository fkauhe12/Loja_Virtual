// Catálogo fictício para demonstração. Trocar pelos dados reais da loja.
export const products = [
  { id: 'p1', name: 'Vestido Midi Floral', category: 'Roupas', type: 'roupa', audience: 'feminino', price: 159.90, demo: true, badge: 'Demonstração', image: 'https://images.unsplash.com/photo-1612336307429-8a898d10e223?w=900&q=85', description: 'Uma peça leve e feminina, pensada para acompanhar momentos especiais.', sizes: ['P', 'M', 'G'] },
  { id: 'p2', name: 'Blusa Linho Natural', category: 'Roupas', type: 'roupa', audience: 'feminino', price: 119.90, demo: true, image: 'https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=900&q=85', description: 'Modelagem confortável e acabamento delicado para composições versáteis.', sizes: ['P', 'M', 'G', 'GG'] },
  { id: 'p3', name: 'Colar Dourado Delicado', category: 'Semijoias', type: 'acessorio', audience: 'feminino', price: 89.90, demo: true, badge: 'Demonstração', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=900&q=85', description: 'Um detalhe atemporal para iluminar sua produção.' },
  { id: 'p4', name: 'Bolsa Tiracolo Nude', category: 'Acessórios', type: 'acessorio', audience: 'feminino', price: 179.90, demo: true, image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900&q=85', description: 'Praticidade e elegância em uma bolsa para todos os dias.' },
  { id: 'p5', name: 'Brincos Argola Clássica', category: 'Semijoias', type: 'acessorio', audience: 'feminino', price: 69.90, demo: true, image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=900&q=85', description: 'Argolas leves com visual clássico e acabamento sofisticado.' },
  { id: 'p6', name: 'Conjunto Alfaiataria', category: 'Roupas', type: 'roupa', audience: 'feminino', price: 239.90, demo: true, badge: 'Demonstração', image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=900&q=85', description: 'Conjunto elegante que combina conforto e presença.', sizes: ['P', 'M', 'G'] },
  { id: 'p7', name: 'Óculos Solar Minimal', category: 'Acessórios', type: 'acessorio', audience: 'unissex', price: 99.90, demo: true, image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=900&q=85', description: 'Design minimalista para completar seu estilo.' },
  { id: 'p8', name: 'Vestido Midi Essencial', category: 'Roupas', type: 'roupa', audience: 'feminino', price: 199.90, demo: true, image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=900&q=85', description: 'Uma silhueta elegante para ocasiões que pedem algo especial.', sizes: ['P', 'M', 'G'] }
]
export const categories = [
  { name: 'Semijoias', type: 'acessorio', audience: 'feminino', image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=900&q=85' },
  { name: 'Roupas', type: 'roupa', audience: 'todos', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&q=85' },
  { name: 'Acessórios', type: 'acessorio', audience: 'todos', image: 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=900&q=85' },
  { name: 'Kits', type: 'kit', audience: 'todos', image: '' }
]

export const audiences = [
  { value: 'todos', label: 'Todos os públicos' },
  { value: 'feminino', label: 'Feminino' },
  { value: 'masculino', label: 'Masculino' },
  { value: 'unissex', label: 'Unissex' }
]

export const catalogNotice = 'Produtos, imagens e valores atuais são demonstrativos e aguardam substituição pelo catálogo aprovado da loja.'
