import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ahoraAR, estaAbierto, promosActivas, totales, type Horarios } from './logic.ts'

const h = {
  domingo: [], lunes: [['10:00', '14:00'], ['19:00', '22:00']], martes: [], miercoles: [],
  jueves: [], viernes: [], sabado: [['10:00', '14:00']],
} as Horarios

test('abierto/cerrado según turno', () => {
  assert.equal(estaAbierto(h, { dia: 'lunes', minutos: 10 * 60, fecha: '' }), true)
  assert.equal(estaAbierto(h, { dia: 'lunes', minutos: 14 * 60, fecha: '' }), false)
  assert.equal(estaAbierto(h, { dia: 'lunes', minutos: 21 * 60 + 59, fecha: '' }), true)
  assert.equal(estaAbierto(h, { dia: 'domingo', minutos: 12 * 60, fecha: '' }), false)
})

test('hora argentina aunque el servidor esté en UTC', () => {
  // 2026-12-02 02:30 UTC = martes 01/12 23:30 en Argentina
  assert.deepEqual(ahoraAR(new Date('2026-12-02T02:30:00Z')), { dia: 'martes', minutos: 23 * 60 + 30, fecha: '2026-12-01' })
})

test('promos activas incluyen inicio y fin', () => {
  const p = [{ inicio: '2026-11-25', fin: '2026-12-31' }]
  assert.equal(promosActivas(p, '2026-11-25').length, 1)
  assert.equal(promosActivas(p, '2026-12-31').length, 1)
  assert.equal(promosActivas(p, '2027-01-01').length, 0)
})

test('totales con descuento y medio kilo', () => {
  const t = totales([{ nombre: 'a', precio: 18000, cantidad: 0.5, unidad: 'kg' }, { nombre: 'b', precio: 2000, cantidad: 6, unidad: 'unidad' }], 10)
  assert.deepEqual(t, { subtotal: 21000, descuento: 2100, total: 18900 })
})
