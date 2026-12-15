import assert from 'node:assert/strict'
import { test } from 'node:test'
import { periodoDoDia, tipoDeCeu } from './cena.js'

const nascer = '2026-12-14T05:45'
const por = '2026-12-14T18:03'
const as = (hora) => periodoDoDia(`2026-12-14T${hora}`, nascer, por)

test('período do dia conforme o nascer e o pôr do sol', () => {
  assert.equal(as('03:00'), 'noite')
  assert.equal(as('06:00'), 'amanhecer')
  assert.equal(as('13:00'), 'dia')
  assert.equal(as('17:30'), 'entardecer')
  assert.equal(as('20:00'), 'noite')
})

test('tipo de céu conforme o código do tempo', () => {
  const esperado = { 0: 'limpo', 2: 'parcial', 3: 'nublado', 45: 'neblina', 53: 'garoa', 63: 'chuva', 81: 'chuva', 95: 'temporal', 75: 'nublado' }
  for (const [codigo, ceu] of Object.entries(esperado)) {
    assert.equal(tipoDeCeu(Number(codigo)), ceu, `código ${codigo}`)
  }
})
