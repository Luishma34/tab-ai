# tab-ai

Página única "Em construção", ainda sem o conteúdo definitivo, feita em Next.js (App Router) e TypeScript.

- Repositório (privado): https://github.com/Luishma34/tab-ai
- Branch principal: `main`

## Stack

- Next.js (versão fixada no `package.json`; não atualizar sem pedido)
- React
- TypeScript em modo `strict`
- CSS puro, npm como gerenciador de pacotes

## Comandos

- `npm install`: instala as dependências
- `npm run dev`: servidor de desenvolvimento em http://localhost:3000
- `npm run build`: build de produção, incluindo a checagem de tipos
- `npm start`: serve o build de produção
- `npm test`: faz o build, sobe o servidor de produção em uma porta livre, testa com o Vitest (`test/`) a home, as falhas do TabNews (simulado localmente) e o 404 e desliga o servidor
- `npm run lint`: ESLint (configuração em `eslint.config.mjs`)
- `npm run format`: formata os arquivos com Prettier
- `npm run format:check`: confere a formatação sem alterar arquivos

O hook de pre-commit (`.husky/pre-commit`) roda o `lint-staged`, que aplica ESLint e Prettier apenas nos arquivos em stage. A configuração fica na chave `lint-staged` do `package.json`.

Em cada pull request, o GitHub Actions (`.github/workflows/ci.yml`) roda `lint`, `format:check` e `test` (que inclui o build).

## Estrutura

- `app/layout.tsx`: layout raiz e metadados (título da página)
- `app/page.tsx`: página inicial; busca no servidor, a cada acesso, o total de publicações na API do TabNews
- `app/confetti.tsx`: Client Component com a animação de confete (`react-confetti`)
- `app/globals.css`: estilos globais e centralização

## Convenções

- Manter o projeto o mais simples possível, com o mínimo de código necessário
- Seguir as convenções atuais do Next.js (App Router, Server Components por padrão)
- Textos da interface em português (`pt-BR`)
