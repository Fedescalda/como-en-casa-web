// Función de Vercel: GET /api/resenas
// Pide a Google Places (API nueva) el puntaje y las reseñas de la rotisería.
// La clave vive solo en Vercel (variable GOOGLE_PLACES_KEY), nunca llega al navegador.
import negocio from '../src/data/negocio.json' with { type: 'json' }
import type { Resenias } from '../src/lib/logic.ts'

type ReseniaGoogle = {
  rating?: number
  text?: { text?: string }
  relativePublishTimeDescription?: string
  authorAttribution?: { displayName?: string; uri?: string; photoUri?: string }
}
type LugarGoogle = { rating?: number; userRatingCount?: number; googleMapsUri?: string; reviews?: ReseniaGoogle[] }

/** Pasa la respuesta de Google al formato que usa la web; descarta reseñas sin texto. */
export function aResenias(lugar: LugarGoogle): Resenias {
  return {
    puntaje: lugar.rating ?? 0,
    total: lugar.userRatingCount ?? 0,
    url: lugar.googleMapsUri ?? negocio.google.verResenas,
    resenias: (lugar.reviews ?? [])
      .filter((r) => r.text?.text?.trim())
      .map((r) => ({
        autor: r.authorAttribution?.displayName ?? 'Cliente de Google',
        autorUrl: r.authorAttribution?.uri,
        foto: r.authorAttribution?.photoUri,
        estrellas: Math.round(r.rating ?? 0),
        texto: r.text!.text!.trim(),
        cuando: r.relativePublishTimeDescription,
      })),
  }
}

export async function GET() {
  const clave = process.env.GOOGLE_PLACES_KEY
  if (!clave) return Response.json({ error: 'Falta GOOGLE_PLACES_KEY' }, { status: 503 })

  const r = await fetch('https://places.googleapis.com/v1/places:searchText', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': clave,
      'X-Goog-FieldMask': 'places.rating,places.userRatingCount,places.googleMapsUri,places.reviews',
    },
    body: JSON.stringify({
      textQuery: `${negocio.nombre}, ${negocio.direccion}, ${negocio.ciudad}, ${negocio.provincia}`,
      languageCode: 'es',
      maxResultCount: 1,
    }),
  })
  const lugar = r.ok ? ((await r.json()) as { places?: LugarGoogle[] }).places?.[0] : undefined
  if (!lugar) return Response.json({ error: `Google respondió ${r.status}` }, { status: 502 })

  // Una hora en la CDN de Vercel: las reseñas nuevas aparecen enseguida y Google cobra pocas consultas.
  return Response.json(aResenias(lugar), { headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' } })
}
