import { Moon, Pause, Play } from 'lucide-react'
import { useState } from 'react'
import { periodoDoDia, tipoDeCeu } from '../utils/cena'
import { descreverClima } from '../utils/descreverClima'
import CenaCidade from './CenaCidade'

// Só no `npm run dev`: ?cena=chuva&periodo=noite&fumaca=sim força um cenário
const teste = new URLSearchParams(import.meta.env.DEV ? window.location.search : '')

function ClimaAtual({ atual, dias, ar, nivel }) {
  // começa parado se o sistema pede menos movimento; o botão permite mudar
  const [animar, setAnimar] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const clima = descreverClima(atual.weather_code)
  const periodo = teste.get('periodo') ?? periodoDoDia(atual.time, dias.sunrise[0], dias.sunset[0])
  const ceu = teste.get('cena') ?? tipoDeCeu(atual.weather_code)
  const fumaca = teste.get('fumaca') ?? (ar?.us_aqi > 100 ? 'sim' : 'nao')
  // céu limpo à noite pede uma lua, não um sol
  const Icone = periodo === 'noite' && atual.weather_code === 0 ? Moon : clima.Icone

  return (
    <section aria-label="Clima agora">
      <div className="agora" data-periodo={periodo} data-ceu={ceu} data-fumaca={fumaca} data-animar={animar ? 'sim' : 'nao'}>
        <CenaCidade nivel={nivel} />
        <button type="button" className="botao-animar" onClick={() => setAnimar(!animar)}>
          {animar ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
          {animar ? 'Pausar' : 'Animar'}
        </button>
        <div className="agora-texto">
          <p className="temperatura">{Math.round(atual.temperature_2m)}°</p>
          <p className="condicao">
            <Icone aria-hidden="true" /> {clima.texto}
          </p>
          <p>Sensação térmica de {Math.round(atual.apparent_temperature)}°</p>
        </div>
      </div>
    </section>
  )
}

export default ClimaAtual
