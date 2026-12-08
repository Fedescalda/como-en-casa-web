import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ahoraAR, diasTexto, menuDePlanilla, estaAbierto, precioTexto, promosActivas, type Horarios } from './logic.ts'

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


test('precio según la unidad', () => {
  assert.equal(precioTexto({ precio: 7000, unidad: 'porcion' }).replace(/\s/g, ' '), '$ 7.000 la porción')
  assert.equal(precioTexto({ precio: 18000, unidad: 'docena' }).replace(/\s/g, ' '), '$ 18.000 la docena')
})

test('días del descuento en palabras', () => {
  assert.equal(diasTexto(['miercoles', 'jueves', 'viernes', 'sabado']), 'de miércoles a sábado')
  assert.equal(diasTexto(['lunes', 'jueves']), 'los lunes y jueves')
})

test('menú del día desde la planilla publicada', () => {
  const csv = 'Fecha,Plato,Descripción,Precio,Unidad,Foto\r\n07/12/2026,Ñoquis,,7000,porción,\r\n8/12/2026,Patamuslo con guarnición,"Con puré, bien dorado","$9.000,00",Unidad,patamuslos'
  assert.deepEqual(menuDePlanilla(csv, '2026-12-08'), {
    nombre: 'Patamuslo con guarnición', descripcion: 'Con puré, bien dorado', precio: 9000, unidad: 'unidad', foto: '/fotos/patamuslos',
  })
  assert.equal(menuDePlanilla(csv, '2026-12-07')?.unidad, 'porcion')
  assert.equal(menuDePlanilla(csv, '2026-12-09'), null)
})
