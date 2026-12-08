import { useEffect, useState } from 'react'
import { MENU_DEL_DIA, NEGOCIO, PROMOS, type Plato } from './data'
import { ahoraAR, menuDePlanilla, promosActivas } from './lib/logic'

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

/**
 * Menú del día de hoy; null si hoy no hay; undefined mientras se lee la planilla.
 * Si negocio.json tiene `menuDelDiaPlanilla` (la planilla de Google publicada como CSV) sale de ahí;
 * si no, de menu-del-dia.json.
 */
export function useMenuDelDia(): Plato | null | undefined {
  const { fecha } = useAhora()
  const url = NEGOCIO.menuDelDiaPlanilla
  const [csv, setCsv] = useState<string>()
  useEffect(() => {
    if (!url) return
    const leer = () =>
      fetch(url, { cache: 'no-store' })
        .then((r) => (r.ok ? r.text() : ''))
        .then(setCsv, () => setCsv(''))
    leer()
    // Si la pestaña quedó abierta desde temprano, al volver a ella se lee de nuevo.
    const alVolver = () => document.visibilityState === 'visible' && leer()
    document.addEventListener('visibilitychange', alVolver)
    return () => document.removeEventListener('visibilitychange', alVolver)
  }, [url, fecha])
  if (!url) return MENU_DEL_DIA.fecha === fecha ? MENU_DEL_DIA : null
  if (csv === undefined) return undefined
  const m = menuDePlanilla(csv, fecha)
  return m && { id: 'menu-del-dia', ...m }
}
