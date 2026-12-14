import { useEffect, useState } from 'react'
import ClimaAtual from './components/ClimaAtual'
import Grafico24h from './components/Grafico24h'
import Previsao7Dias from './components/Previsao7Dias'
import { buscarClima } from './services/weather'

function App() {
  const [clima, setClima] = useState(null)
  const [erro, setErro] = useState(false)
  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    buscarClima()
      .then(setClima)
      .catch(() => setErro(true))
  }, [tentativa])

  function tentarNovamente() {
    setErro(false)
    setTentativa(tentativa + 1)
  }

  return (
    <main>
      <h1>Clima em Manaus</h1>

      {erro && (
        <div role="alert">
          <p>Não foi possível carregar o clima.</p>
          <button onClick={tentarNovamente}>Tentar novamente</button>
        </div>
      )}
      {!erro && !clima && <p>Carregando...</p>}
      {clima && (
        <>
          <ClimaAtual atual={clima.current} />
          <Grafico24h horas={clima.hourly} />
          <Previsao7Dias dias={clima.daily} />
        </>
      )}
    </main>
  )
}

export default App
