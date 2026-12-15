import { useEffect, useState } from 'react'
import BotaoTema from './components/BotaoTema'
import ClimaAtual from './components/ClimaAtual'
import Grafico24h from './components/Grafico24h'
import Indicadores from './components/Indicadores'
import Previsao7Dias from './components/Previsao7Dias'
import { buscarClima, buscarQualidadeDoAr } from './services/weather'

function App() {
  const [clima, setClima] = useState(null)
  const [ar, setAr] = useState(null)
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
  }, [tentativa])

  function tentarNovamente() {
    setErro(false)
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
          <ClimaAtual atual={clima.current} dias={clima.daily} ar={ar} />
          <Indicadores atual={clima.current} dias={clima.daily} ar={ar} />
          <Grafico24h horas={clima.hourly} />
          <Previsao7Dias dias={clima.daily} />
        </>
      )}

      <footer>
        Dados da <a href="https://open-meteo.com/">Open-Meteo</a>
      </footer>
    </main>
  )
}

export default App
