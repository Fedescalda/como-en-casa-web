import { useCart } from '../cart-context'
import { estilos } from '../estilos'
import { MENU_DEL_DIA, NEGOCIO } from '../data'
import { useAhora } from '../hooks'
import { cantidadTexto, precioTexto, waLink } from '../lib/logic'
import AnimatedContent from './reactbits/AnimatedContent/AnimatedContent'
import { Stepper } from './Stepper'
import { Encabezado, Foto, IconoWhatsApp } from './ui'

const hoy = () =>
  new Intl.DateTimeFormat('es-AR', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'America/Argentina/Buenos_Aires' }).format(new Date())

export function MenuDelDia() {
  const p = MENU_DEL_DIA
  const deHoy = p.fecha === useAhora().fecha
  const cantidad = useCart().items.find((i) => i.plato.id === p.id)?.cantidad
  const pedido = cantidad ? `${cantidadTexto(cantidad, p.unidad)} de ${p.nombre}` : p.nombre
  return (
    <section id="menu-del-dia" aria-labelledby="menu-titulo" className="px-4 py-16 sm:px-6 md:py-28">
      <div className="mx-auto max-w-5xl">
        <Encabezado id="menu-titulo" ante="Cambia todas las mañanas" titulo="Menú del día." bajada="Lo escribimos cada mañana con lo que sale de la cocina. Si se termina, se termina." />
        <AnimatedContent distance={40} scale={0.97} duration={0.8} threshold={0.15}>
          <article className="mt-8 rounded-xl border-[10px] border-marco bg-pizarra p-6 text-tiza antialiased sm:p-8 md:mt-12 md:p-10">
            <p className="font-tiza text-2xl text-mostaza first-letter:uppercase md:text-3xl">{hoy()}</p>
            {deHoy ? (
              <div className="mt-4 grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-center md:gap-10">
                <div data-revela-foto className="overflow-hidden rounded-lg">
                  <Foto src={p.foto!} alt={p.nombre} className="aspect-[16/10] w-full" sizes="(min-width: 768px) 560px, 100vw" />
                </div>
                <div>
                  <h3 className="font-tiza text-5xl leading-none md:text-6xl">{p.nombre}</h3>
                  {p.descripcion && <p className="mt-3 text-lg text-tiza/80">{p.descripcion}</p>}
                  <p className="mt-5 border-t border-dashed border-tiza/30 pt-5 font-tiza text-4xl">{precioTexto(p)}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a href={waLink(NEGOCIO.whatsapp, `Hola! Quiero pedir el menú del día: ${pedido}.`)} target="_blank" rel="noopener" className={`${estilos.primario} text-center whitespace-normal!`}>
                      <IconoWhatsApp /> Pedilo por WhatsApp
                    </a>
                    <Stepper plato={p} oscuro />
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-4 max-w-xl">
                <p className="font-tiza text-5xl leading-tight">Estamos escribiendo el pizarrón de hoy.</p>
                <p className="mt-3 text-lg text-tiza/80">Preguntanos qué salió de la cocina y te lo guardamos.</p>
                <a href={waLink(NEGOCIO.whatsapp, 'Hola! ¿Qué tienen hoy de menú del día?')} target="_blank" rel="noopener" className={`${estilos.primario} mt-6 text-center whitespace-normal!`}>
                  <IconoWhatsApp /> Preguntá por WhatsApp
                </a>
              </div>
            )}
          </article>
        </AnimatedContent>
      </div>
    </section>
  )
}
