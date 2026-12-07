import { useCart } from '../cart-context'
import type { Plato } from '../data'

/** Suma o saca el plato de la consulta. */
export function Agregar({ plato, oscuro = false }: { plato: Plato; oscuro?: boolean }) {
  const { items, alternar } = useCart()
  const agregado = items.some((p) => p.id === plato.id)
  const color = agregado
    ? oscuro ? 'border border-tiza/60 text-tiza' : 'border border-espresso/30'
    : oscuro ? 'bg-tiza text-pizarra hover:bg-mostaza' : 'bg-espresso text-crema hover:bg-chocolate'
  return (
    <button
      type="button"
      aria-pressed={agregado}
      onClick={() => alternar(plato)}
      className={`min-h-11 rounded-lg px-5 text-sm font-semibold transition-[transform,background-color] duration-150 active:scale-[0.96] ${color}`}
    >
      {agregado ? '✓ Agregado' : 'Agregar'} <span className="sr-only">{plato.nombre}</span>
    </button>
  )
}
