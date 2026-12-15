import { Footprints, ThermometerSun } from 'lucide-react'
import { mediaDaSemana, melhorHora } from '../utils/leituras'

function textoDaHora(melhor, agora) {
  if (!melhor) return 'Sem um bom horário nas próximas 12 horas.'

  const dia = melhor.data.slice(0, 10) === agora.slice(0, 10) ? 'hoje' : 'amanhã'
  const quando = `${dia} às ${Number(melhor.data.slice(11, 13))}h`
  const detalhe = `${melhor.chuva}% de chance de chuva e sensação de ${Math.round(melhor.sensacao)}°`

  if (melhor.chuva >= 60) {
    return `Leve guarda-chuva. O horário menos ruim é ${quando}: ${detalhe}.`
  }
  return `Saia ${quando}: ${detalhe}.`
}

function textoDaMedia(maxima, media) {
  const diferenca = Math.round(maxima - media)
  if (diferenca === 0) return 'Máxima de hoje dentro do normal para esta semana.'

  const lado = diferenca > 0 ? 'acima' : 'abaixo'
  const graus = Math.abs(diferenca) === 1 ? 'grau' : 'graus'
  return `Máxima de hoje ${Math.abs(diferenca)} ${graus} ${lado} da média desta semana nos últimos 4 anos.`
}

function Dicas({ agora, horas, dias, historico }) {
  const media = historico && mediaDaSemana(historico.time, historico.temperature_2m_max, dias.time[0])

  return (
    <section aria-label="Dicas de hoje">
      <ul className="dicas">
        <li>
          <Footprints aria-hidden="true" />
          {textoDaHora(melhorHora(horas), agora)}
        </li>
        {media && (
          <li>
            <ThermometerSun aria-hidden="true" />
            {textoDaMedia(dias.temperature_2m_max[0], media)}
          </li>
        )}
      </ul>
    </section>
  )
}

export default Dicas
