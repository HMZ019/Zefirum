import { TriangleAlert } from 'lucide-react'

const formato = new Intl.DateTimeFormat('pt-BR', {
  timeZone: 'America/Manaus',
  day: '2-digit',
  month: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
})

const CLASSES = { 'Perigo Potencial': 'potencial', Perigo: 'perigo', 'Grande Perigo': 'grande' }

function Alertas({ alertas, erro }) {
  if (erro) return <p className="sem-alerta">Avisos do INMET indisponíveis agora.</p>
  if (!alertas) return null
  if (alertas.length === 0) {
    return <p className="sem-alerta">Nenhum aviso do INMET para Manaus.</p>
  }

  return (
    <section aria-label="Avisos do INMET">
      <ul className="alertas">
        {alertas.map((alerta) => (
          <li key={alerta.id} className={CLASSES[alerta.grau]}>
            <details>
              <summary>
                <TriangleAlert aria-hidden="true" />
                <span>
                  <strong>
                    {alerta.evento}: {alerta.grau.toLowerCase()}
                  </strong>
                  <br />
                  De {formato.format(alerta.inicio)} até {formato.format(alerta.fim)}
                </span>
              </summary>
              <p>{alerta.descricao}</p>
              <p>
                Aviso do INMET que inclui Manaus, no horário local.{' '}
                <a href={`https://avisos.inmet.gov.br/${alerta.id}`}>Ver no mapa</a>
              </p>
            </details>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Alertas
