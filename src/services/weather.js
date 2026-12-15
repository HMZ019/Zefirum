const URL_BASE = 'https://api.open-meteo.com/v1/forecast'

const MANAUS = { latitude: -3.119, longitude: -60.0217 }

export async function buscarClima({ latitude, longitude } = MANAUS) {
  const parametros = new URLSearchParams({
    latitude,
    longitude,
    current: 'wind_direction_10m,temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,precipitation_probability,weather_code',
    hourly: 'temperature_2m,precipitation_probability,apparent_temperature,uv_index',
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

// Máximas dos 4 anos anteriores, do mesmo tipo de modelo usado na previsão
export async function buscarHistorico({ latitude, longitude } = MANAUS) {
  const ano = new Date().getFullYear()
  const parametros = new URLSearchParams({
    latitude,
    longitude,
    daily: 'temperature_2m_max',
    timezone: 'auto',
    start_date: `${ano - 4}-01-01`,
    end_date: `${ano - 1}-12-31`,
  })

  const resposta = await fetch(`https://historical-forecast-api.open-meteo.com/v1/forecast?${parametros}`)
  if (!resposta.ok) {
    throw new Error(`Erro na API: ${resposta.status}`)
  }
  return resposta.json()
}
