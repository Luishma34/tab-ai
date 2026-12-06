# tab-ai

Página única com uma lista de nomes centralizada, feita em Next.js (App Router) e TypeScript.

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

## Estrutura

- `app/layout.tsx`: layout raiz e metadados (título da página)
- `app/page.tsx`: página inicial
- `app/globals.css`: estilos globais e centralização

## Convenções

- Manter o projeto o mais simples possível, com o mínimo de código necessário
- Seguir as convenções atuais do Next.js (App Router, Server Components por padrão)
- Textos da interface em português (`pt-BR`)
