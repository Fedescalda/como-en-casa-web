const PLATOS = ['Empanadas caseras', 'Milanesas', 'Pastel de papa', 'Pollo al horno', 'Viandas para empresas', 'Tortillas', 'Matambre arrollado', 'Alitas']

import { useFiestas } from '../hooks'

/** Cinta decorativa de platos que se desliza (motion.ts); con movimiento reducido queda quieta. En las fiestas muestra lo de la promo. */
export function Cinta() {
  const fiestas = useFiestas()
  const platos = fiestas ? ['Felices fiestas', ...fiestas.items.map((i) => i.split(' · ')[0])] : PLATOS
  const fila = platos.map((p) => (
    <span key={p} className="flex items-center gap-8 pr-8">
      {p}<span className={fiestas ? 'text-navidad' : 'text-caramelo'}>✦</span>
    </span>
  ))
  return (
    <div aria-hidden="true" className="overflow-hidden border-y border-marco/30 bg-mostaza py-4 text-espresso">
      <div data-cinta className="flex w-max font-serif text-3xl tracking-[-0.02em] whitespace-nowrap italic md:text-4xl">
        <div className="flex">{fila}</div>
        <div className="flex">{fila}</div>
      </div>
    </div>
  )
}
