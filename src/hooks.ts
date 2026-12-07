import { useEffect, useState } from 'react'
import { PROMOS } from './data'
import { ahoraAR, promosActivas } from './lib/logic'

/** Hora argentina, actualizada al empezar cada minuto (cartel Abierto/Cerrado, descuento del día). */
export function useAhora() {
  const [ahora, setAhora] = useState(ahoraAR)
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>
    const tick = () => {
      setAhora(ahoraAR())
      t = setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50)
    }
    t = setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50)
    return () => clearTimeout(t)
  }, [])
  return ahora
}

/** La promo de las fiestas activa hoy (con "fiestas": true en promos.json), si hay. */
export function useFiestas() {
  return promosActivas(PROMOS, useAhora().fecha).find((p) => 'fiestas' in p && p.fiestas)
}
