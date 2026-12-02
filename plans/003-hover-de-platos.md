# 003 · Hover de tarjetas de platos que no hace nada al tocarlo

Canon: public-2026.11.06-1 (checksum 2ff9cedd3abd…ab78f), remoto oleg.design/unslop/mcp. Detector: unslop 1.0.3.
**Bloqueo:** ninguno. **TOUCHES-DS:** no.

## Problema
KR-21 (hard) + DEC-4 (hard). `components/Carta.tsx:30`: la tarjeta entera sube y gana sombra al pasar el mouse, pero un clic en la tarjeta no hace nada (solo el botón Agregar). La sombra no marca una capa.

## Objetivo
El pedido del dueño ("hover en las tarjetas de platos", US-001) se mantiene, pero el efecto va en la foto: `scale(1.06)` en 0,5 s ease-out dentro de un contenedor con `overflow-hidden`, sin sombra ni desplazamiento de la tarjeta.

## Pasos
1. Agregar `group` al `<li>` y quitar `transition duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[…]`.
2. Envolver la `<Foto>` en `<div className="size-20 shrink-0 overflow-hidden rounded-xl sm:size-24">` y a la foto darle `size-full transition-transform duration-500 ease-out group-hover:scale-106 motion-reduce:transition-none`.

## Verificación
Hover en escritorio: solo la foto se acerca. Sin cambios en móvil.
