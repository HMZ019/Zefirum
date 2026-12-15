// Lê a tabela de cotas do Porto de Manaus (o "_" no nome impede a Vercel de publicar este arquivo como rota)
export const FONTE = 'https://portodemanaus.com.br/nivel-do-rio-negro/'

const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro']
const ROTULO = new RegExp(`(${MESES.join('|')})\\s+(20\\d\\d)`, 'gi')
const LINHA = /<td[^>]*>\s*([^<]*?)\s*<\/td>\s*<td[^>]*>\s*([^<]*?)\s*<\/td>\s*<td[^>]*>\s*([^<]*?)\s*<\/td>/g

const numero = (texto) => Number(texto.replace(',', '.'))

export function lerTabelas(html) {
  const medicoes = []
  let fim = 0

  for (const tabela of html.matchAll(/<table[\s\S]*?<\/table>/g)) {
    // o nome do mês é o último que aparece antes de cada tabela
    const rotulo = [...html.slice(fim, tabela.index).matchAll(ROTULO)].at(-1)
    fim = tabela.index + tabela[0].length
    if (!rotulo) continue

    const mes = String(MESES.indexOf(rotulo[1].toLowerCase()) + 1).padStart(2, '0')

    for (const [, dia, cota, variacao] of tabela[0].matchAll(LINHA)) {
      const metros = numero(cota)
      // ignora linhas vazias ou valores impossíveis para o rio
      if (!Number(dia) || !(metros > 5 && metros < 35)) continue

      medicoes.push({
        data: `${rotulo[2]}-${mes}-${dia.padStart(2, '0')}`,
        cota: metros,
        variacao: numero(variacao) || 0,
      })
    }
  }

  return medicoes.sort((a, b) => a.data.localeCompare(b.data))
}

export function resumir(medicoes) {
  if (medicoes.length === 0) {
    throw new Error('Nenhuma medição encontrada na página do Porto')
  }

  const historico = medicoes.slice(-30)
  return { ...historico.at(-1), historico, fonte: FONTE }
}
