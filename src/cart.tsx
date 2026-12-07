import { useState, type ReactNode } from 'react'
import { CartCtx } from './cart-context'
import type { Plato } from './data'

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Plato[]>([])
  const [abierto, setAbierto] = useState(false)

  const alternar = (plato: Plato) =>
    setItems((prev) => (prev.some((p) => p.id === plato.id) ? prev.filter((p) => p.id !== plato.id) : [...prev, plato]))

  return (
    <CartCtx.Provider value={{ items, alternar, vaciar: () => setItems([]), abierto, setAbierto }}>{children}</CartCtx.Provider>
  )
}
