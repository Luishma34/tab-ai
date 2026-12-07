import { Suspense } from 'react'
import Confetti from './confetti'

async function getTotalConteudos() {
  const res = await fetch(
    'https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1',
    { cache: 'no-store', signal: AbortSignal.timeout(3000) },
  )
  const total = res.headers.get('x-pagination-total-rows')

  return res.ok && total ? Number(total).toLocaleString('pt-BR') : null
}

async function Total() {
  const total = await getTotalConteudos().catch(() => null)

  return (
    <p>
      {total
        ? `${total} conteúdos publicados no TabNews`
        : 'Não foi possível consultar o TabNews agora.'}
    </p>
  )
}

export default function Page() {
  return (
    <main>
      <Confetti />
      <h1>Em construção</h1>
      <p>Em breve, o conteúdo estará disponível aqui.</p>
      <Suspense fallback={<p>Consultando o TabNews…</p>}>
        <Total />
      </Suspense>
    </main>
  )
}
