// Códigos WMO usados pela Open-Meteo (campo weather_code)
export function descreverClima(codigo) {
  if (codigo === 0) return { emoji: '☀️', texto: 'Céu limpo' }
  if (codigo <= 2) return { emoji: '⛅', texto: 'Parcialmente nublado' }
  if (codigo === 3) return { emoji: '☁️', texto: 'Nublado' }
  if (codigo <= 48) return { emoji: '🌫️', texto: 'Neblina' }
  if (codigo <= 57) return { emoji: '🌦️', texto: 'Garoa' }
  if (codigo <= 67) return { emoji: '🌧️', texto: 'Chuva' }
  if (codigo <= 77) return { emoji: '❄️', texto: 'Neve' }
  if (codigo <= 82) return { emoji: '🌧️', texto: 'Pancadas de chuva' }
  if (codigo <= 86) return { emoji: '❄️', texto: 'Neve' }
  return { emoji: '⛈️', texto: 'Tempestade' }
}
