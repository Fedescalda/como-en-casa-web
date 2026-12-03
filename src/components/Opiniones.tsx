import { estilos } from '../estilos'
import { NEGOCIO, OPINIONES } from '../data'
import { Seccion } from './ui'

export function Opiniones() {
  return (
    <Seccion id="opiniones" titulo="Lo que dicen en Google">
      {OPINIONES.length === 0 ? (
        <p className="max-w-prose text-lg">¿Ya nos probaste? Contanos qué te pareció en Google, nos ayuda un montón.</p>
      ) : (
      <ul data-reveal-group className="grid gap-4 md:grid-cols-3">
        {OPINIONES.map((o, i) => (
          <li key={i} data-reveal-item className="rounded-3xl bg-papel p-6">
            <p aria-label={`${o.estrellas} de 5 estrellas`} className="text-xl tracking-widest text-caramelo">
              {'★'.repeat(o.estrellas)}<span className="text-espresso/20">{'★'.repeat(5 - o.estrellas)}</span>
            </p>
            <blockquote className="mt-3 text-lg text-pretty">“{o.texto}”</blockquote>
            <p className="mt-4 font-semibold">{o.nombre}</p>
          </li>
        ))}
      </ul>
      )}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <a href={NEGOCIO.google.dejarResena} target="_blank" rel="noopener" className={estilos.oscuro}>Dejá tu reseña</a>
        <a href={NEGOCIO.google.verResenas} target="_blank" rel="noopener" className={estilos.secundario}>Ver todas en Google</a>
      </div>
    </Seccion>
  )
}
