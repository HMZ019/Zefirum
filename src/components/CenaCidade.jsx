import './CenaCidade.css'

// Desenho original de Manaus. As cores e o que aparece mudam pelo CSS,
// conforme os atributos data-periodo e data-ceu do card.

const PREDIOS = [
  [20, 118, 34], [58, 96, 26], [88, 128, 40], [136, 108, 28],
  [170, 132, 36], [430, 114, 30], [464, 92, 24], [492, 124, 38],
]

const ARCOS = [262, 280, 298, 316, 334]

function Predio([x, y, largura]) {
  const colunas = Math.floor((largura - 6) / 10)
  const linhas = Math.floor((168 - y) / 14)

  return (
    <g key={x}>
      <rect className="predio" x={x} y={y} width={largura} height={172 - y} />
      {Array.from({ length: colunas * linhas }, (_, i) => (
        <rect
          key={i}
          // algumas janelas ficam apagadas para parecer uma cidade de verdade
          className={(i + x) % 3 === 0 ? 'janela apagada' : 'janela'}
          x={x + 5 + (i % colunas) * 10}
          y={y + 6 + Math.floor(i / colunas) * 14}
          width={5}
          height={7}
        />
      ))}
    </g>
  )
}

function Teatro() {
  return (
    <g className="teatro">
      {/* cúpula com as cores da bandeira */}
      <rect x="284" y="92" width="48" height="16" fill="#e8d3b0" />
      <path d="M280 93 C 278 62, 298 52, 308 50 C 318 52, 338 62, 336 93 Z" fill="#2f7d4f" />
      <path d="M290 93 C 290 72, 300 58, 308 50 C 316 58, 326 72, 326 93 Z" fill="#e3b83f" />
      <path d="M300 93 C 301 76, 304 62, 308 50 C 312 62, 315 76, 316 93 Z" fill="#2f5f9e" />
      <rect x="305" y="40" width="6" height="11" fill="#e8d3b0" />
      <circle cx="308" cy="38" r="3" fill="#e3b83f" />
      {/* frontão, corpo rosado, colunas e portas em arco */}
      <path d="M268 112 L 308 96 L 348 112 Z" fill="#f1e3c8" />
      <rect x="248" y="112" width="120" height="50" fill="#c9776a" />
      <rect x="244" y="110" width="128" height="6" fill="#f1e3c8" />
      {ARCOS.map((x) => (
        <path key={x} className="janela" d={`M${x} 154 V 132 a 6 6 0 0 1 12 0 V 154 Z`} />
      ))}
      {[256, 274, 292, 310, 328, 346, 360].map((x) => (
        <rect key={x} x={x} y="116" width="3" height="40" fill="#f1e3c8" />
      ))}
      <rect x="238" y="158" width="140" height="6" fill="#f1e3c8" />
      <rect x="230" y="164" width="156" height="8" fill="#b9a88c" />
    </g>
  )
}

function Ponte() {
  return (
    <g className="ponte" transform="translate(-70 0)">
      {[540, 566, 592, 618, 684, 710, 736, 762].map((x) => (
        <line key={x} className="cabo" x1="651" y1={60 + Math.abs(x - 651) / 9} x2={x} y2="146" />
      ))}
      <path className="mastro" d="M651 44 L 636 112 L 651 176 L 666 112 Z" />
      <rect className="pista" x="500" y="146" width="370" height="6" />
      {[520, 560, 600, 704, 744, 784, 824, 864].map((x) => (
        <rect key={x} className="pista" x={x} y="150" width="5" height="24" />
      ))}
    </g>
  )
}

function CenaCidade({ nivel }) {
  // a água sobe no desenho conforme a cota: 13 m não sobe nada, 30 m sobe 12 unidades
  const subida = nivel ? Math.min(12, Math.max(0, ((nivel - 13) / 17) * 12)) : 0

  return (
    <div className="cena" aria-hidden="true">
      <div className="estrelas" />
      <div className="astro" />
      <div className="nuvem n1" />
      <div className="nuvem n2" />
      <div className="nuvem n3" />

      <svg className="paisagem" viewBox="0 0 800 210" preserveAspectRatio="xMidYMax slice">
        <path
          className="mata-longe"
          d="M0 150 q 20 -34 44 -12 q 24 -38 56 -6 q 30 -30 52 0 q 34 -36 66 0 q 40 -26 70 4 q 30 -36 68 -2 q 36 -30 64 2 q 28 -40 66 -6 q 34 -28 60 2 q 38 -38 70 -4 q 30 -26 56 6 q 34 -34 68 0 q 30 -24 60 4 V180 H0 Z"
        />
        {PREDIOS.map(Predio)}
        <Ponte />
        <Teatro />
        <path
          className="mata"
          d="M0 166 q 12 -22 28 -8 q 16 -20 32 0 q 18 -16 30 6 H 200 q 14 -24 30 -6 V 176 H 0 Z M 388 172 q 10 -26 30 -12 q 16 -22 34 -2 q 18 -14 30 8 q 14 -10 24 6 Z"
        />

        {/* Encontro das Águas: Rio Negro à esquerda, Solimões à direita */}
        <g transform={`translate(0 ${-subida})`}>
        <rect className="rio-negro" x="0" y="172" width="800" height="52" />
        <path className="rio-solimoes" d="M420 172 C 448 184, 396 194, 434 210 V 224 H 800 V 172 Z" />
        <g className="ondas">
          <path d="M-40 184 h 26 M 90 196 h 34 M 210 182 h 22 M 330 200 h 30 M 480 188 h 26 M 590 202 h 34 M 700 184 h 24" />
        </g>

        <g className="barco">
          <path d="M0 184 H 76 L 66 196 H 10 Z" fill="#f4f1e8" />
          <rect x="10" y="172" width="56" height="12" fill="#f4f1e8" />
          <rect x="6" y="168" width="64" height="4" fill="#c94f3d" />
          {[15, 27, 39, 51].map((x) => (
            <rect key={x} className="janela" x={x} y="175" width="7" height="6" />
          ))}
          <rect x="4" y="190" width="68" height="2" fill="#2f5f9e" />
        </g>
        </g>
      </svg>

      <div className="chuva-caindo" />
      <div className="nevoa" />
      <div className="clarao" />
    </div>
  )
}

export default CenaCidade
