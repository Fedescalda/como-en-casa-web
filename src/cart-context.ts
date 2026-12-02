import { createContext, useContext } from 'react'
import type { Plato } from './data'

export type Item = { plato: Plato; cantidad: number }
export type Cart = {
  items: Item[]
  cambiar: (plato: Plato, delta: 1 | -1) => void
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
