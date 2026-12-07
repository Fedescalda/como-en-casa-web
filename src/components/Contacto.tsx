import { estilos } from '../estilos'
import { CREDITOS_FOTOS, NEGOCIO } from '../data'
import { useAhora } from '../hooks'
import { DIAS, waLink, type Dia } from '../lib/logic'
import { EstadoAbierto } from './Header'
import { Encabezado, IconoWhatsApp } from './ui'

const NOMBRE: Record<Dia, string> = {
  lunes: 'Lunes', martes: 'Martes', miercoles: 'Miércoles', jueves: 'Jueves', viernes: 'Viernes', sabado: 'Sábado', domingo: 'Domingo',
}
const direccionCompleta = `${NEGOCIO.direccion}, ${NEGOCIO.ciudad}, ${NEGOCIO.provincia}`
const mapa = `https://www.google.com/maps?q=${encodeURIComponent(direccionCompleta)}&output=embed`
const comoLlegar = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(direccionCompleta)}`
const diasDescuento = NEGOCIO.descuentoEfectivo.dias.map((d) => NOMBRE[d as Dia].toLowerCase())

export function Contacto() {
  const { dia: hoy, fecha } = useAhora()
  return (
    <section id="contacto" aria-labelledby="contacto-titulo" className="bg-chocolate antialiased px-4 pt-16 pb-32 text-crema sm:px-6 md:pt-24">
      <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2">
        <div>
          <Encabezado id="contacto-titulo" oscuro ante="Retiro y delivery" titulo="Pasá por casa." />
          <address className="mt-4 text-lg not-italic">
            {NEGOCIO.direccion}<br />{NEGOCIO.ciudad}, {NEGOCIO.provincia}
          </address>
          <a href={comoLlegar} target="_blank" rel="noopener" className="mt-1 inline-flex min-h-11 items-center font-semibold text-mostaza underline underline-offset-4">Cómo llegar</a>

          <div className="mt-8 flex items-center gap-3">
            <h3 className="text-xl font-bold">Horarios</h3>
            <EstadoAbierto />
          </div>
          <table className="mt-3 w-full max-w-sm text-left">
            <tbody>
              {[...DIAS.slice(1), DIAS[0]].map((d) => (
                <tr key={d} className={d === hoy ? 'font-bold text-mostaza' : 'text-crema/85'}>
                  <th scope="row" className="py-1 pr-4 font-[inherit]">{NOMBRE[d]}{d === hoy && <span className="sr-only"> (hoy)</span>}</th>
                  <td className="py-1">
                    {NEGOCIO.horarios[d].length ? NEGOCIO.horarios[d].map(([a, b]) => `${a} a ${b}`).join(' y ') : 'Cerrado'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-8 space-y-3 text-crema/85">
            <p><strong className="text-crema">Delivery:</strong> {NEGOCIO.zonaDelivery}.</p>
            <p>
              <strong className="text-crema">{NEGOCIO.descuentoEfectivo.porcentaje}% de descuento en efectivo</strong> los{' '}
              {diasDescuento.slice(0, -1).join(', ')} y {diasDescuento.at(-1)}.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={waLink(NEGOCIO.whatsapp, 'Hola! Quiero hacer un pedido.')} target="_blank" rel="noopener" className={estilos.primario}>
              <IconoWhatsApp /> {NEGOCIO.telefonoVisible}
            </a>
            <a href={`https://www.instagram.com/${NEGOCIO.instagram}/`} target="_blank" rel="noopener" className={`${estilos.secundario} hover:bg-crema/10`}>
              @{NEGOCIO.instagram} en Instagram
            </a>
          </div>
        </div>
        <iframe
          title={`Mapa: ${direccionCompleta}`}
          src={mapa}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="aspect-square w-full rounded-xl border-0 md:aspect-auto md:min-h-[28rem]"
        />
      </div>
      <p className="mx-auto mt-16 max-w-5xl text-sm text-crema/60">
        © {fecha.slice(0, 4)} {NEGOCIO.nombre}. Comida casera en {NEGOCIO.ciudad}.
      </p>
      {CREDITOS_FOTOS.length > 0 && (
        <details className="mx-auto mt-3 max-w-5xl text-sm text-crema/60">
          <summary className="cursor-pointer underline underline-offset-4">Algunas fotos de la carta son ilustrativas: ver créditos</summary>
          <ul className="mt-2 space-y-1">
            {CREDITOS_FOTOS.map((c) => (
              <li key={c.plato}>
                {c.plato}: <a href={c.url} target="_blank" rel="noopener" className="underline underline-offset-2">{c.autor}</a>, {c.licencia}, vía Wikimedia Commons.
              </li>
            ))}
          </ul>
        </details>
      )}
    </section>
  )
}
