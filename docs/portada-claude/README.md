# Portada de Como en Casa — entrega para Claude Code

Este borrador es una referencia, no reemplaza la web ni se debe fusionar tal cual. Federico aprobó el diseño y pidió que el video de empanadas se repita automáticamente.

## Qué integrar en React

- Mantener la marca y composición de `index.html`: título «¿Qué comemos hoy?», logo, llamada a WhatsApp y acceso a la carta.
- Llevar el video al inicio real, en el marco curvo. Reproducir en silencio, en línea y en bucle; mantener el botón de pausa, el póster y la preferencia de movimiento reducido. No forzar pantalla completa ni sonido.
- Trasladar «Clásicos de la casa» y el cambio de imagen al bajar: pollo al horno, pastel de papa y viandas. Conservar fotos apaisadas y bordes redondeados. No interceptar el scroll; con movimiento reducido o sin JavaScript, mostrar las fotos junto a sus textos.
- Reutilizar los componentes/datos existentes. Conservar carrito, carta, WhatsApp, viandas, encargos y navegación; no tocar precios ni el PR #3. No mezclar Yapa Club.
- Verificar en móvil y escritorio, incluyendo pausa, bucle y navegación. Ejecutar `npm run build`, `npm run lint` y `npm test`. Aplicar las instrucciones de AGENTS.md y pedir revisión independiente antes de publicar.

## Cómo probar la referencia

`index.html` contiene la estructura de la demo; `rotiseria/editorial.css` y `rotiseria/editorial.js` tienen estilos y animación. Copiá `public/logo.webp` y las variantes de `patamuslos`, `pastel-de-papa` y `viandas` de `public/fotos` dentro de `rotiseria/`. Los dos archivos nuevos, `empanadas-horno.mp4` y `empanadas-horno-poster.webp`, van en esa misma carpeta para la referencia y se entregan a Federico por privado. No están en este repositorio público.
