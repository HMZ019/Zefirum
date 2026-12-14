const URL_BASE = 'https://api.open-meteo.com/v1/forecast'

const MANAUS = { latitude: -3.119, longitude: -60.0217 }

export async function buscarClima({ latitude, longitude } = MANAUS) {
  const parametros = new URLSearchParams({
    latitude,
    longitude,
    current: 'wind_direction_10m,temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,precipitation_probability,weather_code',
    hourly: 'temperature_2m,precipitation_probability',
    daily: 'uv_index_max,sunrise,sunset,weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',
    timezone: 'auto',
    forecast_days: 7,
    forecast_hours: 24,
  })

  const resposta = await fetch(`${URL_BASE}?${parametros}`)
  if (!resposta.ok) {
    throw new Error(`Erro na API: ${resposta.status}`)
  }
  return resposta.json()
}

// A qualidade do ar vem de outro endereço da Open-Meteo
export async function buscarQualidadeDoAr({ latitude, longitude } = MANAUS) {
  const parametros = new URLSearchParams({
    latitude,
    longitude,
    current: 'us_aqi,pm2_5',
    timezone: 'auto',
  })

  const resposta = await fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?${parametros}`)
  if (!resposta.ok) {
    throw new Error(`Erro na API: ${resposta.status}`)
  }
  return resposta.json()
}
