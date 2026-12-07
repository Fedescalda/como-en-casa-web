import { estilos } from '../estilos'
import { NEGOCIO, PROMOS } from '../data'
import { promosActivas, waLink } from '../lib/logic'
import { useAhora, useFiestas } from '../hooks'
import { Descuento } from './Descuento'
import { Guirnalda } from './Guirnalda'
import { Foto, IconoWhatsApp } from './ui'

export function Hero() {
  const promo = promosActivas(PROMOS, useAhora().fecha)[0]
  const fiestas = useFiestas()
  return (
    <section id="inicio" className="bg-chocolate antialiased text-crema">
      {promo && (
        <a href="#promos" className="block bg-mostaza px-4 py-2.5 text-center text-sm font-semibold text-espresso">
          Ya tomamos encargos de {promo.titulo}. <span className="underline underline-offset-2">Mirá qué preparamos →</span>
        </a>
      )}
      {fiestas && <Guirnalda />}
      <div className="mx-auto grid max-w-5xl gap-8 px-4 pt-8 pb-14 sm:px-6 md:grid-cols-[1.15fr_1fr] md:items-center md:gap-12 md:py-16">
        <div>
          <p data-hero-item className={estilos.antetitulo}>Comida casera · Villa Constitución</p>
          <h1 aria-label="¿Qué comemos hoy?" className="mt-3 max-w-[8ch] font-serif text-[clamp(3.6rem,13vw,6.5rem)] leading-[0.95] tracking-[-0.05em]">
            {/* Cada palabra en su máscara: motion.ts las hace subir en orden. */}
            {['¿Qué', 'comemos', 'hoy?'].map((w, i) => (
              <span key={w} aria-hidden="true" className="inline-block overflow-hidden pr-[0.12em] pb-[0.1em] align-bottom">
                <span data-palabra className={`inline-block ${i === 2 ? 'text-mostaza italic' : ''}`}>{w}</span>
              </span>
            ))}
          </h1>
          <p data-hero-item className="mt-5 max-w-md text-lg text-crema/85">
            Empanadas doradas, pollo al horno y platos de los que dan ganas de repetir. Hace más de {NEGOCIO.anios} años que cocinamos en familia.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={waLink(NEGOCIO.whatsapp, 'Hola! Quiero hacer un pedido.')} target="_blank" rel="noopener" data-hero-ctas className={estilos.primario}>
              <IconoWhatsApp /> Pedí por WhatsApp
            </a>
            <a href="#viandas" className={`${estilos.secundario} hover:bg-crema/10`}>Viandas para empresas</a>
            <a href="#menu-del-dia" className="inline-flex min-h-12 items-center justify-center font-semibold underline underline-offset-4 hover:text-mostaza">Ver el menú de hoy</a>
          </div>
          <div data-hero-item className="mt-8 max-w-md">
            <Descuento oscuro />
            <p className="mt-3 text-sm text-crema/75">Delivery: {NEGOCIO.zonaDelivery}.</p>
          </div>
        </div>
        <figure>
          <div data-hero-foto className="aspect-[1.35/1] overflow-hidden rounded-t-[42%_27%] rounded-b-md bg-marco md:aspect-[1.1/1]">
            <Foto src="/fotos/empanadas" alt="Empanadas doradas en la bandeja del horno" prioridad className="size-full" />
          </div>
          <figcaption className={`${estilos.antetitulo} flex justify-between gap-4 border-b border-crema/25 py-3 text-mostaza/90`}>
            <span>De nuestro horno</span><span>Empanadas caseras</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
