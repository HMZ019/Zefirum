import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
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

  const maisQuente = dados.reduce((a, b) => (b.temperatura > a.temperatura ? b : a))
  const maisChuva = dados.reduce((a, b) => (b.chuva > a.chuva ? b : a))

  return (
    <section>
      <h2>Próximas 24 horas</h2>
      <div className="painel">
        <h3 className="titulo-calor">
          Temperatura
          <span>
            pico de {Math.round(maisQuente.temperatura)}° às {maisQuente.hora}
          </span>
        </h3>
        <ResponsiveContainer width="100%" height={170}>
          <AreaChart data={dados} syncId="24h" margin={{ top: 8, right: 8 }}>
            <CartesianGrid vertical={false} stroke="var(--linha)" />
            <XAxis dataKey="hora" hide />
            <YAxis
              unit="°"
              width={40}
              axisLine={false}
              tickLine={false}
              allowDecimals={false}
              domain={[(min) => Math.floor(min - 1), (max) => Math.ceil(max + 1)]}
            />
            <Tooltip formatter={(v) => [`${Math.round(v)}°C`, 'Temperatura']} />
            <Area
              type="monotone"
              dataKey="temperatura"
              stroke="var(--calor)"
              strokeWidth={3}
              fill="var(--calor)"
              fillOpacity={0.14}
            />
          </AreaChart>
        </ResponsiveContainer>

        <h3 className="titulo-chuva">
          Chance de chuva
          <span>
            até {maisChuva.chuva}% às {maisChuva.hora}
          </span>
        </h3>
        <ResponsiveContainer width="100%" height={130}>
          <BarChart data={dados} syncId="24h" margin={{ top: 8, right: 8 }}>
            <CartesianGrid vertical={false} stroke="var(--linha)" />
            <XAxis dataKey="hora" tickLine={false} axisLine={false} />
            <YAxis
              unit="%"
              width={40}
              axisLine={false}
              tickLine={false}
              domain={[0, 100]}
              ticks={[0, 50, 100]}
            />
            <Tooltip formatter={(v) => [`${v}%`, 'Chance de chuva']} cursor={{ fill: 'var(--linha)' }} />
            <Bar dataKey="chuva" fill="var(--chuva)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}

export default Grafico24h
