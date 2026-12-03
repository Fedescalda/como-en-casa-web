# 007 · Suavizado global, cifras tabulares y etiqueta sobre el título

Canon: public-2026.11.06-1 (checksum 2ff9cedd3abd…ab78f), remoto oleg.design/unslop/mcp. Detector: unslop 1.0.3.
**Bloqueo:** ninguno. **TOUCHES-DS:** sí, `src/index.css`.

## Problema
- KR-8 (hard): `src/index.css` aplica `antialiased` a todo el body.
- TY-1 (hard): `tabular-nums` en texto corrido (precios en Carta, Pedido, Header, Contacto).
- DEC-7 (hard): `components/Hero.tsx:28` línea manuscrita sobre el h1, única en la web (etiqueta sobre título que no es sistema).
- KR-7: párrafos sin `text-wrap: pretty` global.

## Objetivo
1. `body` sin `antialiased`; `antialiased` solo en las secciones de texto claro sobre fondo oscuro (`bg-chocolate`, pizarrón, header).
2. Quitar todos los `tabular-nums` (el ancho del stepper ya está fijo con `min-w-14`, no hay saltos).
3. Pasar el dato "más de 15 años" al párrafo del inicio y borrar la línea manuscrita de arriba del h1.
4. `p { text-wrap: pretty }` en la capa base.

## Verificación
Captura del inicio; `grep -r tabular-nums src --include=*.tsx | grep -v reactbits` vacío.
