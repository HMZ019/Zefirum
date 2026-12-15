// Decide o que desenhar no card: em que parte do dia estamos e como está o céu

function minutos(data) {
  const [hora, minuto] = data.slice(11, 16).split(':').map(Number)
  return hora * 60 + minuto
}

export function periodoDoDia(agora, nascer, por) {
  const atual = minutos(agora)
  const sol = minutos(nascer)
  const poente = minutos(por)

  if (atual >= sol - 30 && atual < sol + 60) return 'amanhecer'
  if (atual >= sol + 60 && atual < poente - 60) return 'dia'
  if (atual >= poente - 60 && atual < poente + 30) return 'entardecer'
  return 'noite'
}

// Mesmas faixas de códigos WMO de descreverClima.js
export function tipoDeCeu(codigo) {
  if (codigo === 0) return 'limpo'
  if (codigo <= 2) return 'parcial'
  if (codigo === 3) return 'nublado'
  if (codigo <= 48) return 'neblina'
  if (codigo <= 57) return 'garoa'
  if (codigo >= 95) return 'temporal'
  if (codigo <= 67 || (codigo >= 80 && codigo <= 82)) return 'chuva'
  return 'nublado' // códigos de neve, que não acontecem em Manaus
}
