import { descreverClima } from '../utils/descreverClima'

function ClimaAtual({ atual }) {
  const { Icone, texto } = descreverClima(atual.weather_code)

  return (
    <section aria-label="Clima agora">
      {/* Encontro das Águas: Rio Negro (temperatura) e Solimões (sensação) */}
      <div className="encontro">
        <div className="negro">
          <p className="temperatura">{Math.round(atual.temperature_2m)}°</p>
          <p className="condicao">
            <Icone aria-hidden="true" /> {texto}
          </p>
        </div>

        <svg className="margem deitada" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 22 C 18 4, 32 38, 52 22 S 84 6, 100 20 V40 H0 Z" />
        </svg>
        <svg className="margem em-pe" viewBox="0 0 40 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M22 0 C 4 18, 38 32, 22 52 S 6 84, 20 100 H40 V0 Z" />
        </svg>

        <div className="solimoes">
          <p className="sensacao">{Math.round(atual.apparent_temperature)}°</p>
          <p>é a sensação térmica</p>
        </div>
      </div>

      <dl className="detalhes">
        <div>
          <dt>Chance de chuva</dt>
          <dd>{atual.precipitation_probability}%</dd>
        </div>
        <div>
          <dt>Umidade</dt>
          <dd>{atual.relative_humidity_2m}%</dd>
        </div>
        <div>
          <dt>Vento</dt>
          <dd>{Math.round(atual.wind_speed_10m)} km/h</dd>
        </div>
      </dl>
    </section>
  )
}

export default ClimaAtual
