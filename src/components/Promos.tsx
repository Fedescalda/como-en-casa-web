import { estilos } from '../estilos'
import { NEGOCIO, PROMOS } from '../data'
import { useAhora, useFiestas } from '../hooks'
import { promosActivas, waLink } from '../lib/logic'
import { Guirnalda } from './Guirnalda'
import { Foto, IconoWhatsApp, Seccion } from './ui'

export function Promos() {
  const activas = promosActivas(PROMOS, useAhora().fecha)
  const fiestas = useFiestas()
  return (
    <Seccion
      id="promos"
      ante={fiestas ? 'Encargos para Navidad y Año Nuevo' : 'Encargos'}
      titulo={fiestas ? 'Las fiestas, como en casa.' : 'Fechas especiales.'}
      bajada="Encargá con anticipación y despreocupate de cocinar."
    >
      <div className="grid gap-6">
        {activas.map((p) => (
          <article key={p.id} data-reveal className="relative grid overflow-hidden rounded-xl bg-papel md:grid-cols-2">
            {p === fiestas && <div className="absolute inset-x-0 top-0 z-10 bg-linear-to-b from-espresso/60 to-transparent pb-4"><Guirnalda /></div>}
            <div data-revela-foto className="overflow-hidden"><Foto src={p.foto} alt={p.titulo} className="aspect-[4/3] size-full md:aspect-auto" /></div>
            <div className="p-6 sm:p-8">
              <h3 className="font-serif text-4xl tracking-[-0.03em]">{p.titulo}</h3>
              <p className="mt-2 text-lg opacity-80">{p.bajada}</p>
              <ul className="mt-5">
                {p.items.map((i) => {
                  // "Vitel toné · $40.000/kg" se muestra como menú: nombre, puntos guía y precio.
                  const [nombre, precio] = i.split(' · ')
                  return (
                    <li key={i} className="flex items-baseline gap-2 border-t border-marco/20 py-2.5">
                      <span className="font-medium">{nombre}</span>
                      {precio && <>
                        <span aria-hidden="true" className="min-w-6 flex-1 translate-y-[-0.25em] border-b border-dotted border-marco/50" />
                        <span className="font-semibold whitespace-nowrap text-chocolate tabular-nums">{precio}</span>
                      </>}
                    </li>
                  )
                })}
              </ul>
              {p.limites.length > 0 && (
                <div className="mt-6 rounded-lg bg-mostaza/30 p-4">
                  <p className="font-semibold">Pedidos hasta:</p>
                  <ul className="mt-1">{p.limites.map((l) => <li key={l}>{l}</li>)}</ul>
                </div>
              )}
              <a href={waLink(NEGOCIO.whatsapp, p.mensaje)} target="_blank" rel="noopener" className={`${estilos.oscuro} mt-6 w-full sm:w-auto`}>
                <IconoWhatsApp /> Encargá por WhatsApp
              </a>
            </div>
          </article>
        ))}

        <article data-reveal className="rounded-xl border-2 border-dashed border-chocolate/30 p-6 sm:p-8">
          <h3 className="font-serif text-3xl tracking-[-0.03em]">¿Cumpleaños, Día del Padre, un evento?</h3>
          <p className="mt-2 max-w-prose opacity-80">
            Contanos cuántos son y qué festejan. Armamos bandejas, fuentes al horno y empanadas por docena.
          </p>
          <a href={waLink(NEGOCIO.whatsapp, 'Hola! Quiero encargar comida para un evento.')} target="_blank" rel="noopener" className={`${estilos.secundario} mt-5`}>
            Encargá para tu evento
          </a>
        </article>
      </div>
    </Seccion>
  )
}
