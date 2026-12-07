import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'
import { aResenias, GET } from './resenas.ts'

const lugar = {
  rating: 4.8,
  userRatingCount: 57,
  googleMapsUri: 'https://maps.google.com/?cid=1',
  reviews: [
    { rating: 5, text: { text: ' Riquísimo todo ' }, relativePublishTimeDescription: 'hace 2 semanas', authorAttribution: { displayName: 'Ana', uri: 'https://g/ana', photoUri: 'https://g/ana.jpg' } },
    { rating: 4, text: { text: '   ' }, authorAttribution: { displayName: 'Sin texto' } },
    { rating: 3 },
  ],
}

afterEach(() => { delete process.env.GOOGLE_PLACES_KEY })

test('arma el puntaje y descarta reseñas sin texto', () => {
  const r = aResenias(lugar)
  assert.equal(r.puntaje, 4.8)
  assert.equal(r.total, 57)
  assert.deepEqual(r.resenias, [{ autor: 'Ana', autorUrl: 'https://g/ana', foto: 'https://g/ana.jpg', estrellas: 5, texto: 'Riquísimo todo', cuando: 'hace 2 semanas' }])
})

test('sin clave responde 503 y no llama a Google', async () => {
  const r = await GET()
  assert.equal(r.status, 503)
})

test('con clave consulta Google y cachea una hora', async (t) => {
  process.env.GOOGLE_PLACES_KEY = 'x'
  const fetch = t.mock.method(globalThis, 'fetch', async () => Response.json({ places: [lugar] }))
  const r = await GET()
  assert.equal(r.status, 200)
  assert.equal((await r.json()).resenias.length, 1)
  assert.match(r.headers.get('Cache-Control')!, /s-maxage=3600/)
  assert.equal(fetch.mock.calls[0].arguments[1].headers['X-Goog-Api-Key'], 'x')
})
