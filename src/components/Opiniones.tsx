import { estilos } from '../estilos'
import { NEGOCIO } from '../data'

/** Franja breve: todavía no mostramos reseñas, invitamos a dejarlas en Google. */
export function Opiniones() {
  return (
    <section id="opiniones" aria-labelledby="opiniones-titulo" className="border-y border-marco/25 px-4 py-12 sm:px-6">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className={`${estilos.antetitulo} text-marco`}>Reseñas en Google</p>
          <h2 id="opiniones-titulo" className="mt-2 font-serif text-3xl tracking-[-0.03em] md:text-4xl">¿Ya nos probaste? Contanos qué te pareció.</h2>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <a href={NEGOCIO.google.dejarResena} target="_blank" rel="noopener" className={estilos.oscuro}>Dejá tu reseña</a>
          <a href={NEGOCIO.google.verResenas} target="_blank" rel="noopener" className={estilos.secundario}>Ver en Google</a>
        </div>
      </div>
    </section>
  )
}
