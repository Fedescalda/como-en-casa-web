import { estilos } from '../estilos'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useCart } from '../cart-context'
import { NEGOCIO } from '../data'
import { useAhora } from '../hooks'
import { diasTexto, waLink, type Dia } from '../lib/logic'
import { IconoWhatsApp } from './ui'

/** Botón flotante de WhatsApp + barra del pedido + hoja con el carrito. */
export function Pedido() {
  const { items, alternar, abierto, setAbierto, vaciar } = useCart()
  const dialog = useRef<HTMLDialogElement>(null)
  // Al quitar un plato su botón desaparece: el foco vuelve a la cruz de cerrar.
  const cerrar = useRef<HTMLButtonElement>(null)
  const { dia } = useAhora()
  const [entrega, setEntrega] = useState<'delivery' | 'retiro'>('delivery')
  const [pago, setPago] = useState<'efectivo' | 'transferencia'>('efectivo')

  const diaConDescuento = NEGOCIO.descuentoEfectivo.dias.includes(dia as Dia)
  const pct = diaConDescuento && pago === 'efectivo' ? NEGOCIO.descuentoEfectivo.porcentaje : 0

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
      'Hola! Quiero consultar por este pedido:',
      ...items.map((p) => `- ${p.nombre}`),
      '',
      `Nombre: ${f.get('nombre')}`,
      entrega === 'delivery' ? `Delivery a: ${f.get('direccion')}` : 'Retiro en el local',
      `Pago: ${pago === 'efectivo' ? `Efectivo${pct ? ` (${pct}% de descuento)` : ''}` : 'Transferencia'}`,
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
        className={`fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 grid size-14 place-items-center rounded-full bg-whatsapp text-espresso shadow-capa transition duration-300 hover:scale-105 ${ctaVisible ? 'pointer-events-none translate-y-4 opacity-0' : ''}`}
      >
        <IconoWhatsApp className="size-7" />
      </a>

      {items.length > 0 && (
        <button
          type="button"
          onClick={() => setAbierto(true)}
          className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-4 right-22 z-40 flex min-h-14 items-center justify-between rounded-full bg-espresso px-5 font-semibold text-crema antialiased shadow-capa sm:right-auto sm:min-w-80`}
        >
          <span>Ver pedido</span>
          <span className="grid min-w-7 place-items-center rounded-full bg-caramelo px-2 text-espresso">{items.length}</span>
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
          <button ref={cerrar} type="button" onClick={() => setAbierto(false)} className="grid size-11 place-items-center rounded-full text-2xl hover:bg-espresso/10" aria-label="Cerrar">×</button>
        </div>

        {items.length === 0 ? (
          <div className="px-5 pb-8">
            <p className="opacity-80">Todavía no agregaste nada. Elegí platos del menú del día o de la carta.</p>
            <a href="#carta" onClick={() => setAbierto(false)} className={`${estilos.oscuro} mt-5 w-full`}>Ver la carta</a>
          </div>
        ) : (
          <form onSubmit={enviar} className="px-5 pb-6">
            <ul className="space-y-1">
              {items.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-2 border-b border-espresso/10 py-2">
                  <p className="font-semibold">{p.nombre}</p>
                  <button type="button" onClick={() => { alternar(p); cerrar.current?.focus() }} className="min-h-11 shrink-0 px-2 text-sm underline underline-offset-4 opacity-70">
                    Quitar <span className="sr-only">{p.nombre}</span>
                  </button>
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

            <p className="mt-5 rounded-lg bg-papel p-4 text-sm">
              Como vendemos por peso, por WhatsApp vemos cuánto querés y te pasamos el precio final.{' '}
              {diaConDescuento
                ? pago === 'efectivo' ? 'Hoy pagando en efectivo tenés el descuento.' : `Si pagás en efectivo hoy tenés ${NEGOCIO.descuentoEfectivo.porcentaje}% de descuento.`
                : `Pagando en efectivo en el local, ${diasTexto(NEGOCIO.descuentoEfectivo.dias as Dia[])}, tenés ${NEGOCIO.descuentoEfectivo.porcentaje}% de descuento.`}
            </p>

            <button type="submit" className={`${estilos.primario} mt-5 w-full`}>
              <IconoWhatsApp /> Enviar consulta por WhatsApp
            </button>
            <button type="button" onClick={() => { vaciar(); cerrar.current?.focus() }} className="mt-3 min-h-11 w-full text-sm underline underline-offset-4 opacity-70">Vaciar pedido</button>
          </form>
        )}
      </dialog>
    </>
  )
}
