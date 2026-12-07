import { NEGOCIO } from '../data'
import { Foto, Seccion } from './ui'

const PASOS = [
  ['Primero fue almacén', 'Un almacén de barrio en Villa Constitución, de esos donde te conocen por el nombre.'],
  ['Después, la rotisería', 'De a poco la cocina ganó lugar: lo que hacíamos para la familia empezó a llevarse el barrio.'],
  ['Hoy, la tercera generación', 'Seguimos cocinando en familia, con las mismas recetas y la misma mano.'],
]

export function Historia() {
  return (
    <Seccion id="historia" ante={`Más de ${NEGOCIO.anios} años`} titulo="Nuestra historia." bajada="Tres generaciones y la misma cocina." className="bg-papel">
      <div className="grid gap-12 md:grid-cols-[1fr_1.1fr] md:items-start">
        <ol>
          {PASOS.map(([t, d], i) => (
            <li key={t} data-reveal className="grid grid-cols-[auto_1fr] gap-x-5 border-t border-marco/25 py-6 first:border-t-0 first:pt-0">
              <span aria-hidden="true" className="font-serif text-5xl leading-none text-caramelo tabular-nums">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="font-serif text-2xl tracking-[-0.02em]">{t}</h3>
                <p className="mt-1 opacity-80">{d}</p>
              </div>
            </li>
          ))}
        </ol>
        <figure>
          <div data-revela-foto className="overflow-hidden rounded-t-[3rem] rounded-b-lg">
            <Foto src="/fotos/matambre" alt="Matambre arrollado casero cortado, con huevo y verduras" className="aspect-[4/5] w-full" />
          </div>
          <figcaption className="mt-3 flex justify-between border-b border-marco/25 pb-3 text-xs font-bold tracking-[0.15em] text-marco uppercase">
            <span>Matambre de la casa</span><span>Hecho como siempre</span>
          </figcaption>
        </figure>
      </div>
    </Seccion>
  )
}
