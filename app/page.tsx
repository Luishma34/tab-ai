const nomes = ['Ana', 'Bruno', 'Carla', 'Daniel', 'Eduarda']

export default function Page() {
  return (
    <main>
      <h1>Lista de Nomes</h1>
      <ul>
        {nomes.map((nome) => (
          <li key={nome}>{nome}</li>
        ))}
      </ul>
    </main>
  )
}
