import { useCart } from '../cart-context'
import { NEGOCIO } from '../data'
import { useAhora } from '../hooks'
import { estaAbierto } from '../lib/logic'

const LINKS = [
  ['#menu-del-dia', 'Menú del día'],
  ['#viandas', 'Viandas para empresas'],
  ['#carta', 'Carta'],
  ['#promos', 'Encargos'],
  ['#contacto', 'Contacto'],
]

export function EstadoAbierto({ className = '' }: { className?: string }) {
  const abierto = estaAbierto(NEGOCIO.horarios, useAhora())
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold ${abierto ? 'bg-oliva text-tiza' : 'bg-tiza/15 text-tiza'} ${className}`}>
      <span aria-hidden="true" className={`size-2 rounded-full ${abierto ? 'bg-mostaza' : 'bg-tiza/50'}`} />
      {abierto ? 'Abierto ahora' : 'Cerrado'}
    </span>
  )
}

export function Header() {
  const { items, setAbierto } = useCart()
  return (
    <header className="sticky top-0 z-30 bg-chocolate/95 text-crema antialiased backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center gap-3 px-4 sm:px-6">
        <a href="#inicio" className="shrink-0">
          <img src="/logo.webp" alt="Como en Casa, comida tradicional" width="179" height="168" className="h-14 w-auto" />
        </a>
        <EstadoAbierto />
        <nav aria-label="Secciones" className="ml-auto hidden lg:block">
          <ul className="flex gap-6 font-medium">
            {LINKS.map(([href, txt]) => (
              <li key={href}><a href={href} className="hover:text-mostaza">{txt}</a></li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          onClick={() => setAbierto(true)}
          className="ml-auto flex min-h-11 items-center gap-2 rounded-full border border-crema/40 px-4 text-sm font-semibold hover:bg-crema/10 lg:ml-4"
        >
          Pedido
          <span className="grid min-w-6 place-items-center rounded-full bg-caramelo px-1.5 text-espresso">{items.length}</span>
        </button>
      </div>
    </header>
  )
}
