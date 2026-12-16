// O feed só informa regiões: "Centro Amazonense" serve para separar os candidatos,
// e o detalhe de cada aviso diz se Manaus (código IBGE 1302603) está mesmo incluída
const REGIAO = 'Centro Amazonense'
const MANAUS = '(1302603)'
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
      id: item.match(/avisos\.inmet\.gov\.br\/(\d+)/)?.[1],
    }))
    .filter((alerta) => alerta.id && alerta.fim > agora)
    .sort((a, b) => GRAUS.indexOf(b.grau) - GRAUS.indexOf(a.grau) || a.inicio - b.inicio)
}

// Quando o INMET cancela um aviso, ele continua no feed; só o detalhe mostra o cancelamento
export function valeParaManaus(detalhe) {
  if (!detalhe.includes('<alert')) {
    throw new Error('O detalhe do aviso veio em um formato inesperado')
  }
  return !detalhe.includes('<msgType>Cancel</msgType>') && detalhe.includes(MANAUS)
}
