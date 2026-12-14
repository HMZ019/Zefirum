import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSun,
  Snowflake,
  Sun,
} from 'lucide-react'

// Códigos WMO usados pela Open-Meteo (campo weather_code)
export function descreverClima(codigo) {
  if (codigo === 0) return { Icone: Sun, texto: 'Céu limpo' }
  if (codigo <= 2) return { Icone: CloudSun, texto: 'Parcialmente nublado' }
  if (codigo === 3) return { Icone: Cloud, texto: 'Nublado' }
  if (codigo <= 48) return { Icone: CloudFog, texto: 'Neblina' }
  if (codigo <= 57) return { Icone: CloudDrizzle, texto: 'Garoa' }
  if (codigo <= 67) return { Icone: CloudRain, texto: 'Chuva' }
  if (codigo <= 77) return { Icone: Snowflake, texto: 'Neve' }
  if (codigo <= 82) return { Icone: CloudRain, texto: 'Pancadas de chuva' }
  if (codigo <= 86) return { Icone: Snowflake, texto: 'Neve' }
  return { Icone: CloudLightning, texto: 'Tempestade' }
}
