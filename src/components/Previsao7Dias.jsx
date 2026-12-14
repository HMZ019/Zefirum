import { descreverClima } from '../utils/descreverClima'

function nomeDoDia(data) {
  // 'T12:00' evita que o fuso horário mude o dia
  return new Date(`${data}T12:00`).toLocaleDateString('pt-BR', {
    weekday: 'short',
    day: '2-digit',
  })
}

function Previsao7Dias({ dias }) {
  return (
    <section>
      <h2>Próximos 7 dias</h2>
      <ul className="dias">
        {dias.time.map((data, i) => {
          const { emoji, texto } = descreverClima(dias.weather_code[i])
          return (
            <li key={data}>
              <span>{i === 0 ? 'Hoje' : nomeDoDia(data)}</span>
              <span role="img" aria-label={texto} title={texto}>{emoji}</span>
              <span>
                {Math.round(dias.temperature_2m_max[i])}° / {Math.round(dias.temperature_2m_min[i])}°
              </span>
              <span>💧 {dias.precipitation_probability_max[i]}%</span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default Previsao7Dias
