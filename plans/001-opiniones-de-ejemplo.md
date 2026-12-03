# 001 · Reseñas de ejemplo visibles en producción

Canon: public-2026.11.06-1 (checksum 2ff9cedd3abd…ab78f), remoto oleg.design/unslop/mcp. Detector: unslop 1.0.3.
**Bloqueo:** ninguno. **TOUCHES-DS:** no.

## Problema
XP-33 (hard, judgement) y DEC-5 (soft, judgement). `src/data/opiniones.json` trae 3 reseñas con el texto "Reemplazá este texto por una reseña real copiada de Google." y nombre "Reseña de ejemplo". `src/components/Opiniones.tsx:9-16` las muestra tal cual: texto de servicio y prueba social inventada en la web pública.

## Objetivo
- `opiniones.json` arranca como `[]`.
- Si la lista está vacía, la sección muestra solo una invitación y los dos botones (Dejá tu reseña / Ver todas en Google). Con reseñas reales, se ven las tarjetas como hoy.

## Convención del repo
Datos editables en `src/data/*.json`, leídos desde `src/data.ts`.

## Pasos
1. Reemplazar el contenido de `src/data/opiniones.json` por `[]`.
2. En `src/data.ts`, tipar: `export const OPINIONES = opiniones as { nombre: string; estrellas: number; texto: string }[]`.
3. En `Opiniones.tsx`: si `OPINIONES.length === 0`, renderizar un `<p>` "¿Ya nos probaste? Contanos qué te pareció en Google." en lugar de la `<ul>`.
4. Documentar en el README cómo pegar reseñas reales (nombre, estrellas, texto).

## Alcance
No tocar estilos de las tarjetas.

## Verificación
`npm run build`; captura móvil de #opiniones sin reseñas; agregar una reseña de prueba localmente y ver la tarjeta.
