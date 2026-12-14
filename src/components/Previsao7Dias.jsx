import { descreverClima } from '../utils/descreverClima'

function nomeDoDia(data) {
  // 'T12:00' evita que o fuso horário mude o dia
  return new Date(`${data}T12:00`).toLocaleDateString('pt-BR', {
    weekday: 'short',
    day: '2-digit',
  })
}

function Previsao7Dias({ dias }) {
  // Todas as barras usam a mesma escala: a menor mínima e a maior máxima da semana
  const menor = Math.min(...dias.temperature_2m_min)
  const faixa = Math.max(...dias.temperature_2m_max) - menor || 1
  const posicao = (t) => ((t - menor) / faixa) * 100

  return (
    <section>
      <h2>Próximos 7 dias</h2>
      <ul className="dias">
        {dias.time.map((data, i) => {
          const { Icone, texto } = descreverClima(dias.weather_code[i])
          const min = dias.temperature_2m_min[i]
          const max = dias.temperature_2m_max[i]
          return (
            <li key={data}>
              <span>{i === 0 ? 'Hoje' : nomeDoDia(data)}</span>
              <Icone role="img" aria-label={texto} />
              <span className="chuva" aria-label="Chance de chuva">
                {dias.precipitation_probability_max[i]}%
              </span>
              <span aria-label="Mínima">{Math.round(min)}°</span>
              <span className="trilho" aria-hidden="true">
                <span style={{ left: `${posicao(min)}%`, right: `${100 - posicao(max)}%` }} />
              </span>
              <span aria-label="Máxima">{Math.round(max)}°</span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default Previsao7Dias
