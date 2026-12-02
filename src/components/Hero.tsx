import { estilos } from '../estilos'
import SplitText from './reactbits/SplitText/SplitText'
import { NEGOCIO, PROMOS } from '../data'
import { promosActivas, waLink } from '../lib/logic'
import { useAhora } from '../hooks'
import { Foto, IconoWhatsApp } from './ui'

export function Hero() {
  const promo = promosActivas(PROMOS, useAhora().fecha)[0]
  return (
    <section id="inicio" className="bg-chocolate text-crema">
      {promo && (
        <a href="#promos" className="block bg-mostaza px-4 py-2.5 text-center text-sm font-semibold text-espresso">
          Ya tomamos encargos de {promo.titulo}. Mirá qué preparamos
        </a>
      )}
      <div className="mx-auto grid max-w-5xl gap-8 pb-14 md:grid-cols-2 md:items-center md:gap-10 md:px-6 md:py-16">
        <div data-hero-foto className="overflow-hidden md:order-2 md:rounded-[2rem]">
          <Foto src="/fotos/empanadas" alt="Bandeja de empanadas caseras recién horneadas" prioridad className="aspect-[4/3] w-full md:aspect-[4/5]" />
        </div>
        <div className="px-4 sm:px-6 md:px-0">
          <p data-hero-item className="font-tiza text-2xl text-mostaza">Rotisería en Villa Constitución desde hace más de {NEGOCIO.anios} años</p>
          <SplitText
            tag="h1"
            text="Comida casera como en casa"
            splitType="words"
            effect="rise"
            mask
            trigger="load"
            delay={70}
            duration={0.9}
            textAlign="left"
            className="mt-2 block text-5xl leading-[0.95] font-extrabold tracking-tight text-balance sm:text-6xl lg:text-7xl"
          />
          <p data-hero-item className="mt-5 max-w-md text-lg text-crema/85">
            Cocinamos todos los días, en familia. Pedí para hoy, encargá para tu equipo o reservá la comida de las fiestas.
          </p>
          <div data-hero-item data-hero-ctas className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={waLink(NEGOCIO.whatsapp, 'Hola! Quiero hacer un pedido.')} target="_blank" rel="noopener" className={estilos.primario}>
              <IconoWhatsApp /> Pedí por WhatsApp
            </a>
            <a href="#viandas" className={`${estilos.secundario} hover:bg-crema/10`}>Viandas para empresas</a>
          </div>
          <p data-hero-item className="mt-6 text-sm text-crema/75">
            Delivery: {NEGOCIO.zonaDelivery}. De miércoles a sábado, {NEGOCIO.descuentoEfectivo.porcentaje}% de descuento pagando en efectivo.
          </p>
        </div>
      </div>
    </section>
  )
}
