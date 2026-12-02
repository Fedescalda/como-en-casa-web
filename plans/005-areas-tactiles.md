# 005 · Áreas táctiles menores a 44 px

Canon: public-2026.11.06-1 (checksum 2ff9cedd3abd…ab78f), remoto oleg.design/unslop/mcp. Detector: unslop 1.0.3.
**Bloqueo:** ninguno. **TOUCHES-DS:** no.

## Problema
KR-3 (hard). Medido en Pixel 7:
- Chips de categorías `components/Carta.tsx:14` (`py-2 text-sm` ≈ 36 px).
- Días de la semana `components/Viandas.tsx:83` (`py-2` ≈ 36 px).
- "Vaciar pedido" `components/Pedido.tsx` (`py-2`).
- "Cómo llegar" `components/Contacto.tsx:27` (link de una línea ≈ 24 px).

## Objetivo
Todos con `min-h-11` (44 px) e `inline-flex items-center`.

## Pasos
1. Chips: `flex min-h-11 items-center`.
2. Días: `flex min-h-11 items-center`.
3. Vaciar: `min-h-11`.
4. Cómo llegar: `inline-flex min-h-11 items-center`.

## Verificación
`getBoundingClientRect().height >= 44` para cada uno.
