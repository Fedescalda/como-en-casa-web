import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'
import { aResenias, GET } from './resenas.ts'

const lugar = {
  rating: 4.8,
  userRatingCount: 57,
  googleMapsUri: 'https://maps.google.com/?cid=1',
  reviews: [
    { rating: 5, text: { text: ' Riquísimo todo ' }, relativePublishTimeDescription: 'hace 2 semanas', googleMapsUri: 'https://g/r1', authorAttribution: { displayName: 'Ana', uri: 'https://g/ana', photoUri: 'https://g/ana.jpg' } },
    { rating: 4 },
  ],
}

afterEach(() => { delete process.env.GOOGLE_PLACES_KEY })

test('arma puntaje y reseñas en el orden de Google', () => {
  const r = aResenias(lugar)
  assert.equal(r.puntaje, 4.8)
  assert.equal(r.total, 57)
  assert.deepEqual(r.resenias[0], { autor: 'Ana', autorUrl: 'https://g/ana', foto: 'https://g/ana.jpg', estrellas: 5, texto: 'Riquísimo todo', cuando: 'hace 2 semanas', url: 'https://g/r1' })
  assert.equal(r.resenias[1].texto, '')
})

test('sin clave responde 503', async () => {
  assert.equal((await GET()).status, 503)
})

test('busca el lugar una vez, pide detalles y no cachea', async (t) => {
  process.env.GOOGLE_PLACES_KEY = 'x'
  const fetch = t.mock.method(globalThis, 'fetch', async (url: string) =>
    Response.json(url.endsWith(':searchText') ? { places: [{ id: 'ID1' }] } : lugar))
  for (let i = 0; i < 2; i++) {
    const r = await GET()
    assert.equal(r.status, 200)
    assert.equal(r.headers.get('Cache-Control'), 'no-store')
  }
  const urls = fetch.mock.calls.map((c) => String(c.arguments[0]))
  assert.equal(urls.filter((u) => u.endsWith(':searchText')).length, 1)
  assert.equal(urls.filter((u) => u.includes('/places/ID1')).length, 2)
})

test('si Google falla responde 502', async (t) => {
  process.env.GOOGLE_PLACES_KEY = 'x'
  t.mock.method(globalThis, 'fetch', async () => new Response('x', { status: 500 }))
  assert.equal((await GET()).status, 502)
})
