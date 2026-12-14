import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'

function temaInicial() {
  const salvo = localStorage.getItem('tema')
  if (salvo) return salvo
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function BotaoTema() {
  const [tema, setTema] = useState(temaInicial)

  useEffect(() => {
    document.documentElement.dataset.theme = tema
  }, [tema])

  const escuro = tema === 'dark'

  function alternar() {
    const novo = escuro ? 'light' : 'dark'
    localStorage.setItem('tema', novo) // só salva quando a pessoa escolhe
    setTema(novo)
  }

  return (
    <button type="button" className="botao-tema" onClick={alternar}>
      {escuro ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
      {escuro ? 'Modo claro' : 'Modo escuro'}
    </button>
  )
}

export default BotaoTema
