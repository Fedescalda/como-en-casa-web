import { estilos } from '../estilos'
import { NEGOCIO, PROMOS } from '../data'
import { useAhora } from '../hooks'
import { promosActivas, waLink } from '../lib/logic'
import { Foto, IconoWhatsApp, Seccion } from './ui'

export function Promos() {
  const activas = promosActivas(PROMOS, useAhora().fecha)
  return (
    <Seccion id="promos" titulo="Encargos y fechas especiales" bajada="Encargá con anticipación y despreocupate de cocinar.">
      <div className="grid gap-6">
        {activas.map((p) => (
          <article key={p.id} data-reveal className="grid overflow-hidden rounded-3xl bg-papel md:grid-cols-2">
            <Foto src={p.foto} alt={p.titulo} className="aspect-[4/3] size-full md:aspect-auto" />
            <div className="p-6 sm:p-8">
              <h3 className="text-3xl font-bold tracking-tight">{p.titulo}</h3>
              <p className="mt-2 text-lg opacity-80">{p.bajada}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {p.items.map((i) => (
                  <li key={i} className="rounded-full bg-chocolate/10 px-3 py-1 font-medium">{i}</li>
                ))}
              </ul>
              {p.limites.length > 0 && (
                <div className="mt-6 rounded-2xl bg-mostaza/30 p-4">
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

        <article data-reveal className="rounded-3xl border-2 border-dashed border-chocolate/30 p-6 sm:p-8">
          <h3 className="text-2xl font-bold">¿Cumpleaños, Día del Padre, un evento?</h3>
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
