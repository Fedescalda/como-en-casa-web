import { useEffect, useState } from 'react'
import { ahoraAR } from './lib/logic'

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
