import { useState } from 'react'
import { useCart } from '../cart-context'
import { NEGOCIO, type Plato } from '../data'
import { cantidadTexto, waLink } from '../lib/logic'

export function Stepper({ plato, oscuro = false }: { plato: Plato; oscuro?: boolean }) {
  const { items, cambiar } = useCart()
  const cantidad = items.find((i) => i.plato.id === plato.id)?.cantidad ?? 0
  // Al pasar de 'Agregar' al stepper (y al revés) el botón cambia: llevamos el foco al control nuevo.
  const [mover, setMover] = useState(false)
  const borde = oscuro ? 'border-tiza/60 text-tiza' : 'border-espresso/30'

  if (plato.precio === null)
    return (
      <a
        href={waLink(NEGOCIO.whatsapp, `Hola! ¿Qué precio tiene ${plato.nombre}?`)}
        target="_blank" rel="noopener"
        className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-semibold ${borde}`}
      >
        Consultá el precio
      </a>
    )

  if (!cantidad)
    return (
      <button
        type="button"
        autoFocus={mover}
        onClick={() => { setMover(true); cambiar(plato, 1) }}
        className={`min-h-11 rounded-full px-5 text-sm font-semibold transition-[transform,background-color] duration-150 active:scale-[0.96] ${oscuro ? 'bg-tiza text-pizarra hover:bg-mostaza' : 'bg-espresso text-crema hover:bg-chocolate'}`}
      >
        Agregar <span className="sr-only">{plato.nombre}</span>
      </button>
    )

  return (
    <div className={`inline-flex items-center rounded-full border ${borde}`}>
      <button type="button" onClick={() => { setMover(true); cambiar(plato, -1) }} className="size-11 text-xl transition-transform duration-150 active:scale-[0.96]" aria-label={`Sacar ${plato.nombre}`}>−</button>
      <span className="min-w-14 text-center text-sm font-semibold" aria-live="polite">
        {cantidadTexto(cantidad, plato.unidad)}
      </span>
      <button type="button" autoFocus={mover} onClick={() => cambiar(plato, 1)} className="size-11 text-xl transition-transform duration-150 active:scale-[0.96]" aria-label={`Sumar ${plato.nombre}`}>+</button>
    </div>
  )
}
