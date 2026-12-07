import carta from './data/carta.json'
import creditosFotos from './data/creditos-fotos.json'
import menuDelDia from './data/menu-del-dia.json'
import negocio from './data/negocio.json'
import promos from './data/promos.json'
import type { Horarios, Unidad } from './lib/logic'

export type Plato = {
  id: string
  nombre: string
  descripcion?: string
  precio: number | null
  unidad: Unidad
  foto?: string
}

export const NEGOCIO = negocio as typeof negocio & { horarios: Horarios; viandas: { facturacion: boolean | null } }
export const CARTA = carta as { id: string; nombre: string; platos: Plato[] }[]
export const MENU_DEL_DIA: Plato & { fecha: string } = { id: 'menu-del-dia', ...menuDelDia, unidad: menuDelDia.unidad as Plato['unidad'] }
export const PROMOS = promos
/** Autoría y licencia de las fotos libres (Wikimedia Commons) que se usan en la carta. */
export const CREDITOS_FOTOS = creditosFotos as { plato: string; autor: string; licencia: string; url: string }[]
