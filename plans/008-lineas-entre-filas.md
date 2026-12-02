# 008 · Líneas entre filas del pedido

Canon: public-2026.11.06-1 (checksum 2ff9cedd3abd…ab78f), remoto oleg.design/unslop/mcp. Detector: unslop 1.0.3.
**Bloqueo:** ninguno. **TOUCHES-DS:** no.

## Problema
DEC-2 (hard). `components/Pedido.tsx` `divide-y divide-espresso/10` en la lista del pedido: las filas ya están separadas por espacio y no es una tabla densa.

## Objetivo
`space-y-1` en lugar de `divide-y`; filas con `py-2`.

## Verificación
Captura del carrito con 3 platos.
