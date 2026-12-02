# 004 · Dominio de ejemplo en canonical, og:image y JSON-LD

Canon: public-2026.11.06-1 (checksum 2ff9cedd3abd…ab78f), remoto oleg.design/unslop/mcp. Detector: unslop 1.0.3.
**Bloqueo:** ninguno. **TOUCHES-DS:** no.

## Problema
XP-33 (hard). `src/data/negocio.json` → `"sitio": "https://comoencasa.example"`. `vite.config.ts` lo inyecta en `<link rel="canonical">`, `og:image` y el JSON-LD (`url`, `image`, `hasMenu`). Google recibiría un dominio que no existe.

## Objetivo
`"sitio": ""` hasta tener dominio. Con `sitio` vacío el plugin quita la línea canonical, usa `/og.jpg` relativo y omite `url`/`hasMenu` del JSON-LD.

## Pasos
1. `negocio.json`: `"sitio": ""`.
2. En `seoLocal()`: si `!negocio.sitio`, borrar la línea que contiene `rel="canonical"` y reemplazar `%SITIO%` por cadena vacía; no incluir `url` ni `hasMenu`.
3. README: paso "cuando tengas dominio, completá `sitio`".

## Verificación
`npm run build` y `grep -c example dist/index.html` = 0.
