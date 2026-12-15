export async function buscarNivelDoRio() {
  const resposta = await fetch('/api/rio')
  if (!resposta.ok) {
    throw new Error(`Erro na API do rio: ${resposta.status}`)
  }
  return resposta.json()
}
