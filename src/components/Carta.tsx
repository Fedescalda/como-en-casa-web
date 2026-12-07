import { CARTA } from '../data'
import { precioTexto } from '../lib/logic'
import { Agregar } from './Agregar'
import { Descuento } from './Descuento'
import { Foto, Seccion } from './ui'

/** La carta como en un menú impreso: nombre, puntos guía y precio. */
export function Carta() {
  return (
    <Seccion id="carta" ante="Por kilo, por porción o por unidad" titulo="La carta de siempre." bajada="Marcá lo que te interesa y mandanos la consulta por WhatsApp: la cantidad y el precio final los vemos ahí." className="bg-papel">
      <Descuento className="mb-8 max-w-md" />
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
                    {/* Si la columna es angosta (celular chico o dos columnas en tablet) el precio va debajo del nombre. */}
                    <p className="flex flex-wrap items-baseline gap-x-2 sm:flex-nowrap md:flex-wrap lg:flex-nowrap">
                      <span className="font-semibold text-pretty">{p.nombre}</span>
                      <span aria-hidden="true" className="hidden min-w-6 flex-1 translate-y-[-0.25em] border-b border-dotted border-marco/50 sm:block md:hidden lg:block" />
                      <span className="w-full shrink-0 font-semibold sm:w-auto md:w-full lg:w-auto whitespace-nowrap text-chocolate tabular-nums">{precioTexto(p)}</span>
                    </p>
                    {p.descripcion && <p className="mt-0.5 text-sm opacity-70">{p.descripcion}</p>}
                    <div className="mt-2"><Agregar plato={p} /></div>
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
