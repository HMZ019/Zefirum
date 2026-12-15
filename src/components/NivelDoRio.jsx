import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const metros = (valor) => `${valor.toFixed(2).replace('.', ',')} m`
const diaMes = (data) => `${data.slice(8, 10)}/${data.slice(5, 7)}`

function descrever(cm) {
  if (cm > 0) return `subiu ${Math.round(cm)} cm`
  if (cm < 0) return `desceu ${Math.round(-cm)} cm`
  return 'não mudou'
}

function NivelDoRio({ rio, erro }) {
  return (
    <section>
      <h2>Nível do Rio Negro</h2>
      <div className="painel painel-rio">
        {erro && <p>Nível do rio indisponível agora.</p>}
        {!erro && !rio && <p>Carregando o nível do rio...</p>}
        {rio && (
          <>
            <p className="cota">{metros(rio.cota)}</p>
            <p>
              Em {diaMes(rio.data)} o rio {descrever(rio.variacao)}. Desde{' '}
              {diaMes(rio.historico[0].data)}, {descrever((rio.cota - rio.historico[0].cota) * 100)}.
            </p>
            <ResponsiveContainer width="100%" height={140}>
              <AreaChart data={rio.historico} margin={{ top: 8, right: 8 }}>
                <XAxis dataKey="data" tickFormatter={diaMes} tickLine={false} axisLine={false} minTickGap={32} />
                <YAxis
                  tickFormatter={(v) => `${v.toLocaleString('pt-BR')}m`}
                  width={56}
                  axisLine={false}
                  tickLine={false}
                  // a escala não começa no zero para a variação aparecer
                  domain={[(min) => Math.floor(min * 2) / 2, (max) => Math.ceil(max * 2) / 2]}
                />
                <Tooltip formatter={(v) => [metros(v), 'Cota']} labelFormatter={diaMes} />
                <Area dataKey="cota" stroke="var(--chuva)" strokeWidth={3} fill="var(--chuva)" fillOpacity={0.16} />
              </AreaChart>
            </ResponsiveContainer>
            <p className="leitura">
              Fonte: <a href={rio.fonte}>Porto de Manaus</a>
            </p>
          </>
        )}
      </div>
    </section>
  )
}

export default NivelDoRio
