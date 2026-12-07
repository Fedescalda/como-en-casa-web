import { CARTA, NEGOCIO } from '../data'
import { precioTexto, waLink } from '../lib/logic'
import { Foto, Seccion } from './ui'

/** La carta como en un menú impreso: nombre, puntos guía y precio. */
export function Carta() {
  return (
    <Seccion id="carta" ante="Por kilo o por unidad" titulo="La carta de siempre." bajada="Vendemos por peso: escribinos y te decimos qué hay y cuánto llevar." className="bg-papel">
      <nav aria-label="Categorías de la carta" className="sticky top-16 z-20 -mx-4 border-b border-marco/20 bg-papel/95 px-4 backdrop-blur sm:-mx-6 sm:px-6">
        <ul className="flex gap-6 overflow-x-auto [scrollbar-width:none]">
          {CARTA.map((c) => (
            <li key={c.id} className="shrink-0">
              <a href={`#cat-${c.id}`} className="flex min-h-12 items-center border-b-2 border-transparent text-sm font-semibold tracking-wide uppercase transition-colors hover:border-caramelo hover:text-chocolate">
                {c.nombre}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-10 gap-16 md:columns-2">
        {CARTA.map((c, i) => (
          <div key={c.id} id={`cat-${c.id}`} className="mb-14 scroll-mt-32 break-inside-avoid">
            <h3 className="flex items-baseline gap-3 font-serif text-4xl tracking-[-0.03em]">
              <span className="font-sans text-sm font-bold tracking-widest text-caramelo">{String(i + 1).padStart(2, '0')}</span>
              {c.nombre}
            </h3>
            <ul data-reveal-group className="mt-4">
              {c.platos.map((p) => (
                <li key={p.id} data-reveal-item className="group flex gap-4 border-t border-marco/20 py-4">
                  {p.foto && (
                    <div className="size-16 shrink-0 overflow-hidden rounded-md sm:size-20">
                      <Foto src={p.foto} alt="" sizes="80px" className="size-full transition-transform duration-500 ease-out group-hover:scale-110 motion-reduce:transition-none" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="flex items-baseline gap-2">
                      <span className="font-semibold text-pretty">{p.nombre}</span>
                      <span aria-hidden="true" className="min-w-6 flex-1 translate-y-[-0.25em] border-b border-dotted border-marco/50" />
                      <span className="shrink-0 font-semibold whitespace-nowrap text-chocolate tabular-nums">{precioTexto(p)}</span>
                    </p>
                    {p.descripcion && <p className="mt-0.5 text-sm opacity-70">{p.descripcion}</p>}
                    <a href={waLink(NEGOCIO.whatsapp, `Hola! Quería consultar por ${p.nombre}.`)} target="_blank" rel="noopener" className="mt-2 inline-flex min-h-11 items-center gap-1 text-sm font-semibold underline decoration-caramelo underline-offset-4 hover:text-chocolate">
                      Consultar <span className="sr-only">{p.nombre} por WhatsApp</span>
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Seccion>
  )
}
