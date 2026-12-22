# G.M Multimarcas e Acessórios

Frontend de e-commerce em React e Vite para roupas e acessórios, com layout responsivo para celular, tablet e desktop.

## Executar localmente

```bash
npm install
npm run dev
```

Abra o endereço mostrado pelo Vite. O padrão costuma ser `http://localhost:5173`.

Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

## Rotas

- `/` — página inicial e vitrines de produtos.
- `/colecao` — catálogo, busca, filtros e ordenação.
- `/produto/:id` — detalhes, variação e produtos relacionados.
- `/sacola` — itens, quantidades e subtotal.
- `/sobre`, `/contato`, `/politicas` e `/faq` — páginas institucionais.
- `/admin` — tela de acesso e painel administrativo.

## Prévia do painel

Com `npm run dev`, abra `http://localhost:5173/admin` (ou a porta informada pelo Vite) e clique em **Abrir prévia do painel**. Não há usuário ou senha para essa prévia.

O painel demonstra cadastro, edição e remoção em memória usando exemplos de roupas masculinas. As mudanças não são persistidas e os dados voltam ao estado inicial quando a página é recarregada. A tela de acesso não autentica ninguém.

## O que já funciona no frontend

- Menu responsivo, busca e painel lateral da sacola.
- Sacola persistida localmente no navegador, com inclusão, alteração de quantidades e remoção.
- Filtros por público e categoria, busca e ordenação do catálogo.
- Newsletter com validação local e confirmação que informa que o envio não está integrado.
- Páginas institucionais, textos alternativos e metadados de rota.
- Prévia administrativa com formulário de produtos e estado temporário em memória.

O catálogo, preços e imagens da loja são exemplos. Pagamento, pedidos, estoque remoto e envio da newsletter não estão conectados.

## Preparação para integração

- `src/config/store.js` centraliza marca e dados de contato.
- `public/images/gm-multimarcas-logo.svg` guarda a logo vetorial configurada no cabeçalho e no rodapé.
- `src/data/products.js` guarda o catálogo demonstrativo da loja.
- `src/data/adminDemoProducts.js` guarda apenas os exemplos temporários mostrados no painel.
- `src/services/api.js` concentra as futuras requisições do frontend.
- `api/` e `server/` contêm uma base inicial de funções para futura conexão de sessão administrativa e catálogo. O login ainda não deve ser tratado como disponível enquanto o banco, variáveis e ambiente de hospedagem não forem definidos e configurados.
- `src/hooks/useCatalog.js` consulta o catálogo da API e usa os exemplos locais enquanto ela não está conectada.

Quando o banco e a hospedagem forem decididos, será necessário ligar os formulários às operações do servidor, configurar credenciais e validar a autenticação antes de usar o painel com dados reais.

## Configurar marca e contato

Edite `src/config/store.js` para ajustar nome, logo, descrição, WhatsApp, e-mail, horário e endereço. A logo deve ser colocada em `public/images/` e referenciada por um caminho como `/images/logo.svg`. Ela mantém proporção com `object-fit: contain`.

As informações de WhatsApp, e-mail e atendimento não estão definidas. Preencha as respectivas variáveis de ambiente antes de publicar os links de contato.
