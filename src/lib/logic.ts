// Lógica pura (sin React) para poder testearla con `npm test`.

export type Dia = 'domingo' | 'lunes' | 'martes' | 'miercoles' | 'jueves' | 'viernes' | 'sabado'
export const DIAS: Dia[] = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado']
export type Horarios = Record<Dia, [string, string][]>

export type Ahora = { dia: Dia; minutos: number; fecha: string }

/** Fecha y hora actuales en Argentina, sin importar la zona del celular. */
export function ahoraAR(d = new Date()): Ahora {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Argentina/Buenos_Aires',
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', weekday: 'short', hourCycle: 'h23',
    }).formatToParts(d).map((x) => [x.type, x.value]),
  )
  const dia = DIAS[['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday)]
  return { dia, minutos: +p.hour * 60 + +p.minute, fecha: `${p.year}-${p.month}-${p.day}` }
}

const aMin = (h: string) => +h.slice(0, 2) * 60 + +h.slice(3, 5)

// shortcut: no contempla turnos que pasan la medianoche; agregarlo si algún día cierran después de las 00.
export function estaAbierto(h: Horarios, a: Ahora) {
  return h[a.dia].some(([desde, hasta]) => a.minutos >= aMin(desde) && a.minutos < aMin(hasta))
}

export function promosActivas<T extends { inicio: string; fin: string }>(promos: T[], fecha: string) {
  return promos.filter((p) => p.inicio <= fecha && fecha <= p.fin)
}

export type Linea = { nombre: string; precio: number; cantidad: number; unidad: 'kg' | 'unidad' }

export function totales(lineas: Linea[], descuentoPct: number) {
  const subtotal = Math.round(lineas.reduce((s, l) => s + l.precio * l.cantidad, 0))
  const descuento = Math.round((subtotal * descuentoPct) / 100)
  return { subtotal, descuento, total: subtotal - descuento }
}

export const pesos = (n: number) =>
  new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(n)

export const cantidadTexto = (c: number, u: 'kg' | 'unidad') =>
  u === 'kg' ? `${String(c).replace('.', ',')} kg` : `${c} u.`

export const waLink = (numero: string, texto: string) =>
  `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`

/** Los platos por kilo se piden de a medio kilo; el resto, por unidad. */
export const paso = (p: { unidad: Linea['unidad'] }) => (p.unidad === 'kg' ? 0.5 : 1)

export const precioTexto = (p: { precio: number | null; unidad: Linea['unidad'] }) =>
  p.precio === null ? 'Precio a consultar' : `${pesos(p.precio)} ${p.unidad === 'kg' ? 'el kg' : 'c/u'}`

/** Lo que devuelve /api/resenas (reseñas reales de Google). */
export type Resenias = {
  puntaje: number
  total: number
  url: string
  resenias: { autor: string; autorUrl?: string; foto?: string; estrellas: number; texto: string; cuando?: string; url?: string }[]
}
