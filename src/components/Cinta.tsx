const PLATOS = ['Empanadas caseras', 'Milanesas', 'Pastel de papa', 'Pollo al horno', 'Viandas para empresas', 'Tortillas', 'Matambre arrollado', 'Alitas']

/** Cinta decorativa de platos que se desliza (motion.ts); con movimiento reducido queda quieta. */
export function Cinta() {
  const fila = PLATOS.map((p) => (
    <span key={p} className="flex items-center gap-8 pr-8">
      {p}<span className="text-caramelo">✦</span>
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
