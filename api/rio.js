import { FONTE, lerTabelas, resumir } from './_porto.js'

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8')

  try {
    const pagina = await fetch(FONTE, { signal: AbortSignal.timeout(8000) })
    if (!pagina.ok) throw new Error(`Porto respondeu ${pagina.status}`)
    const resumo = resumir(lerTabelas(await pagina.text()))

    // a Vercel guarda a resposta por 6 h, para não sobrecarregar o site do Porto
    res.setHeader('Cache-Control', 's-maxage=21600, stale-while-revalidate=86400')
    res.end(JSON.stringify(resumo))
  } catch (erro) {
    console.error(erro)
    res.statusCode = 502
    res.setHeader('Cache-Control', 'no-store')
    res.end(JSON.stringify({ erro: 'Nível do rio indisponível' }))
  }
}
