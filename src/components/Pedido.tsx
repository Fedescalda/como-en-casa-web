import { estilos } from '../estilos'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useCart } from '../cart-context'
import { NEGOCIO } from '../data'
import { useAhora } from '../hooks'
import { cantidadTexto, pesos, totales, waLink, type Dia } from '../lib/logic'
import { Stepper } from './Stepper'
import { IconoWhatsApp } from './ui'

/** Botón flotante de WhatsApp + barra del pedido + hoja con el carrito. */
export function Pedido() {
  const { items, abierto, setAbierto, vaciar } = useCart()
  const dialog = useRef<HTMLDialogElement>(null)
  const { dia } = useAhora()
  const [entrega, setEntrega] = useState<'delivery' | 'retiro'>('delivery')
  const [pago, setPago] = useState<'efectivo' | 'transferencia'>('efectivo')

  const diaConDescuento = NEGOCIO.descuentoEfectivo.dias.includes(dia as Dia)
  const pct = diaConDescuento && pago === 'efectivo' ? NEGOCIO.descuentoEfectivo.porcentaje : 0
  const lineas = items.map((i) => ({ nombre: i.plato.nombre, precio: i.plato.precio ?? 0, cantidad: i.cantidad, unidad: i.plato.unidad }))
  const t = totales(lineas, pct)
  const hayKilos = items.some((i) => i.plato.unidad === 'kg')

  // El botón flotante se esconde mientras se ve el de WhatsApp del inicio, así no se superponen.
  const [ctaVisible, setCtaVisible] = useState(true)
  useEffect(() => {
    const cta = document.querySelector('[data-hero-ctas]')
    if (!cta) return
    const io = new IntersectionObserver(([e]) => setCtaVisible(e.isIntersecting))
    io.observe(cta)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (abierto && !d.open) d.showModal()
    if (!abierto && d.open) d.close()
  }, [abierto])

  function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const texto = [
      'Hola! Quiero hacer este pedido:',
      ...lineas.map((l) => `- ${cantidadTexto(l.cantidad, l.unidad)} ${l.nombre} (${pesos(l.precio * l.cantidad)})`),
      '',
      pct ? `Subtotal: ${pesos(t.subtotal)}\nDescuento efectivo ${pct}%: -${pesos(t.descuento)}` : '',
      `Total${hayKilos ? ' estimado' : ''}: ${pesos(t.total)}`,
      '',
      `Nombre: ${f.get('nombre')}`,
      entrega === 'delivery' ? `Delivery a: ${f.get('direccion')}` : 'Retiro en el local',
      `Pago: ${pago === 'efectivo' ? 'Efectivo' : 'Transferencia'}`,
      f.get('notas') ? `Notas: ${f.get('notas')}` : '',
    ].filter((l, i, a) => l !== '' || a[i - 1] !== '').join('\n').trim()
    window.open(waLink(NEGOCIO.whatsapp, texto), '_blank', 'noopener')
  }

  return (
    <>
      <a
        href={waLink(NEGOCIO.whatsapp, 'Hola! Quiero hacer un pedido.')}
        target="_blank" rel="noopener"
        aria-label="Escribinos por WhatsApp"
        aria-hidden={ctaVisible}
        tabIndex={ctaVisible ? -1 : 0}
        className={`fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_8px_20px_-6px_rgb(0_0_0/0.45)] transition duration-300 hover:scale-105 ${ctaVisible ? 'pointer-events-none translate-y-4 opacity-0' : ''}`}
      >
        <IconoWhatsApp className="size-7" />
      </a>

      {items.length > 0 && !abierto && (
        <button
          type="button"
          onClick={() => setAbierto(true)}
          className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-4 right-22 z-40 flex min-h-14 items-center justify-between rounded-full bg-espresso px-5 font-semibold text-crema shadow-[0_8px_20px_-6px_rgb(0_0_0/0.45)] sm:right-auto sm:min-w-80"
        >
          <span>Ver pedido ({items.length})</span>
          <span className="tabular-nums">{pesos(t.total)}</span>
        </button>
      )}

      <dialog
        ref={dialog}
        onClose={() => setAbierto(false)}
        onClick={(e) => e.target === dialog.current && setAbierto(false)}
        aria-labelledby="pedido-titulo"
        data-lenis-prevent
        className="m-0 mt-auto max-h-[92svh] w-full max-w-none overflow-y-auto overscroll-contain rounded-t-3xl bg-crema p-0 text-espresso backdrop:bg-espresso/60 sm:m-auto sm:max-w-lg sm:rounded-3xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between bg-crema px-5 pt-5 pb-3">
          <h2 id="pedido-titulo" className="text-2xl font-bold">Tu pedido</h2>
          <button type="button" onClick={() => setAbierto(false)} className="grid size-11 place-items-center rounded-full text-2xl hover:bg-espresso/10" aria-label="Cerrar">×</button>
        </div>

        {items.length === 0 ? (
          <div className="px-5 pb-8">
            <p className="opacity-80">Todavía no agregaste nada. Elegí platos del menú del día o de la carta.</p>
            <a href="#carta" onClick={() => setAbierto(false)} className={`${estilos.oscuro} mt-5 w-full`}>Ver la carta</a>
          </div>
        ) : (
          <form onSubmit={enviar} className="px-5 pb-6">
            <ul className="divide-y divide-espresso/10">
              {items.map((i) => (
                <li key={i.plato.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                  <div>
                    <p className="font-semibold">{i.plato.nombre}</p>
                    <p className="text-sm opacity-70 tabular-nums">{pesos((i.plato.precio ?? 0) * i.cantidad)}</p>
                  </div>
                  <Stepper plato={i.plato} />
                </li>
              ))}
            </ul>

            <fieldset className="mt-5">
              <legend className="font-semibold">¿Cómo lo recibís?</legend>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {(['delivery', 'retiro'] as const).map((v) => (
                  <label key={v} className="flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border border-espresso/20 px-3 has-checked:border-chocolate has-checked:bg-chocolate/10">
                    <input type="radio" name="entrega" value={v} checked={entrega === v} onChange={() => setEntrega(v)} className="accent-chocolate" />
                    {v === 'delivery' ? 'Delivery' : 'Retiro en el local'}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-4 grid gap-4">
              <label className="block font-medium">Tu nombre
                <input name="nombre" required autoComplete="name" className={estilos.campo} />
              </label>
              {entrega === 'delivery' && (
                <label className="block font-medium">Dirección de entrega
                  <input name="direccion" required autoComplete="street-address" className={estilos.campo} />
                </label>
              )}
            </div>

            <fieldset className="mt-4">
              <legend className="font-semibold">¿Cómo pagás?</legend>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {(['efectivo', 'transferencia'] as const).map((v) => (
                  <label key={v} className="flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border border-espresso/20 px-3 has-checked:border-chocolate has-checked:bg-chocolate/10">
                    <input type="radio" name="pago" value={v} checked={pago === v} onChange={() => setPago(v)} className="accent-chocolate" />
                    {v === 'efectivo' ? 'Efectivo' : 'Transferencia'}
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="mt-4 block font-medium">Notas (opcional)
              <textarea name="notas" rows={2} placeholder="Ej.: sin sal, tocar timbre 2B" className={estilos.campo} />
            </label>

            <dl className="mt-5 space-y-1 rounded-2xl bg-papel p-4 tabular-nums">
              {pct > 0 && (
                <>
                  <div className="flex justify-between"><dt>Subtotal</dt><dd>{pesos(t.subtotal)}</dd></div>
                  <div className="flex justify-between font-semibold text-oliva"><dt>Descuento efectivo {pct}%</dt><dd>−{pesos(t.descuento)}</dd></div>
                </>
              )}
              <div className="flex justify-between text-xl font-bold"><dt>Total{hayKilos && ' estimado'}</dt><dd>{pesos(t.total)}</dd></div>
            </dl>
            <p className="mt-2 text-sm opacity-75">
              {diaConDescuento
                ? pago === 'efectivo' ? 'Hoy pagando en efectivo tenés el descuento.' : `Si pagás en efectivo hoy tenés ${NEGOCIO.descuentoEfectivo.porcentaje}% de descuento.`
                : `De miércoles a sábado pagando en efectivo tenés ${NEGOCIO.descuentoEfectivo.porcentaje}% de descuento.`}
              {hayKilos && ' Los platos por kilo se pesan al prepararlos, así que el total puede variar un poco.'}
            </p>

            <button type="submit" className={`${estilos.primario} mt-5 w-full`}>
              <IconoWhatsApp /> Enviar pedido por WhatsApp
            </button>
            <button type="button" onClick={vaciar} className="mt-3 w-full py-2 text-sm underline underline-offset-4 opacity-70">Vaciar pedido</button>
          </form>
        )}
      </dialog>
    </>
  )
}
