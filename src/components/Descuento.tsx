import { DESCUENTO } from '../data'
import { useAhora } from '../hooks'
import { diasTexto } from '../lib/logic'

const { porcentaje, dias } = DESCUENTO
const cuando = diasTexto(dias)

/** Cartel del descuento en efectivo. Los días que corre, dice "Hoy". */
export function Descuento({ oscuro = false, className = '' }: { oscuro?: boolean; className?: string }) {
  const hoy = dias.includes(useAhora().dia)
  if (!dias.length) return null
  return (
    <p className={`flex items-center gap-4 rounded-xl border-2 border-dashed p-4 ${oscuro ? 'border-mostaza/60 text-crema' : 'border-caramelo/60'} ${className}`}>
      <span aria-hidden="true" className={`shrink-0 font-serif text-5xl leading-none tracking-[-0.04em] ${oscuro ? 'text-mostaza' : 'text-chocolate'}`}>{porcentaje}%</span>
      <span>
        <strong className="block">{hoy ? 'Hoy tenés descuento' : `${cuando[0].toUpperCase()}${cuando.slice(1)}`}</strong>
        {porcentaje}% de descuento pagando en efectivo en el local{hoy ? ` (${cuando}).` : '.'}
      </span>
    </p>
  )
}
