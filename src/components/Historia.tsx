import { NEGOCIO } from '../data'
import { Foto, Seccion } from './ui'

const PASOS = [
  ['Primero fue almacén', 'Un almacén de barrio en Villa Constitución, de esos donde te conocen por el nombre.'],
  ['Después, la rotisería', 'De a poco la cocina ganó lugar: lo que hacíamos para la familia empezó a llevarse el barrio.'],
  ['Hoy, la tercera generación', 'Seguimos cocinando en familia, con las mismas recetas y la misma mano.'],
]

export function Historia() {
  return (
    <Seccion id="historia" titulo="Nuestra historia" bajada={`Más de ${NEGOCIO.anios} años, tres generaciones y la misma cocina.`} className="bg-papel">
      <div className="grid gap-10 md:grid-cols-2 md:items-start">
        <ol className="relative ml-3.5 space-y-8 border-l-2 border-caramelo/60 pl-6">
          {PASOS.map(([t, d], i) => (
            <li key={t} data-reveal className="relative">
              <span aria-hidden="true" className="absolute top-0.5 -left-[2.4rem] grid size-7 place-items-center rounded-full bg-caramelo text-sm font-bold text-espresso">{i + 1}</span>
              <h3 className="text-xl font-bold">{t}</h3>
              <p className="mt-1 opacity-80">{d}</p>
            </li>
          ))}
        </ol>
        <figure data-reveal>
          <Foto src="/fotos/matambre" alt="Matambre arrollado casero cortado, con huevo y verduras" className="aspect-square w-full rounded-3xl" />
          <figcaption className="mt-3 font-tiza text-2xl text-chocolate">Matambre de la casa, hecho como siempre.</figcaption>
        </figure>
      </div>
    </Seccion>
  )
}
