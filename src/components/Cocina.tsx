import { estilos } from '../estilos'
import { Foto } from './ui'

const CLASICOS = [
  { foto: '/fotos/patamuslos', alt: 'Patamuslos dorados al horno', ante: 'Del horno', titulo: 'Pollo al horno.', texto: 'Patamuslo bien dorado. De esos platos que resuelven el almuerzo sin pensarlo demasiado.' },
  { foto: '/fotos/pastel-de-papa', alt: 'Pastel de papa gratinado en su fuente', ante: 'De la mesa familiar', titulo: 'Pastel de papa.', texto: 'Con la superficie gratinada, como sale del horno de casa.' },
  { foto: '/fotos/viandas', alt: 'Viandas con distintos platos y guarniciones', ante: 'Para el equipo', titulo: 'Viandas.', texto: 'Plato principal con guarnición y bebida. Consultanos por viandas para tu empresa.', link: ['#viandas', 'Mirá las viandas para empresas'] },
]

/**
 * Clásicos de la casa. En pantallas grandes y con movimiento, motion.ts marca la sección con
 * data-galeria: la foto queda fija a la izquierda y cambia según el texto que se lee.
 * Sin JavaScript o con movimiento reducido, cada texto lleva su foto.
 */
export function Cocina() {
  return (
    <section id="cocina" aria-labelledby="cocina-titulo" className="group/cocina bg-papel px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="border-b border-marco/40 pb-6 md:pb-10">
          <p className={`${estilos.antetitulo} text-marco`}>La cocina de Como en Casa</p>
          <h2 id="cocina-titulo" className="mt-2 font-serif text-[clamp(3rem,9vw,5.5rem)] leading-none tracking-[-0.05em]">Clásicos de la casa.</h2>
        </div>
        <div className="mt-8 md:grid md:grid-cols-[1.4fr_1fr] md:gap-16">
          <div aria-hidden="true" className="sticky top-28 hidden self-start group-data-galeria/cocina:md:block">
            <div className="relative aspect-[1.55/1] overflow-hidden rounded-t-[4rem] rounded-b-2xl bg-crema">
              {CLASICOS.map((c, i) => (
                <div key={c.foto} data-toma className={`absolute inset-0 transition-[opacity,scale] duration-500 ${i ? 'scale-104 opacity-0' : ''}`}>
                  <Foto src={c.foto} alt="" sizes="60vw" className="size-full" />
                </div>
              ))}
            </div>
          </div>
          <div className="md:col-span-2 group-data-galeria/cocina:md:col-span-1">
            <div className="grid gap-10 md:grid-cols-3 group-data-galeria/cocina:md:block">
              {CLASICOS.map((c) => (
                <article key={c.foto} data-capitulo className="border-b border-marco/40 pb-8 group-data-galeria/cocina:md:flex group-data-galeria/cocina:md:min-h-[55svh] group-data-galeria/cocina:md:flex-col group-data-galeria/cocina:md:justify-center">
                  <Foto src={c.foto} alt={c.alt} sizes="(min-width: 768px) 33vw, 100vw" className="mb-5 aspect-[1.68/1] w-full rounded-t-[1.8rem] rounded-b-xl group-data-galeria/cocina:md:hidden" />
                  <p className={`${estilos.antetitulo} text-marco`}>{c.ante}</p>
                  <h3 className="mt-1 font-serif text-[clamp(2.3rem,4vw,3.8rem)] leading-tight tracking-[-0.05em]">{c.titulo}</h3>
                  <p className="mt-2 max-w-[35ch] text-lg opacity-80">{c.texto}</p>
                  {c.link && <a href={c.link[0]} className="mt-3 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">{c.link[1]}</a>}
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
