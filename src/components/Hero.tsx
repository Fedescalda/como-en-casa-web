import { useEffect, useRef, useState } from 'react'
import { estilos } from '../estilos'
import { NEGOCIO, PROMOS } from '../data'
import { promosActivas, waLink } from '../lib/logic'
import { useAhora } from '../hooks'
import { Foto, IconoWhatsApp } from './ui'

// El video del horno aparece solo si existe src/assets/empanadas-horno.mp4; si no, queda la foto.
const VIDEO = Object.values(
  import.meta.glob<string>('../assets/empanadas-horno.mp4', { eager: true, query: '?url', import: 'default' }),
)[0]

function VideoHorno() {
  const ref = useRef<HTMLVideoElement>(null)
  const [estado, setEstado] = useState<'pausa' | 'play' | 'error'>('pausa')
  const [visto, setVisto] = useState(false)
  const pausadoAMano = useRef(false)
  // Se reproduce solo mientras está a la vista (así no se descarga si nadie lo ve) y nunca con movimiento reducido.
  useEffect(() => {
    const quieto = matchMedia('(prefers-reduced-motion: reduce)')
    const v = ref.current!
    let visible = false
    const actualizar = () => (visible && !quieto.matches && !pausadoAMano.current ? v.play().catch(() => {}) : v.pause())
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; actualizar() })
    io.observe(v)
    quieto.addEventListener('change', actualizar)
    return () => { io.disconnect(); quieto.removeEventListener('change', actualizar) }
  }, [])
  if (estado === 'error') return null
  return (
    <>
      <video
        ref={ref}
        id="video-horno"
        src={VIDEO}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        onPlaying={() => { setEstado('play'); setVisto(true) }}
        onPause={() => setEstado('pausa')}
        onError={() => setEstado('error')}
        className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${visto ? 'opacity-100' : 'opacity-0'}`}
      />
      <button
        type="button"
        aria-controls="video-horno"
        onClick={() => {
          const v = ref.current!
          pausadoAMano.current = !v.paused
          if (v.paused) v.play().catch(() => {})
          else v.pause()
        }}
        className="absolute right-3 bottom-3 min-h-11 rounded-full border border-crema/60 bg-espresso/90 px-4 text-sm font-semibold"
      >
        {estado === 'play' ? 'Pausar video' : 'Ver video'}
      </button>
    </>
  )
}

export function Hero() {
  const promo = promosActivas(PROMOS, useAhora().fecha)[0]
  return (
    <section id="inicio" className="bg-chocolate antialiased text-crema">
      {promo && (
        <a href="#promos" className="block bg-mostaza px-4 py-2.5 text-center text-sm font-semibold text-espresso">
          Ya tomamos encargos de {promo.titulo}. <span className="underline underline-offset-2">Mirá qué preparamos →</span>
        </a>
      )}
      <div className="mx-auto grid max-w-5xl gap-8 px-4 pt-8 pb-14 sm:px-6 md:grid-cols-[1.15fr_1fr] md:items-center md:gap-12 md:py-16">
        <div>
          <p data-hero-item className={estilos.antetitulo}>Comida casera · Villa Constitución</p>
          <h1 data-hero-item className="mt-3 max-w-[8ch] font-serif text-[clamp(3.6rem,13vw,6.5rem)] leading-[0.9] tracking-[-0.05em] text-balance">
            ¿Qué comemos <em className="text-mostaza">hoy?</em>
          </h1>
          <p data-hero-item className="mt-5 max-w-md text-lg text-crema/85">
            Empanadas doradas, pollo al horno y platos de los que dan ganas de repetir. Hace más de {NEGOCIO.anios} años que cocinamos en familia.
          </p>
          <div data-hero-item className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={waLink(NEGOCIO.whatsapp, 'Hola! Quiero hacer un pedido.')} target="_blank" rel="noopener" data-hero-ctas className={estilos.primario}>
              <IconoWhatsApp /> Pedí por WhatsApp
            </a>
            <a href="#viandas" className={`${estilos.secundario} hover:bg-crema/10`}>Viandas para empresas</a>
            <a href="#cocina" className="inline-flex min-h-12 items-center justify-center font-semibold underline underline-offset-4 hover:text-mostaza">Mirá qué cocinamos</a>
          </div>
          <p data-hero-item className="mt-6 text-sm text-crema/75">
            Delivery: {NEGOCIO.zonaDelivery}. De miércoles a sábado, {NEGOCIO.descuentoEfectivo.porcentaje}% de descuento pagando en efectivo.
          </p>
        </div>
        <figure>
          <div data-hero-foto className="relative aspect-[1.35/1] overflow-hidden rounded-t-[42%_27%] rounded-b-md bg-marco md:aspect-[1.1/1]">
            <Foto src="/fotos/empanadas" alt="Empanadas doradas en la bandeja del horno" prioridad className="size-full" />
            {VIDEO && <VideoHorno />}
          </div>
          <figcaption className={`${estilos.antetitulo} flex justify-between gap-4 border-b border-crema/25 py-3 text-mostaza/90`}>
            <span>De nuestro horno</span><span>Empanadas caseras</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
