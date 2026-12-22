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
- `public/images/gm-multimarcas-logo.svg`: logomarca vetorial da G.M Multimarcas e Acessórios.
- `src/data/products.js`: catálogo demonstrativo, público, tipo de produto, categorias e nota de preços ilustrativos.
- `src/services/api.js`: camada de requisições reservada para futura API.
- `src/hooks/useCatalog.js`: consulta o catálogo remoto e usa os produtos demonstrativos quando o backend ainda não responde.
- `src/pages/Admin.jsx`: entrada `/admin`, formulário de login e gerenciamento protegido de produtos.
- `api/admin.js` e `api/catalog.js`: funções Vercel para autenticação, catálogo administrativo e listagem pública.
- `server/admin-service.js` e `server/database.js`: sessão assinada, limite de tentativas, validação de produtos e acesso Turso.

## Estilos

- `src/styles/tokens.css`: cores, fontes e dimensões compartilhadas.
- `src/styles/base.css`: reset, acessibilidade, botões e utilitários globais.
- `src/styles/header.css`: cabeçalho e painéis laterais.
- `src/styles/storefront.css`: vitrines, produtos, conteúdo editorial e rodapé.
- `src/styles/pages.css`: catálogo, detalhes, sacola e páginas institucionais.
- `src/styles/responsive.css`: ajustes para tablets e celulares.
- `src/styles/global.css`: ponto de entrada dos arquivos de estilo.

## Integração e acesso administrativo

- O painel é acessado por `/admin`; o login depende de `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`, `ADMIN_SESSION_SECRET`, `TURSO_DATABASE_URL` e `TURSO_AUTH_TOKEN` no servidor. Não existe senha padrão.
- Para testar as funções localmente, executar `npx vercel dev` depois de vincular o projeto e sincronizar as variáveis de ambiente. `npm run dev` executa somente o frontend Vite.
- O banco recomendado é Turso Cloud persistente com SQL compatível com SQLite. A conta, região, backups e retenção ainda precisam de validação. As variáveis de banco e de autenticação não usam prefixo `VITE_`.
- Uploads, pedidos, pagamentos e relatórios continuam pendentes; requerem armazenamento de imagens, checkout/gateway e regras comerciais confirmadas.
- Checkout e pagamentos precisam de gateway escolhido, documentação, backend e credenciais privadas.
- Produtos, fotos, preços de kits e condições comerciais precisam de aprovação da loja antes de substituir os dados de demonstração.
- Os canais reais de atendimento, e-mail e horários não foram fornecidos; os destinos fictícios foram removidos e devem ser configurados em variáveis de ambiente ou em `src/config/store.js`.
