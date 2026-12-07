import { estilos } from '../estilos'
import { useState, type FormEvent } from 'react'
import { NEGOCIO } from '../data'
import { pesos, waLink } from '../lib/logic'
import { Foto, IconoWhatsApp } from './ui'

const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']
const facturacion = NEGOCIO.viandas.facturacion
const BENEFICIOS = [
  ['Comida casera', 'La misma que comemos en casa: guisos, milanesas, pastas, al horno.'],
  ['Entrega puntual', 'Llega a la hora que necesitás, en el turno de tu equipo.'],
  ['Menú que rota', 'Cambia todos los días para que nadie se aburra.'],
  ['Mejor precio por cantidad', 'Cuantas más viandas, mejor precio. Pedí tu presupuesto.'],
  ['Facturación', facturacion === null ? 'Consultanos cómo facturamos.' : facturacion ? 'Te hacemos la factura.' : 'Por ahora no emitimos factura.'],
]

export function Viandas() {
  const [dias, setDias] = useState<string[]>([])
  const [error, setError] = useState('')

  function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const vacio = (['empresa', 'contacto', 'zona'] as const).find((k) => !String(f.get(k)).trim())
    if (vacio) return setError(`Completá ${vacio === 'zona' ? 'la zona de entrega' : vacio === 'empresa' ? 'el nombre de la empresa' : 'tu nombre'}.`)
    if (!dias.length) return setError('Elegí al menos un día de la semana.')
    setError('')
    const texto = [
      'Hola! Quiero cotizar viandas para empresa:',
      `Empresa: ${f.get('empresa')}`,
      `Contacto: ${f.get('contacto')}`,
      `Personas: ${f.get('personas')}`,
      `Días: ${dias.join(', ')}`,
      `Zona: ${f.get('zona')}`,
    ].join('\n')
    window.open(waLink(NEGOCIO.whatsapp, texto), '_blank', 'noopener')
  }

  return (
    <section id="viandas" aria-labelledby="viandas-titulo" className="bg-chocolate antialiased px-4 py-16 text-crema sm:px-6 md:py-24">
      <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2">
        <div>
          <p className={`${estilos.antetitulo} text-mostaza`}>Oficinas, comercios y fábricas</p>
          <h2 id="viandas-titulo" className="mt-2 font-serif text-[clamp(3rem,9vw,5.5rem)] leading-none tracking-[-0.05em] text-balance">Viandas para empresas.</h2>
          <p className="mt-4 max-w-prose text-lg text-crema/80">
            Tu equipo come rico y caliente, sin salir a buscar. Entregamos en toda Villa Constitución.
          </p>
          <div className="mt-6 flex flex-wrap items-end gap-x-6 gap-y-3 rounded-2xl bg-mostaza p-5 text-espresso">
            <p className="leading-none">
              <span className="block text-sm font-semibold">Desde</span>
              <span className="font-serif text-6xl tracking-[-0.04em]">{pesos(NEGOCIO.viandas.precio)}</span>
              <span className="ml-1 font-semibold">por vianda</span>
            </p>
            <ul className="text-sm font-medium">
              {NEGOCIO.viandas.incluye.map((i) => <li key={i}>✓ {i}</li>)}
            </ul>
          </div>
          <Foto src="/fotos/viandas" alt="Viandas con sándwiches, papas fritas, pollo y ensalada en bandejas" className="mt-6 aspect-[2/1] w-full rounded-2xl" />
          <dl data-reveal-group className="mt-8 grid gap-5 sm:grid-cols-2">
            {BENEFICIOS.map(([t, d]) => (
              <div key={t} data-reveal-item>
                <dt className="font-semibold text-mostaza">{t}</dt>
                <dd className="mt-1 text-crema/80">{d}</dd>
              </div>
            ))}
          </dl>
        </div>

        <form onSubmit={enviar} data-reveal className="self-start rounded-3xl bg-crema p-6 text-espresso sm:p-8">
          <h3 className="text-2xl font-bold">Pedí tu presupuesto</h3>
          <p className="mt-1 text-sm opacity-75">Completá y se abre WhatsApp con el mensaje listo.</p>
          <div className="mt-6 grid gap-4">
            <label className="block font-medium">Empresa
              <input name="empresa" required autoComplete="organization" className={estilos.campo} />
            </label>
            <label className="block font-medium">Tu nombre
              <input name="contacto" required autoComplete="name" className={estilos.campo} />
            </label>
            <label className="block font-medium">Cantidad de personas
              <input name="personas" type="number" inputMode="numeric" min={1} required className={estilos.campo} />
            </label>
            <fieldset>
              <legend className="font-medium">Días de la semana</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {DIAS.map((d) => (
                  <label key={d} className="cursor-pointer">
                    <input
                      type="checkbox"
                      className="peer sr-only"
                      checked={dias.includes(d)}
                      onChange={(e) => setDias((v) => (e.target.checked ? DIAS.filter((x) => x === d || v.includes(x)) : v.filter((x) => x !== d)))}
                    />
                    <span className="flex min-h-11 items-center rounded-full border border-espresso/25 px-4 text-sm peer-checked:border-chocolate peer-checked:bg-chocolate peer-checked:text-crema peer-focus-visible:outline-3 peer-focus-visible:outline-caramelo">
                      {d}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="block font-medium">Zona o dirección de entrega
              <input name="zona" required placeholder="Ej.: Parque Industrial" className={estilos.campo} />
            </label>
            {error && <p role="alert" className="text-sm font-semibold text-error">{error}</p>}
            <button type="submit" className={`${estilos.oscuro} mt-2 w-full`}>
              <IconoWhatsApp /> Enviar por WhatsApp
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
