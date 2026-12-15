import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { lerTabelas, resumir } from '../api/_porto.js'

const html = readFileSync(new URL('./fixtures/porto.html', import.meta.url), 'utf8')

test('lê as cotas em ordem de data e ignora linhas vazias', () => {
  assert.deepEqual(lerTabelas(html), [
    { data: '2026-11-30', cota: 15.89, variacao: 0 },
    { data: '2026-12-01', cota: 15.89, variacao: 0 },
    { data: '2026-12-02', cota: 15.88, variacao: -1 },
  ])
})

test('resume com a medição mais recente', () => {
  const resumo = resumir(lerTabelas(html))
  assert.equal(resumo.data, '2026-12-02')
  assert.equal(resumo.cota, 15.88)
  assert.equal(resumo.historico.length, 3)
})

test('avisa quando a página muda e não há medições', () => {
  assert.throws(() => resumir(lerTabelas('<html>sem tabela</html>')))
})
