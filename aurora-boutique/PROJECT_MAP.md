# Mapa do projeto

## Aplicação

- `src/main.jsx` inicializa React, React Router, o contexto da sacola e os estilos globais.
- `src/App.jsx` declara as rotas da loja.
- `src/layouts/SiteLayout.jsx` reúne cabeçalho, conteúdo, rodapé, WhatsApp e painel lateral da sacola.

## Interface

- `src/components/`: cabeçalho, rodapé, newsletter, cards de produto, botão de contato e sacola lateral.
- `src/pages/`: início, catálogo, produto, sacola e conteúdo institucional.
- `src/hooks/useCart.jsx`: estado, persistência e ações da sacola.
- `src/hooks/usePageMeta.js`: título, descrição e posição de rolagem por rota.

## Conteúdo e integração

- `src/config/store.js`: dados e identidade configuráveis da loja.
- `src/data/products.js`: catálogo demonstrativo e categorias.
- `src/services/api.js`: camada de requisições reservada para futura API.

## Estilos

- `src/styles/tokens.css`: cores, fontes e dimensões compartilhadas.
- `src/styles/base.css`: reset, acessibilidade, botões e utilitários globais.
- `src/styles/header.css`: cabeçalho e painéis laterais.
- `src/styles/storefront.css`: vitrines, produtos, conteúdo editorial e rodapé.
- `src/styles/pages.css`: catálogo, detalhes, sacola e páginas institucionais.
- `src/styles/responsive.css`: ajustes para tablets e celulares.
- `src/styles/global.css`: ponto de entrada dos arquivos de estilo.
