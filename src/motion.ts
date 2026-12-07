import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import type { RefObject } from 'react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const REVEAL = '[data-reveal], [data-reveal-item]'

/**
 * Scroll suave (Lenis sincronizado con ScrollTrigger) y animaciones de entrada.
 * Todo vive dentro de gsap.matchMedia: si la persona activa "reducir movimiento"
 * (aunque sea con la página abierta) se revierte todo y se apaga Lenis.
 */
export function useMotion(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add({ movimiento: '(prefers-reduced-motion: no-preference)', grande: '(min-width: 768px)' }, (ctx) => {
        const { movimiento, grande } = ctx.conditions as { movimiento: boolean; grande: boolean }
        if (!movimiento) return

        const lenis = new Lenis({ lerp: 0.12, anchors: { offset: -72 } })
        lenis.on('scroll', ScrollTrigger.update)
        const tick = (t: number) => lenis.raf(t * 1000)
        gsap.ticker.add(tick)
        gsap.ticker.lagSmoothing(0)

        // Inicio: la foto se asienta y el texto entra en orden .
        gsap.from('[data-palabra]', { yPercent: 110, stagger: 0.09, duration: 1, ease: 'power4.out', delay: 0.1 })
        gsap.from('[data-hero-foto]', { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.3, ease: 'power4.inOut', clearProps: 'clipPath' })
        gsap.from('[data-hero-foto] img', { scale: 1.2, duration: 1.6, ease: 'power3.out' })
        gsap.from('[data-hero-item]', { opacity: 0, y: 16, stagger: 0.1, delay: 0.45, duration: 0.6, ease: 'power3.out' })

        // Títulos de sección: suben desde su máscara; la línea de abajo se dibuja de izquierda a derecha.
        gsap.set('[data-titulo]', { yPercent: 105 })
        ScrollTrigger.batch('[data-titulo]', {
          start: 'top 92%', once: true,
          onEnter: (els) => gsap.to(els, { yPercent: 0, duration: 1, ease: 'power4.out', stagger: 0.1 }),
        })
        gsap.set('[data-linea]', { scaleX: 0 })
        ScrollTrigger.batch('[data-linea]', {
          start: 'top 95%', once: true,
          onEnter: (els) => gsap.to(els, { scaleX: 1, duration: 1.2, ease: 'power3.inOut', delay: 0.15 }),
        })

        // Fotos grandes: se descubren de abajo hacia arriba mientras la imagen se asienta.
        gsap.utils.toArray<HTMLElement>('[data-revela-foto]').forEach((caja) => {
          gsap.timeline({ scrollTrigger: { trigger: caja, start: 'top 85%', once: true } })
            .from(caja, { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.1, ease: 'power4.inOut', clearProps: 'clipPath' })
            .from(caja.querySelector('img'), { scale: 1.18, duration: 1.4, ease: 'power3.out' }, 0)
        })

        // Cinta de platos: se desliza sola y acelera un poco con el scroll.
        const cinta = gsap.to('[data-cinta]', { xPercent: -50, duration: 45, ease: 'none', repeat: -1 })
        ScrollTrigger.create({
          trigger: '[data-cinta]',
          onUpdate: (st) => {
            gsap.to(cinta, { timeScale: 1 + Math.min(Math.abs(st.getVelocity()) / 300, 4), duration: 0.2, overwrite: true })
            gsap.to(cinta, { timeScale: 1, duration: 1, delay: 0.2 })
          },
        })

        // Leve parallax de la foto del inicio, solo en pantallas grandes.
        if (grande)
          gsap.to('[data-hero-foto] img', {
            yPercent: 8,
            ease: 'none',
            scrollTrigger: { trigger: '#inicio', start: 'top top', end: 'bottom top', scrub: true },
          })

        // Clásicos de la casa: en pantallas grandes la foto queda fija y cambia con cada texto.
        if (grande) {
          const cocina = document.querySelector('#cocina')
          const tomas = gsap.utils.toArray<HTMLElement>('[data-toma]')
          gsap.set(cocina, { attr: { 'data-galeria': '' } })
          const mostrarToma = (i: number) =>
            tomas.forEach((t, j) => {
              t.classList.toggle('opacity-0', i !== j)
              t.classList.toggle('scale-104', i !== j)
            })
          // Se muestra la foto del último texto cuyo borde superior pasó la mitad de la pantalla.
          const capitulos = gsap.utils.toArray<HTMLElement>('[data-capitulo]')
          ScrollTrigger.create({
            trigger: cocina,
            onUpdate: () =>
              mostrarToma(Math.max(0, capitulos.findLastIndex((c) => c.getBoundingClientRect().top <= innerHeight / 2))),
          })
        }

        // Entradas al hacer scroll: solo opacidad + slide corto (sin visibility:hidden, así Tab sigue llegando).
        const mostrar = (els: Element[]) =>
          gsap.to(els, { opacity: 1, y: 0, stagger: 0.07, duration: 0.6, ease: 'power3.out', overwrite: true, clearProps: 'transform' })
        gsap.set(REVEAL, { opacity: 0, y: 24 })
        ScrollTrigger.batch(REVEAL, { start: 'top 88%', once: true, onEnter: mostrar })

        // Si algo recibe foco antes de entrar en pantalla, se muestra al instante.
        const alFoco = (e: FocusEvent) => {
          const el = (e.target as Element).closest?.(REVEAL)
          if (el) gsap.set(el, { opacity: 1, y: 0 })
        }
        document.addEventListener('focusin', alFoco)

        document.fonts?.ready.then(() => ScrollTrigger.refresh())

        return () => {
          document.removeEventListener('focusin', alFoco)
          gsap.ticker.remove(tick)
          lenis.destroy()
        }
      })
    },
    { scope },
  )
}
