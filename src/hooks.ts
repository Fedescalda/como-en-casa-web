import { useEffect, useState } from 'react'
import { ahoraAR } from './lib/logic'

/** Hora argentina, actualizada cada minuto (para el cartel Abierto/Cerrado). */
export function useAhora() {
  const [ahora, setAhora] = useState(ahoraAR)
  useEffect(() => {
    const t = setInterval(() => setAhora(ahoraAR()), 60_000)
    return () => clearInterval(t)
  }, [])
  return ahora
}
