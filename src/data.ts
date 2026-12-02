import carta from './data/carta.json'
import menuDelDia from './data/menu-del-dia.json'
import negocio from './data/negocio.json'
import opiniones from './data/opiniones.json'
import promos from './data/promos.json'
import type { Horarios, Linea } from './lib/logic'

export type Plato = {
  id: string
  nombre: string
  descripcion?: string
  precio: number | null
  unidad: Linea['unidad']
  foto?: string
}

export const NEGOCIO = negocio as typeof negocio & { horarios: Horarios; viandas: { facturacion: boolean | null } }
export const CARTA = carta as { id: string; nombre: string; platos: Plato[] }[]
export const MENU_DEL_DIA: Plato & { fecha: string } = { id: 'menu-del-dia', ...menuDelDia, unidad: menuDelDia.unidad as Plato['unidad'] }
export const PROMOS = promos
export const OPINIONES = opiniones as { nombre: string; estrellas: number; texto: string }[]
