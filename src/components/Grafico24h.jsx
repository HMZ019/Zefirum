import {
  Bar,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

function Grafico24h({ horas }) {
  // A API devolve listas separadas; o gráfico precisa de um objeto por hora
  const dados = horas.time.map((hora, i) => ({
    hora: hora.slice(11, 16),
    temperatura: horas.temperature_2m[i],
    chuva: horas.precipitation_probability[i],
  }))

  return (
    <section>
      <h2>Próximas 24 horas</h2>
      <ResponsiveContainer width="100%" height={300}>
        <ComposedChart data={dados}>
          <XAxis dataKey="hora" />
          <YAxis yAxisId="temp" unit="°" width={40} allowDecimals={false} domain={[(min) => Math.floor(min - 2), (max) => Math.ceil(max + 2)]} />
          <YAxis yAxisId="chuva" orientation="right" unit="%" width={45} domain={[0, 100]} />
          <Tooltip />
          <Legend />
          <Bar yAxisId="chuva" dataKey="chuva" name="Chance de chuva (%)" fill="var(--chuva)" />
          <Line yAxisId="temp" dataKey="temperatura" name="Temperatura (°C)" stroke="var(--calor)" strokeWidth={3} dot={false} />
        </ComposedChart>
      </ResponsiveContainer>
    </section>
  )
}

export default Grafico24h
