import { useEffect, useState } from 'react'
import BotaoTema from './components/BotaoTema'
import ClimaAtual from './components/ClimaAtual'
import Grafico24h from './components/Grafico24h'
import Indicadores from './components/Indicadores'
import NivelDoRio from './components/NivelDoRio'
import Previsao7Dias from './components/Previsao7Dias'
import { buscarNivelDoRio } from './services/rio'
import { buscarClima, buscarQualidadeDoAr } from './services/weather'

function App() {
  const [clima, setClima] = useState(null)
  const [ar, setAr] = useState(null)
  const [rio, setRio] = useState(null)
  const [erroRio, setErroRio] = useState(false)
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
    buscarNivelDoRio()
      .then(setRio)
      .catch(() => setErroRio(true))
  }, [tentativa])

  function tentarNovamente() {
    setErro(false)
    setErroRio(false)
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
          <ClimaAtual atual={clima.current} dias={clima.daily} ar={ar} nivel={rio?.cota} />
          <Indicadores atual={clima.current} dias={clima.daily} ar={ar} />
          <Grafico24h horas={clima.hourly} />
          <Previsao7Dias dias={clima.daily} />
          <NivelDoRio rio={rio} erro={erroRio} />
        </>
      )}

      <footer>
        Dados da <a href="https://open-meteo.com/">Open-Meteo</a>
      </footer>
    </main>
  )
}

export default App
