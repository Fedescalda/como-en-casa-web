import { useEffect, useState } from 'react'
import { estilos } from '../estilos'
import { NEGOCIO } from '../data'
import type { Resenias } from '../lib/logic'
import { Seccion } from './ui'

const Estrellas = ({ n }: { n: number }) => (
  <span role="img" aria-label={`${n} de 5 estrellas`} className="tracking-widest text-caramelo">
    {'★'.repeat(n)}<span className="text-espresso/20">{'★'.repeat(5 - n)}</span>
  </span>
)

/** Reseñas reales de Google, traídas por /api/resenas. Si no hay datos, invita a dejar una. */
export function Opiniones() {
  const [g, setG] = useState<Resenias | null>(null)
  useEffect(() => {
    fetch('/api/resenas').then((r) => (r.ok ? r.json() : null)).then(setG, () => {})
  }, [])
  const hay = g && g.resenias.length > 0

  return (
    <Seccion
      id="opiniones"
      titulo="Lo que dicen en Google"
      bajada={g && g.total > 0 ? <><strong>{g.puntaje.toLocaleString('es-AR', { maximumFractionDigits: 1 })}</strong> <Estrellas n={Math.round(g.puntaje)} /> · {g.total} reseñas</> : undefined}
    >
      {hay ? (
        <ul className="grid gap-4 md:grid-cols-3">
          {g.resenias.map((o, i) => (
            <li key={i} className="flex flex-col rounded-3xl bg-papel p-6">
              <p className="text-xl"><Estrellas n={o.estrellas} /></p>
              <blockquote className="mt-3 line-clamp-[8] text-lg text-pretty">“{o.texto}”</blockquote>
              <p className="mt-auto flex items-center gap-3 pt-4">
                {o.foto && <img src={o.foto} alt="" width="36" height="36" loading="lazy" referrerPolicy="no-referrer" className="size-9 rounded-full" />}
                <span>
                  <a href={o.autorUrl ?? g.url} target="_blank" rel="noopener" className="font-semibold hover:underline">{o.autor}</a>
                  {o.cuando && <span className="block text-sm opacity-70">{o.cuando}</span>}
                </span>
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="max-w-prose text-lg">¿Ya nos probaste? Contanos qué te pareció en Google, nos ayuda un montón.</p>
      )}
      {hay && <p className="mt-4 text-sm opacity-70">Reseñas de Google. Se muestran las que Google elige, sin editar.</p>}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <a href={NEGOCIO.google.dejarResena} target="_blank" rel="noopener" className={estilos.oscuro}>Dejá tu reseña</a>
        <a href={g?.url ?? NEGOCIO.google.verResenas} target="_blank" rel="noopener" className={estilos.secundario}>Ver todas en Google</a>
      </div>
    </Seccion>
  )
}
