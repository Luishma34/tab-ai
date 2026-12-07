import { spawn, type ChildProcess } from 'node:child_process'
import { once } from 'node:events'
import { createServer, type RequestListener } from 'node:http'
import type { AddressInfo } from 'node:net'
import { afterAll, beforeAll, expect, test } from 'vitest'

let servidor: ChildProcess
let url: string

const sucesso: RequestListener = (_, res) =>
  res.writeHead(200, { 'x-pagination-total-rows': '1234' }).end()

// Cada teste escolhe como o TabNews falso responde
let responder = sucesso
const tabnews = createServer((req, res) => responder(req, res))

beforeAll(async () => {
  await once(tabnews.listen(0, '127.0.0.1'), 'listening')
  const { port } = tabnews.address() as AddressInfo

  // Porta 0: o sistema escolhe uma livre, sem conflitar com o `npm run dev`
  servidor = spawn(
    process.execPath,
    [
      '--import',
      './test/tabnews-falso.mjs',
      'node_modules/next/dist/bin/next',
      'start',
      '-H',
      '127.0.0.1',
      '-p',
      '0',
    ],
    {
      env: {
        ...process.env,
        NODE_ENV: 'production',
        TABNEWS_FALSO: `http://127.0.0.1:${port}`,
      },
      stdio: ['ignore', 'pipe', 'inherit'],
    },
  )

  url = await new Promise((resolve, reject) => {
    let saida = ''
    servidor.stdout!.on('data', (dados) => {
      saida += dados
      const local = saida.match(/Local:\s+(http:\S+)/)
      if (local && saida.includes('Ready')) resolve(local[1])
    })
    servidor.on('exit', () =>
      reject(new Error(`Servidor não subiu:\n${saida}`)),
    )
  })
}, 30_000)

afterAll(async () => {
  tabnews.closeAllConnections()
  tabnews.close()

  if (servidor.exitCode !== null || servidor.signalCode !== null) return
  const encerrado = once(servidor, 'exit')
  servidor.kill()
  await encerrado
})

test('a home retorna 200 e mostra o conteúdo', async () => {
  responder = sucesso
  const resposta = await fetch(url)
  const html = await resposta.text()

  expect(resposta.status).toBe(200)
  expect(html).toContain('<title>Em construção</title>')
  expect(html).toContain('<h1>Em construção</h1>')
  expect(html).toContain('<p>Em breve, o conteúdo estará disponível aqui.</p>')
  expect(html).toContain('<p>1.234 conteúdos publicados no TabNews</p>')
})

test.each<[string, RequestListener]>([
  ['responde com erro', (_, res) => res.writeHead(500).end()],
  ['não informa o total', (_, res) => res.writeHead(200).end()],
  ['derruba a conexão', (req) => req.socket.destroy()],
  ['não responde a tempo', () => {}],
])(
  'a home mostra um aviso quando o TabNews %s',
  async (_, falha) => {
    responder = falha
    const resposta = await fetch(url)

    expect(resposta.status).toBe(200)
    expect(await resposta.text()).toContain(
      '<p>Não foi possível consultar o TabNews agora.</p>',
    )
  },
  10_000,
)

test('um endereço que não existe retorna 404', async () => {
  const resposta = await fetch(new URL('/nao-existe', url))

  expect(resposta.status).toBe(404)
})
