import assert from 'node:assert/strict'
import { test } from 'node:test'
import { lerAlertas, valeParaManaus } from '../src/utils/alertas.js'

const item = ({ evento, grau, fim, area }) =>
  `<item><description><![CDATA[<table><tr><th>Evento</th><td>${evento}</td></tr><tr><th>Severidade</th><td>${grau}</td></tr><tr><th>Início</th><td>2026-12-15 00:00:00.0</td></tr><tr><th>Fim</th><td>${fim}</td></tr><tr><th>Descrição</th><td>INMET publica aviso iniciando em: 15/12/2026 00:00. Chuva forte.</td></tr><tr><th>Área</th><td>Aviso para as Áreas: ${area}</td></tr><tr><th>Link Gráfico</th><td><a href='https://avisos.inmet.gov.br/123'>x</a></td></tr></table>]]></description></item>`

const xml = `<rss>${[
  item({ evento: 'Tempestade', grau: 'Perigo Potencial', fim: '2026-12-15 23:59:00.0', area: 'Centro Amazonense' }),
  item({ evento: 'Vendaval', grau: 'Grande Perigo', fim: '2026-12-15 23:59:00.0', area: 'Sul Goiano, Centro Amazonense' }),
  item({ evento: 'Vencido', grau: 'Perigo', fim: '2026-12-13 23:59:00.0', area: 'Centro Amazonense' }),
  item({ evento: 'De outra região', grau: 'Perigo', fim: '2026-12-15 23:59:00.0', area: 'Sul Goiano' }),
].join('')}</rss>`

const agora = new Date('2026-12-14T21:00:00-04:00')

test('mostra só avisos da região ainda válidos, do mais grave ao mais leve', () => {
  const alertas = lerAlertas(xml, agora)
  assert.deepEqual(alertas.map((a) => a.evento), ['Vendaval', 'Tempestade'])
  assert.equal(alertas[0].descricao, 'Chuva forte.')
  assert.equal(alertas[0].id, '123')
  assert.equal(alertas[0].inicio.toISOString(), '2026-12-15T03:00:00.000Z')
})

test('avisa quando a resposta não é o feed', () => {
  assert.throws(() => lerAlertas('<html>fora do ar</html>', agora))
})

test('descarta aviso cancelado ou que não inclui Manaus', () => {
  const detalhe = (tipo, cidades) => `<alert><msgType>${tipo}</msgType><value>${cidades}</value></alert>`
  assert.equal(valeParaManaus(detalhe('Alert', 'Manaus - AM (1302603)')), true)
  assert.equal(valeParaManaus(detalhe('Cancel', 'Manaus - AM (1302603)')), false)
  assert.equal(valeParaManaus(detalhe('Alert', 'Coari - AM (1301209)')), false)
  assert.throws(() => valeParaManaus('<html>fora do ar</html>'))
})
