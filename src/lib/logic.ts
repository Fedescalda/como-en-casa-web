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

/** CSV simple (comillas dobles incluidas), como lo publica Google Sheets. */
export function leerCSV(texto: string): string[][] {
  const filas: string[][] = [[]]
  let celda = '', comillas = false
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i]
    if (comillas) {
      if (c === '"' && texto[i + 1] === '"') { celda += '"'; i++ }
      else if (c === '"') comillas = false
      else celda += c
    } else if (c === '"') comillas = true
    else if (c === ',') { filas.at(-1)!.push(celda); celda = '' }
    else if (c === '\n') { filas.at(-1)!.push(celda.replace(/\r$/, '')); celda = ''; filas.push([]) }
    else celda += c
  }
  filas.at(-1)!.push(celda)
  return filas
}

const sinTildes = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase()

/** "8/12/2026", "08/12/2026" o "2026-12-08" → "2026-12-08". */
export function fechaISO(s: string) {
  const dmy = s.trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/)
  if (dmy) return `${dmy[3]}-${dmy[2].padStart(2, '0')}-${dmy[1].padStart(2, '0')}`
  return /^\d{4}-\d{2}-\d{2}$/.test(s.trim()) ? s.trim() : ''
}

/** De la planilla del menú (Fecha, Plato, Descripción, Precio, Unidad, Foto) toma la fila de `fecha`. */
export function menuDePlanilla(csv: string, fecha: string) {
  const [encabezado = [], ...filas] = leerCSV(csv)
  const col = Object.fromEntries(encabezado.map((h, i) => [sinTildes(h), i]))
  const dato = (f: string[], k: string) => (f[col[k]] ?? '').trim()
  const fila = filas.find((f) => fechaISO(dato(f, 'fecha')) === fecha && dato(f, 'plato'))
  if (!fila) return null
  const unidad = sinTildes(dato(fila, 'unidad'))
  const foto = sinTildes(dato(fila, 'foto'))
  const precio = Number(dato(fila, 'precio').split(',')[0].replace(/\D/g, '')) // "$ 9.000,50" → 9000
  return {
    nombre: dato(fila, 'plato'),
    descripcion: dato(fila, 'descripcion') || undefined,
    precio: precio || null,
    unidad: (unidad.startsWith('porci') ? 'porcion' : unidad === 'kg' ? 'kg' : unidad === 'docena' ? 'docena' : 'unidad') as Unidad,
    foto: /^[a-z0-9-]+$/.test(foto) ? `/fotos/${foto}` : undefined,
  }
}
