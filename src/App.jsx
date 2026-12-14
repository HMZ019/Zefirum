import { useEffect, useState } from 'react'
import ClimaAtual from './components/ClimaAtual'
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
      {clima && <ClimaAtual atual={clima.current} />}
    </main>
  )
}

export default App
