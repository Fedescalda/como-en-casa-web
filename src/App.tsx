import { useRef } from 'react'
import { CartProvider } from './cart'
import { Carta } from './components/Carta'
import { Cinta } from './components/Cinta'
import { Cocina } from './components/Cocina'
import { Contacto } from './components/Contacto'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Historia } from './components/Historia'
import { MenuDelDia } from './components/MenuDelDia'
import { Opiniones } from './components/Opiniones'
import { Pedido } from './components/Pedido'
import { Promos } from './components/Promos'
import { Viandas } from './components/Viandas'
import { useMotion } from './motion'

export default function App() {
  const scope = useRef<HTMLDivElement>(null)
  useMotion(scope)
  return (
    <CartProvider>
      <div ref={scope}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-crema focus:px-4 focus:py-2">
        Saltar al contenido
      </a>
      <Header />
      <main id="main">
        <Hero />
        <MenuDelDia />
        <Viandas />
        <Cinta />
        <Cocina />
        <Carta />
        <Promos />
        <Historia />
        <Opiniones />
        <Contacto />
      </main>
      <Pedido />
      </div>
    </CartProvider>
  )
}
