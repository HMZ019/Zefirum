import { lerAlertas } from '../utils/alertas'

// O INMET libera a leitura direto do navegador, então não precisa de função na Vercel
export async function buscarAlertas() {
  const resposta = await fetch('https://apiprevmet3.inmet.gov.br/avisos/rss', {
    signal: AbortSignal.timeout(15000),
  })
  if (!resposta.ok) {
    throw new Error(`Erro na API do INMET: ${resposta.status}`)
  }
  return lerAlertas(await resposta.text())
}
