import assert from 'node:assert/strict'
import { test } from 'node:test'
import { mediaDaSemana, melhorHora } from '../src/utils/leituras.js'

test('melhor hora ignora a madrugada e prefere pouca chuva, sol fraco e menos calor', () => {
  const horas = {
    time: ['2026-12-14T04:00', '2026-12-14T12:00', '2026-12-14T17:00', '2026-12-14T19:00'],
    precipitation_probability: [0, 10, 10, 90],
    apparent_temperature: [28, 39, 32, 30],
    uv_index: [0, 9, 1, 0],
  }
  assert.equal(melhorHora(horas).data, '2026-12-14T17:00')
})

test('média da semana atravessa a virada do ano', () => {
  const datas = ['2024-12-30', '2025-01-03', '2025-06-10']
  assert.equal(mediaDaSemana(datas, [30, 32, 99], '2027-01-01'), 31)
})

test('média da semana sem dados devolve null', () => {
  assert.equal(mediaDaSemana(['2025-06-10'], [30], '2026-12-14'), null)
})
