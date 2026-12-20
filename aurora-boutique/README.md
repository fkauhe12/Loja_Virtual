# Loja de moda — frontend demonstrativo

Frontend de e-commerce em React e Vite, responsivo para celular, tablet e desktop. O nome provisório, a logo, os canais de contato e o comunicado do topo ficam centralizados em `src/config/store.js`.

## Requisitos

- Node.js 20.19+ ou 22.12+
- npm

## Executar

```bash
npm install
npm run dev
```

Para validar a versão de produção:

```bash
npm run build
npm run preview
```

## Rotas

- `/` — página inicial, categorias, vitrines e conteúdo editorial
- `/colecao` — busca, filtros por categoria e ordenação por preço
- `/produto/:id` — detalhes, variação/tamanho e produtos relacionados
- `/sacola` — itens, quantidades, subtotal e consulta pelo WhatsApp
- `/sobre`, `/contato`, `/politicas` e `/faq` — páginas institucionais

## Funcionalidades locais

- Menu mobile, busca e painel lateral da sacola.
- Sacola persistida em `localStorage`; é possível adicionar, alterar quantidades e remover produtos.
- Filtros e ordenação do catálogo.
- Newsletter com validação local e mensagem que informa que o envio não está integrado.
- Links de contato e consulta de pedido pelo WhatsApp.
- Título e descrição atualizados por rota.

O site não processa pagamento, não confirma pedidos, não consulta estoque e não envia inscrições da newsletter. O catálogo e as imagens atuais são demonstrativos. Revise as políticas e os dados de contato antes de publicar.

## Preparação para integração futura

- `src/config/store.js`: nome, logo, contato e identidade pública da loja.
- `src/data/products.js`: catálogo demonstrativo separado da interface.
- `src/services/api.js`: ponto único para futuras requisições.
- `src/hooks/useCart.jsx`: estado e persistência local da sacola.
- `src/components/`, `src/layouts/` e `src/pages/`: interface separada por responsabilidade.
- `src/styles/`: tokens, base, cabeçalho, vitrine, páginas e regras responsivas.

## Configurar a loja

Edite `src/config/store.js` para ajustar `name`, `tagline`, `logoUrl`, `logoAlt`, `announcement`, `whatsappNumber`, `email`, `serviceHours`, `instagram` e `address`. `VITE_STORE_NAME` e `VITE_WHATSAPP_NUMBER` também podem ser definidos no ambiente.

Para usar uma logo, configure `logoUrl` com um caminho como `/images/logo.svg` e coloque o arquivo em `public/images/`. A imagem usa proporção preservada e `object-fit: contain`.

As fotos de demonstração usam URLs remotas do Unsplash. Substitua-as por imagens autorizadas da loja antes de publicar.
