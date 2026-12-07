import { useEffect, useRef, useState } from 'react'
import { estilos } from '../estilos'
import { NEGOCIO } from '../data'
import type { Resenias } from '../lib/logic'
import { Seccion } from './ui'

const Estrellas = ({ n }: { n: number }) => (
  <span role="img" aria-label={`${n} de 5 estrellas`} className="tracking-widest text-caramelo">
    {'★'.repeat(n)}<span className="text-espresso/20">{'★'.repeat(5 - n)}</span>
  </span>
)

const valido = (d: unknown): d is Resenias =>
  typeof d === 'object' && d !== null && typeof (d as Resenias).puntaje === 'number' && Array.isArray((d as Resenias).resenias)

/**
 * Reseñas reales de Google, traídas por /api/resenas recién cuando la sección se acerca a la pantalla
 * (cada consulta a Google se cobra). Si no hay datos, invita a dejar una.
 */
export function Opiniones() {
  const [g, setG] = useState<Resenias | null>(null)
  const ancla = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      fetch('/api/resenas').then((r) => r.json()).then((d) => valido(d) && setG(d), () => {})
    }, { rootMargin: '800px 0px' })
    io.observe(ancla.current!)
    return () => io.disconnect()
  }, [])
  const hay = g && g.resenias.length > 0

  return (
    <Seccion
      id="opiniones"
      titulo="Lo que dicen en Google"
      bajada={g && g.total > 0 ? <>En Google Maps: <strong>{g.puntaje.toLocaleString('es-AR', { maximumFractionDigits: 1 })}</strong> <Estrellas n={Math.round(g.puntaje)} /> · {g.total} reseñas</> : undefined}
    >
      {hay ? (
        <ul className="grid gap-4 md:grid-cols-3">
          {g.resenias.map((o, i) => (
            <li key={i} className="flex flex-col rounded-3xl bg-papel p-6">
              <p className="text-xl"><Estrellas n={o.estrellas} /></p>
              {o.texto && <blockquote className="mt-3 line-clamp-[8] text-lg text-pretty">“{o.texto}”</blockquote>}
              {o.url && <a href={o.url} target="_blank" rel="noopener" className="mt-2 text-sm font-semibold underline underline-offset-4">Ver en Google Maps</a>}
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
      {g && <p className="mt-4 text-sm opacity-70">Datos de Google Maps. Las reseñas se muestran sin editar, en el orden de relevancia que elige Google.</p>}
      <div ref={ancla} className="mt-8 flex flex-col gap-3 sm:flex-row">
        <a href={NEGOCIO.google.dejarResena} target="_blank" rel="noopener" className={estilos.oscuro}>Dejá tu reseña</a>
        <a href={g?.url ?? NEGOCIO.google.verResenas} target="_blank" rel="noopener" className={estilos.secundario}>Ver todas en Google</a>
      </div>
    </Seccion>
  )
}
