# 002 · Colores y sombras sueltos fuera del sistema

Canon: public-2026.11.06-1 (checksum 2ff9cedd3abd…ab78f), remoto oleg.design/unslop/mcp. Detector: unslop 1.0.3.
**Bloqueo:** ninguno. **TOUCHES-DS:** sí, `src/index.css` (@theme).

## Problema
Detector B-2/B-3/E-8 confirmados + DEC-4 (hard):
- `components/MenuDelDia.tsx:20` `border-[#6b4a2e]` y `shadow-[0_12px_30px_-12px_rgb(42_24_15/0.6)]` (la sombra no marca una capa: DEC-4).
- `components/Pedido.tsx:67` `bg-[#25d366] text-white` + sombra ad hoc; `:76` sombra ad hoc (son capas reales, pero sin token).
- `components/Viandas.tsx:86` `text-[#9b2c1d]`.
- `components/Carta.tsx:30` `hover:shadow-[…]` (ver plan 003).
Descartados en la verificación: DS-2a en `index.css:7-15` (es la fuente de los tokens), G-2 en SplitText (efecto "pop" no usado).

## Objetivo
En `@theme`: `--color-marco: #6b4a2e`, `--color-whatsapp: #25d366`, `--color-error: #9b2c1d`, `--shadow-capa: 0 8px 20px -6px rgb(42 24 15 / 0.45)`.
- Pizarrón: `border-marco`, sin sombra.
- Botón flotante y barra del pedido: `shadow-capa`; flotante `bg-whatsapp text-papel` (ícono claro de marca, sin `text-white`).
- Error: `text-error`.

## Pasos
1. Agregar los 4 tokens al bloque @theme.
2. Reemplazar los valores sueltos por `border-marco`, `bg-whatsapp`, `text-papel`, `shadow-capa`, `text-error`.
3. Quitar la sombra del pizarrón.

## Alcance
No cambiar radios ni proporciones de imágenes (aspect-*, son decisiones de encuadre).

## Verificación
`node .agents/skills/audit/scripts/detect.mjs src` sin B-2/E-8 en esos archivos; captura del pizarrón y del botón flotante.
