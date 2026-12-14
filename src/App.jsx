import { useEffect } from 'react'
import { buscarClima } from './services/weather'

function App() {
  useEffect(() => {
    buscarClima().then(console.log).catch(console.error)
  }, [])

  return (
    <main>
      <h1>Clima em Manaus</h1>
      <p>Abra o console para ver os dados.</p>
    </main>
  )
}

export default App
