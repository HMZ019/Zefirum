import { lerAlertas, valeParaManaus } from '../utils/alertas'

const FEED = 'https://apiprevmet3.inmet.gov.br/avisos/rss'

async function ler(url) {
  const resposta = await fetch(url, { signal: AbortSignal.timeout(15000) })
  if (!resposta.ok) {
    throw new Error(`Erro na API do INMET: ${resposta.status}`)
  }
  return resposta.text()
}

// O INMET libera a leitura direto do navegador, então não precisa de função na Vercel
export async function buscarAlertas() {
  const candidatos = lerAlertas(await ler(FEED))
  const detalhes = await Promise.all(candidatos.map((alerta) => ler(`${FEED}/${alerta.id}`)))
  return candidatos.filter((_, i) => valeParaManaus(detalhes[i]))
}
