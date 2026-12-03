import { CARTA } from '../data'
import { precioTexto } from '../lib/logic'
import { Stepper } from './Stepper'
import { Foto, Seccion } from './ui'

export function Carta() {
  return (
    <Seccion id="carta" titulo="La carta de siempre" bajada="Por kilo o por unidad. Sumá lo que quieras al pedido y lo mandás por WhatsApp." className="bg-papel">
      <nav aria-label="Categorías de la carta" className="sticky top-16 z-20 -mx-4 bg-papel/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
        <ul className="flex gap-2 overflow-x-auto [scrollbar-width:none]">
          {CARTA.map((c) => (
            <li key={c.id} className="shrink-0">
              <a href={`#cat-${c.id}`} className="flex min-h-11 items-center rounded-full border border-espresso/20 px-4 text-sm font-semibold hover:border-caramelo hover:bg-caramelo/10">
                {c.nombre}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-6 space-y-12">
        {CARTA.map((c) => (
          <div key={c.id} id={`cat-${c.id}`} className="scroll-mt-32">
            <h3 className="font-tiza text-4xl text-chocolate">{c.nombre}</h3>
            <ul data-reveal-group className="mt-4 grid gap-3 md:grid-cols-2">
              {c.platos.map((p) => (
                <li
                  key={p.id}
                  data-reveal-item
                  className="group flex min-h-24 items-center gap-4 rounded-2xl bg-crema p-3"
                >
                  {p.foto && (
                    <div className="size-20 shrink-0 overflow-hidden rounded-xl sm:size-24">
                      <Foto src={p.foto} alt="" sizes="96px" className="size-full transition-transform duration-500 ease-out group-hover:scale-106 motion-reduce:transition-none" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="leading-snug font-semibold text-pretty">{p.nombre}</p>
                    {p.descripcion && <p className="text-sm opacity-70">{p.descripcion}</p>}
                    <p className="mt-1 text-sm font-semibold text-chocolate">{precioTexto(p)}</p>
                    <div className="mt-2"><Stepper plato={p} /></div>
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
