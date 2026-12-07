// Carregado no servidor de teste: desvia as chamadas ao TabNews para um servidor local
const original = globalThis.fetch

globalThis.fetch = (url, opcoes) =>
  original(
    String(url).startsWith('https://www.tabnews.com.br/')
      ? process.env.TABNEWS_FALSO
      : url,
    opcoes,
  )
