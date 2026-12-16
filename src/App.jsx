import { useEffect, useState } from 'react'
import Alertas from './components/Alertas'
import BotaoTema from './components/BotaoTema'
import ClimaAtual from './components/ClimaAtual'
import Dicas from './components/Dicas'
import Grafico24h from './components/Grafico24h'
import Indicadores from './components/Indicadores'
import NivelDoRio from './components/NivelDoRio'
import Previsao7Dias from './components/Previsao7Dias'
import { buscarAlertas } from './services/alertas'
import { buscarNivelDoRio } from './services/rio'
import { buscarClima, buscarHistorico, buscarQualidadeDoAr } from './services/weather'

function App() {
  const [clima, setClima] = useState(null)
  const [ar, setAr] = useState(null)
  const [rio, setRio] = useState(null)
  const [erroRio, setErroRio] = useState(false)
  const [historico, setHistorico] = useState(null)
  const [alertas, setAlertas] = useState(null)
  const [erroAlertas, setErroAlertas] = useState(false)
  const [erro, setErro] = useState(false)
  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    buscarClima()
      .then(setClima)
      .catch(() => setErro(true))
    // se só a qualidade do ar falhar, o resto do painel continua funcionando
    buscarQualidadeDoAr()
      .then((dados) => setAr(dados.current))
      .catch(() => setAr(null))
    buscarAlertas()
      .then(setAlertas)
      .catch(() => setErroAlertas(true))
    buscarHistorico()
      .then((dados) => setHistorico(dados.daily))
      .catch(() => setHistorico(null))
    buscarNivelDoRio()
      .then(setRio)
      .catch(() => setErroRio(true))
  }, [tentativa])

  // o app instalado fica aberto por dias, então busca tudo de novo ao voltar para a tela
  useEffect(() => {
    const atualizar = () => {
      if (document.visibilityState !== 'visible') return
      setErro(false)
      setErroRio(false)
      setErroAlertas(false)
      setTentativa((t) => t + 1)
    }
    document.addEventListener('visibilitychange', atualizar)
    return () => document.removeEventListener('visibilitychange', atualizar)
  }, [])

  function tentarNovamente() {
    setErro(false)
    setErroRio(false)
    setErroAlertas(false)
    setTentativa(tentativa + 1)
  }

  return (
    <main>
      <header>
        <div>
          <h1>Clima em Manaus</h1>
          {clima && <p>Atualizado às {clima.current.time.slice(11, 16)}</p>}
        </div>
        <BotaoTema />
      </header>

      {erro && (
        <div role="alert">
          <p>Não foi possível carregar o clima.</p>
          <button onClick={tentarNovamente}>Tentar novamente</button>
        </div>
      )}
      {!erro && !clima && <p>Carregando...</p>}
      {clima && (
        <>
          <Alertas alertas={alertas} erro={erroAlertas} />
          <ClimaAtual atual={clima.current} dias={clima.daily} ar={ar} nivel={rio?.cota} />
          <Indicadores atual={clima.current} dias={clima.daily} ar={ar} />
          <Dicas
            agora={clima.current.time}
            horas={clima.hourly}
            dias={clima.daily}
            historico={historico}
          />
          <Grafico24h horas={clima.hourly} />
          <Previsao7Dias dias={clima.daily} />
          <NivelDoRio rio={rio} erro={erroRio} />
        </>
      )}

      <footer>
        Dados da <a href="https://open-meteo.com/">Open-Meteo</a>. Avisos do <a href="https://avisos.inmet.gov.br/">INMET</a>.
      </footer>
    </main>
  )
}

export default App
