// Transformam números em frases curtas para quem está lendo o painel
export function lerChuva(chance) {
  if (chance >= 60) return 'Leve o guarda-chuva'
  if (chance >= 30) return 'Pode chover'
  return 'Pouca chance agora'
}

export function lerUmidade(umidade) {
  if (umidade >= 70) return 'Ar muito úmido'
  if (umidade >= 50) return 'Ar úmido'
  if (umidade >= 30) return 'Ar agradável'
  return 'Ar seco, beba água'
}

export function lerUV(indice) {
  if (indice < 3) return 'Baixo'
  if (indice < 6) return 'Moderado, use protetor'
  if (indice < 8) return 'Alto, use protetor'
  if (indice < 11) return 'Muito alto, evite o sol'
  return 'Extremo, evite o sol'
}

export function lerAr(aqi) {
  if (aqi <= 50) return 'Boa'
  if (aqi <= 100) return 'Moderada'
  if (aqi <= 150) return 'Ruim para quem é sensível'
  if (aqi <= 200) return 'Ruim'
  return 'Muito ruim'
}

export function direcaoDoVento(graus) {
  const nomes = ['norte', 'nordeste', 'leste', 'sudeste', 'sul', 'sudoeste', 'oeste', 'noroeste']
  return nomes[Math.round(graus / 45) % 8]
}

// Quanto do dia já passou entre o nascer (0) e o pôr do sol (100)
export function progressoDoDia(agora, nascer, por) {
  const inicio = new Date(nascer)
  const parte = (new Date(agora) - inicio) / (new Date(por) - inicio)
  return Math.min(100, Math.max(0, parte * 100))
}

// Entre as próximas 12 horas, escolhe a mais agradável para sair (das 6h às 21h)
export function melhorHora(horas) {
  const opcoes = horas.time
    .slice(0, 12)
    .map((data, i) => ({
      data,
      chuva: horas.precipitation_probability[i],
      sensacao: horas.apparent_temperature[i],
      uv: horas.uv_index[i],
    }))
    .filter(({ data }) => {
      const hora = Number(data.slice(11, 13))
      return hora >= 6 && hora <= 21
    })

  // quanto menor a nota, melhor: chuva, sol forte e calor contam contra
  const nota = ({ chuva, sensacao, uv }) => chuva + uv * 8 + Math.max(0, sensacao - 30) * 5

  return opcoes.sort((a, b) => nota(a) - nota(b))[0] ?? null
}

// Média da máxima nos mesmos dias do ano (3 antes e 3 depois) em anos anteriores
export function mediaDaSemana(datas, maximas, hoje) {
  // usa um ano bissexto fixo para comparar só dia e mês
  const noAno = (data) => Date.UTC(2000, data.slice(5, 7) - 1, data.slice(8, 10)) / 86400000
  const alvo = noAno(hoje)

  const vizinhas = maximas.filter((maxima, i) => {
    const distancia = Math.abs(noAno(datas[i]) - alvo)
    return maxima !== null && Math.min(distancia, 366 - distancia) <= 3
  })

  if (vizinhas.length === 0) return null
  return vizinhas.reduce((soma, v) => soma + v, 0) / vizinhas.length
}
