// Lógica pura (sin React) para poder testearla con `npm test`.

export type Dia = 'domingo' | 'lunes' | 'martes' | 'miercoles' | 'jueves' | 'viernes' | 'sabado'
export const DIAS: Dia[] = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado']
export type Horarios = Record<Dia, [string, string][]>
export const NOMBRE_DIA: Record<Dia, string> = {
  lunes: 'Lunes', martes: 'Martes', miercoles: 'Miércoles', jueves: 'Jueves', viernes: 'Viernes', sabado: 'Sábado', domingo: 'Domingo',
}

/** ["miercoles", ..., "sabado"] → "de miércoles a sábado"; si no son seguidos, "los lunes y jueves". */
export function diasTexto(dias: Dia[]) {
  const n = dias.map((d) => NOMBRE_DIA[d].toLowerCase())
  const i = DIAS.indexOf(dias[0])
  const seguidos = dias.length > 2 && dias.every((d, k) => DIAS[i + k] === d)
  return seguidos ? `de ${n[0]} a ${n.at(-1)}` : `los ${n.slice(0, -1).join(', ')}${n.length > 1 ? ' y ' : ''}${n.at(-1)}`
}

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

export type Unidad = 'kg' | 'unidad' | 'porcion' | 'docena'

const POR: Record<Unidad, string> = { kg: 'el kg', unidad: 'c/u', porcion: 'la porción', docena: 'la docena' }

export const pesos = (n: number) =>
  new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(n)

export const waLink = (numero: string, texto: string) =>
  `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`

export const precioTexto = (p: { precio: number | null; unidad: Unidad }) =>
  p.precio === null ? 'Precio a consultar' : `${pesos(p.precio)} ${POR[p.unidad]}`
