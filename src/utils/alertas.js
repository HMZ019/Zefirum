// O INMET avisa por região; Manaus fica na área "Centro Amazonense"
const REGIAO = 'Centro Amazonense'
const GRAUS = ['Perigo Potencial', 'Perigo', 'Grande Perigo']

const campo = (item, nome) => item.match(new RegExp(`>${nome}</th><td>([\\s\\S]*?)</td>`))?.[1].trim() ?? ''

// o feed usa o horário de Brasília
const data = (texto) => new Date(`${texto.slice(0, 19).replace(' ', 'T')}-03:00`)

export function lerAlertas(xml, agora = new Date()) {
  if (!xml.includes('<rss')) {
    throw new Error('O feed do INMET veio em um formato inesperado')
  }

  return xml
    .split('<item>')
    .slice(1)
    .filter((item) => campo(item, 'Área').includes(REGIAO))
    .map((item) => ({
      evento: campo(item, 'Evento'),
      grau: campo(item, 'Severidade'),
      inicio: data(campo(item, 'Início')),
      fim: data(campo(item, 'Fim')),
      descricao: campo(item, 'Descrição').replace(/^INMET publica aviso iniciando em:[^.]*\.\s*/, ''),
      link: item.match(/https:\/\/avisos\.inmet\.gov\.br\/\d+/)?.[0] ?? 'https://avisos.inmet.gov.br/',
    }))
    .filter((alerta) => alerta.fim > agora)
    .sort((a, b) => GRAUS.indexOf(b.grau) - GRAUS.indexOf(a.grau) || a.inicio - b.inicio)
}
