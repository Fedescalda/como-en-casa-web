import { estilos } from '../estilos'
import { CREDITOS_FOTOS, DESCUENTO, NEGOCIO } from '../data'
import { useAhora } from '../hooks'
import { DIAS, NOMBRE_DIA, diasTexto, waLink } from '../lib/logic'
import { EstadoAbierto } from './Header'
import { Encabezado, Foto, IconoWhatsApp } from './ui'

const direccionCompleta = `${NEGOCIO.direccion}, ${NEGOCIO.ciudad}, ${NEGOCIO.provincia}`
const mapa = `https://www.google.com/maps?q=${encodeURIComponent(direccionCompleta)}&output=embed`
const comoLlegar = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(direccionCompleta)}`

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
                  <th scope="row" className="py-1 pr-4 font-[inherit]">{NOMBRE_DIA[d]}{d === hoy && <span className="sr-only"> (hoy)</span>}</th>
                  <td className="py-1">
                    {NEGOCIO.horarios[d].length ? NEGOCIO.horarios[d].map(([a, b]) => `${a} a ${b}`).join(' y ') : 'Cerrado'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-8 space-y-3 text-crema/85">
            <p><strong className="text-crema">Delivery:</strong> {NEGOCIO.zonaDelivery}.</p>
            {DESCUENTO.dias.length > 0 && (
              <p>
                <strong className="text-crema">{DESCUENTO.porcentaje}% de descuento pagando en efectivo en el local</strong>, {diasTexto(DESCUENTO.dias)}.
              </p>
            )}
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
        <div className="flex flex-col gap-4">
        <Foto src="/fotos/local" alt="Frente de la Rotisería Como en Casa" className="aspect-[4/3] w-full rounded-xl" />
        <iframe
          title={`Mapa: ${direccionCompleta}`}
          src={mapa}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="aspect-square w-full rounded-xl border-0 md:aspect-auto md:min-h-[20rem] md:flex-1"
        />
        </div>
      </div>
      <p className="mx-auto mt-16 max-w-5xl text-sm text-crema/60">
        © {fecha.slice(0, 4)} {NEGOCIO.nombre}. Comida casera en {NEGOCIO.ciudad}.{' '}
        {CREDITOS_FOTOS.length > 0 && <a href="/creditos.html" className="underline underline-offset-2">Créditos de fotos</a>}
      </p>
    </section>
  )
}
