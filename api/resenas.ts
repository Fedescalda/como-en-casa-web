// Función de Vercel: GET /api/resenas
// Pide a Google Places (API nueva) el puntaje y las reseñas de la rotisería.
// La clave vive solo en Vercel (variable GOOGLE_PLACES_KEY), nunca llega al navegador.
// Google no permite guardar reseñas en caché: cada respuesta sale fresca (no-store).
import negocio from '../src/data/negocio.json' with { type: 'json' }
import type { Resenias } from '../src/lib/logic.ts'

type ReseniaGoogle = {
  rating?: number
  text?: { text?: string }
  relativePublishTimeDescription?: string
  googleMapsUri?: string
  authorAttribution?: { displayName?: string; uri?: string; photoUri?: string }
}
type LugarGoogle = { rating?: number; userRatingCount?: number; googleMapsUri?: string; reviews?: ReseniaGoogle[] }

const API = 'https://places.googleapis.com/v1/places'
const sinCache = { 'Cache-Control': 'no-store' }

/** Pasa la respuesta de Google al formato que usa la web, en el orden que la manda Google (relevancia). */
export function aResenias(lugar: LugarGoogle): Resenias {
  return {
    puntaje: lugar.rating ?? 0,
    total: lugar.userRatingCount ?? 0,
    url: lugar.googleMapsUri ?? negocio.google.verResenas,
    resenias: (lugar.reviews ?? []).map((r) => ({
      autor: r.authorAttribution?.displayName ?? 'Usuario de Google',
      autorUrl: r.authorAttribution?.uri,
      foto: r.authorAttribution?.photoUri,
      estrellas: Math.round(r.rating ?? 0),
      texto: r.text?.text?.trim() ?? '',
      cuando: r.relativePublishTimeDescription,
      url: r.googleMapsUri,
    })),
  }
}

// El ID del lugar sí se puede guardar: se busca una vez por instancia (búsqueda "solo ID", sin costo).
let placeId: string | undefined

async function pedir<T>(url: string, clave: string, campos: string, init: RequestInit = {}): Promise<T> {
  const r = await fetch(url, {
    ...init,
    headers: { 'Content-Type': 'application/json', 'X-Goog-Api-Key': clave, 'X-Goog-FieldMask': campos },
    signal: AbortSignal.timeout(5000),
  })
  if (!r.ok) throw new Error(`Google respondió ${r.status}`)
  return (await r.json()) as T
}

export async function GET() {
  const clave = process.env.GOOGLE_PLACES_KEY
  if (!clave) return Response.json({ error: 'Falta GOOGLE_PLACES_KEY' }, { status: 503, headers: sinCache })
  try {
    placeId ??= (
      await pedir<{ places?: { id?: string }[] }>(`${API}:searchText`, clave, 'places.id', {
        method: 'POST',
        body: JSON.stringify({ textQuery: `${negocio.nombre}, ${negocio.direccion}, ${negocio.ciudad}, ${negocio.provincia}`, maxResultCount: 1 }),
      })
    ).places?.[0]?.id
    if (!placeId) return Response.json({ error: 'No se encontró el lugar' }, { status: 502, headers: sinCache })
    const lugar = await pedir<LugarGoogle>(`${API}/${placeId}?languageCode=es`, clave, 'rating,userRatingCount,googleMapsUri,reviews')
    return Response.json(aResenias(lugar), { headers: sinCache })
  } catch (e) {
    const vencio = e instanceof DOMException && e.name === 'TimeoutError'
    return Response.json({ error: String(e) }, { status: vencio ? 504 : 502, headers: sinCache })
  }
}
