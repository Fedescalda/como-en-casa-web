# 006 · Botones sin respuesta al presionarlos

Canon: public-2026.11.06-1 (checksum 2ff9cedd3abd…ab78f), remoto oleg.design/unslop/mcp. Detector: unslop 1.0.3.
**Bloqueo:** ninguno. **TOUCHES-DS:** sí, `src/estilos.ts` (base `btn`).

## Problema
KR-10 (hard). Ningún botón responde al tocarlo (`src/estilos.ts:1`, `components/Stepper.tsx`).

## Objetivo
`active:scale-[0.96]` con `transition-[transform,background-color] duration-150` en la base `btn`, en "Agregar" y en los +/− del stepper.

## Verificación
En Playwright, `page.mouse.down()` sobre "Pedí por WhatsApp" → `transform` contiene `0.96`.
