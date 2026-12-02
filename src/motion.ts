import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import type { RefObject } from 'react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/**
 * Scroll suave (Lenis sincronizado con ScrollTrigger) y animaciones de entrada.
 * Con "reducir movimiento" activado no se ejecuta nada: ni Lenis ni animaciones.
 */
export function useMotion(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const lenis = new Lenis({ lerp: 0.12, anchors: { offset: -72 } })
      lenis.on('scroll', ScrollTrigger.update)
      const tick = (t: number) => lenis.raf(t * 1000)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)

      gsap.defaults({ ease: 'power3.out', duration: 0.7 })

      // Inicio: la foto se asienta y el texto entra en orden (el título lo anima SplitText).
      gsap.from('[data-hero-foto] img', { scale: 1.08, duration: 1.4 })
      gsap.from('[data-hero-item]', { autoAlpha: 0, y: 16, stagger: 0.1, delay: 0.35 })

      // Leve parallax de la foto del inicio, solo en pantallas grandes.
      gsap.matchMedia().add('(min-width: 768px)', () => {
        gsap.to('[data-hero-foto] img', {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: { trigger: '#inicio', start: 'top top', end: 'bottom top', scrub: true },
        })
      })

      // Entradas al hacer scroll: fade + slide corto, una sola vez.
      gsap.set('[data-reveal], [data-reveal-item]', { autoAlpha: 0, y: 24 })
      ScrollTrigger.batch('[data-reveal], [data-reveal-item]', {
        start: 'top 88%',
        once: true,
        onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, stagger: 0.07, overwrite: true, clearProps: 'transform' }),
      })

      document.fonts?.ready.then(() => ScrollTrigger.refresh())

      return () => {
        gsap.ticker.remove(tick)
        lenis.destroy()
      }
    },
    { scope },
  )
}
