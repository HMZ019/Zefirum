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
