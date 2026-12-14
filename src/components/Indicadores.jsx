import { Droplets, Leaf, Navigation, Sunrise, SunMedium, Umbrella, Wind } from 'lucide-react'
import {
  direcaoDoVento,
  lerAr,
  lerChuva,
  lerUmidade,
  lerUV,
  progressoDoDia,
} from '../utils/leituras'

function Indicador({ Icone, nome, valor, leitura, nivel, children }) {
  return (
    <div className="indicador">
      <dt>
        <Icone aria-hidden="true" /> {nome}
      </dt>
      <dd>
        <strong>{valor}</strong>
        {nivel !== undefined && (
          <span className="trilho" aria-hidden="true">
            <span style={{ left: 0, width: `${Math.min(nivel, 100)}%` }} />
          </span>
        )}
        {children}
        <span className="leitura">{leitura}</span>
      </dd>
    </div>
  )
}

function Indicadores({ atual, dias, ar }) {
  const hora = (data) => data.slice(11, 16)
  const nascer = dias.sunrise[0]
  const por = dias.sunset[0]
  const uv = Math.round(dias.uv_index_max[0])
  const aqi = ar && Math.round(ar.us_aqi)

  return (
    <section aria-label="Indicadores de hoje">
      <dl className="indicadores">
        <Indicador
          Icone={Umbrella}
          nome="Chance de chuva"
          valor={`${atual.precipitation_probability}%`}
          nivel={atual.precipitation_probability}
          leitura={lerChuva(atual.precipitation_probability)}
        />
        <Indicador
          Icone={Droplets}
          nome="Umidade"
          valor={`${atual.relative_humidity_2m}%`}
          nivel={atual.relative_humidity_2m}
          leitura={lerUmidade(atual.relative_humidity_2m)}
        />
        <Indicador
          Icone={Wind}
          nome="Vento"
          valor={`${Math.round(atual.wind_speed_10m)} km/h`}
          leitura={`Vem do ${direcaoDoVento(atual.wind_direction_10m)}`}
        >
          {/* a seta aponta para onde o vento vai; o ícone já nasce girado 45° */}
          <Navigation
            className="seta"
            aria-hidden="true"
            style={{ rotate: `${atual.wind_direction_10m + 135}deg` }}
          />
        </Indicador>
        <Indicador
          Icone={SunMedium}
          nome="Índice UV máximo"
          valor={uv}
          nivel={(uv / 11) * 100}
          leitura={lerUV(uv)}
        />
        <Indicador
          Icone={Leaf}
          nome="Qualidade do ar"
          valor={ar ? aqi : '--'}
          nivel={ar ? aqi / 2 : 0}
          leitura={ar ? lerAr(aqi) : 'Indisponível agora'}
        />
        <Indicador
          Icone={Sunrise}
          nome="Pôr do sol"
          valor={hora(por)}
          nivel={progressoDoDia(atual.time, nascer, por)}
          leitura={`Nasceu às ${hora(nascer)}`}
        />
      </dl>
    </section>
  )
}

export default Indicadores
