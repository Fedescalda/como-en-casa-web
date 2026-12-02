import { useState, type ReactNode } from 'react'
import { CartCtx, type Item } from './cart-context'
import type { Plato } from './data'
import { paso } from './lib/logic'

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Item[]>([])
  const [abierto, setAbierto] = useState(false)

  const cambiar = (plato: Plato, delta: 1 | -1) =>
    setItems((prev) => {
      const actual = prev.find((i) => i.plato.id === plato.id)?.cantidad ?? 0
      const cantidad = actual + delta * paso(plato)
      if (cantidad <= 0) return prev.filter((i) => i.plato.id !== plato.id)
      return actual ? prev.map((i) => (i.plato.id === plato.id ? { plato, cantidad } : i)) : [...prev, { plato, cantidad }]
    })

  return (
    <CartCtx.Provider value={{ items, cambiar, vaciar: () => setItems([]), abierto, setAbierto }}>{children}</CartCtx.Provider>
  )
}
