import { createContext, useContext } from 'react'
import type { Plato } from './data'

/** La lista de platos a consultar: sin cantidades, eso se arregla por WhatsApp. */
export type Cart = {
  items: Plato[]
  alternar: (plato: Plato) => void
  vaciar: () => void
  abierto: boolean
  setAbierto: (v: boolean) => void
}

export const CartCtx = createContext<Cart | null>(null)

export function useCart() {
  const c = useContext(CartCtx)
  if (!c) throw new Error('useCart fuera de CartProvider')
  return c
}
