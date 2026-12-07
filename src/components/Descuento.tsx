import { NEGOCIO } from '../data'
import { useAhora } from '../hooks'
import { diasTexto, type Dia } from '../lib/logic'

const { porcentaje, dias } = NEGOCIO.descuentoEfectivo
const cuando = diasTexto(dias as Dia[])

/** Cartel del descuento en efectivo. Los días que corre, dice "Hoy". */
export function Descuento({ oscuro = false, className = '' }: { oscuro?: boolean; className?: string }) {
  const hoy = (dias as string[]).includes(useAhora().dia)
  return (
    <p className={`flex items-center gap-4 rounded-xl border-2 border-dashed p-4 ${oscuro ? 'border-mostaza/60 text-crema' : 'border-caramelo/60'} ${className}`}>
      <span className={`shrink-0 font-serif text-5xl leading-none tracking-[-0.04em] ${oscuro ? 'text-mostaza' : 'text-caramelo'}`}>{porcentaje}%</span>
      <span>
        <strong className="block">{hoy ? 'Hoy tenés descuento' : `${cuando[0].toUpperCase()}${cuando.slice(1)}`}</strong>
        {porcentaje}% de descuento pagando en efectivo en el local{hoy ? '' : '.'}{hoy ? ` (${cuando}).` : ''}
      </span>
    </p>
  )
}
