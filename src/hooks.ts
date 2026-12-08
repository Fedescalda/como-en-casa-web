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
 * Menú del día de hoy, o null si todavía no está cargado.
 * Si negocio.json tiene `menuDelDiaPlanilla` (la planilla de Google publicada como CSV) sale de ahí;
 * si no, de menu-del-dia.json.
 */
export function useMenuDelDia(): Plato | null {
  const { fecha } = useAhora()
  const url = NEGOCIO.menuDelDiaPlanilla
  const [csv, setCsv] = useState('')
  useEffect(() => {
    if (!url) return
    fetch(url, { cache: 'no-store' })
      .then((r) => (r.ok ? r.text() : ''))
      .then(setCsv, () => setCsv(''))
  }, [url, fecha])
  if (!url) return MENU_DEL_DIA.fecha === fecha ? MENU_DEL_DIA : null
  const m = menuDePlanilla(csv, fecha)
  return m && { id: 'menu-del-dia', ...m }
}
