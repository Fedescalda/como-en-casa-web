import { MENU_DEL_DIA } from '../data'
import { precioTexto } from '../lib/logic'
import AnimatedContent from './reactbits/AnimatedContent/AnimatedContent'
import { Stepper } from './Stepper'
import { Foto } from './ui'

const hoy = () =>
  new Intl.DateTimeFormat('es-AR', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'America/Argentina/Buenos_Aires' }).format(new Date())

export function MenuDelDia() {
  const p = MENU_DEL_DIA
  return (
    <section id="menu-del-dia" aria-labelledby="menu-titulo" className="px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-[1fr_1.1fr] md:items-center">
        <div>
          <h2 id="menu-titulo" className="text-3xl font-bold tracking-tight md:text-5xl">Menú del día</h2>
          <p className="mt-3 max-w-sm text-lg opacity-80">Lo escribimos cada mañana con lo que sale de la cocina. Si se termina, se termina.</p>
        </div>
        <AnimatedContent distance={40} scale={0.97} duration={0.8} threshold={0.15}>
        <article className="rounded-3xl border-[10px] border-[#6b4a2e] bg-pizarra p-6 text-tiza shadow-[0_12px_30px_-12px_rgb(42_24_15/0.6)] sm:p-8">
          <p className="font-tiza text-2xl text-mostaza first-letter:uppercase">{hoy()}</p>
          <Foto src={p.foto!} alt={p.nombre} className="mt-4 aspect-[16/10] w-full rounded-xl" sizes="(min-width: 768px) 520px, 100vw" />
          <h3 className="mt-5 font-tiza text-4xl leading-tight sm:text-5xl">{p.nombre}</h3>
          {p.descripcion && <p className="mt-2 text-tiza/80">{p.descripcion}</p>}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-tiza/30 pt-5">
            <p className="font-tiza text-3xl">{precioTexto(p)}</p>
            <Stepper plato={p} oscuro />
          </div>
        </article>
        </AnimatedContent>
      </div>
    </section>
  )
}
