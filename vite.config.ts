import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import creditos from './src/data/creditos-fotos.json' with { type: 'json' }
import negocio from './src/data/negocio.json' with { type: 'json' }

const DIAS = { lunes: 'Mo', martes: 'Tu', miercoles: 'We', jueves: 'Th', viernes: 'Fr', sabado: 'Sa', domingo: 'Su' }

// Datos estructurados de restaurante (SEO local), armados desde negocio.json
function seoLocal(): Plugin {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: negocio.nombre,
    description: 'Rotisería en Villa Constitución: comida casera, menú del día, viandas para empresas y encargos para fiestas.',
    servesCuisine: ['Comida casera', 'Rotisería', 'Comida argentina'],
    telephone: `+${negocio.whatsapp}`,
    ...(negocio.sitio && { url: negocio.sitio, hasMenu: `${negocio.sitio}/#carta` }),
    image: `${negocio.sitio}/og.jpg`,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: negocio.direccion,
      addressLocality: negocio.ciudad,
      addressRegion: negocio.provincia,
      addressCountry: 'AR',
    },
    areaServed: negocio.ciudad,
    sameAs: [`https://www.instagram.com/${negocio.instagram}/`],
    openingHours: Object.entries(negocio.horarios).flatMap(([dia, turnos]) =>
      turnos.map(([desde, hasta]) => `${DIAS[dia as keyof typeof DIAS]} ${desde}-${hasta}`),
    ),
  }
  return {
    name: 'seo-local',
    // robots.txt y sitemap.xml salen del mismo `sitio` de negocio.json
    generateBundle() {
      if (!negocio.sitio) return
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n\nSitemap: ${negocio.sitio}/sitemap.xml\n` })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${negocio.sitio}/</loc></url>\n</urlset>\n`,
      })
    },
    transformIndexHtml: (html) =>
      html
        // sin dominio todavía: no publicar un canonical falso
        .replace(negocio.sitio ? '' : /\s*<link rel="canonical"[^>]*>/, '')
        .replaceAll('%SITIO%', negocio.sitio)
        .replace('</head>', `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>\n</head>`),
  }
}

// creditos.html: autor y licencia de las fotos libres, en una página aparte (lo exige la licencia CC BY).
function creditosFotos(): Plugin {
  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`)
  const items = creditos
    .map((c) => `<li>${esc(c.plato)}: <a href="${esc(c.url)}">${esc(c.autor)}</a>, ${esc(c.licencia)}, vía Wikimedia Commons.</li>`)
    .join('\n')
  const html = `<!doctype html>
<html lang="es"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>Créditos de fotos · ${esc(negocio.nombre)}</title>
<style>body{margin:0;padding:2rem 1rem;background:#fff8ec;color:#2a180f;font:16px/1.6 system-ui,sans-serif}main{max-width:48rem;margin:auto}a{color:#45291c}li{margin:.3rem 0}</style>
</head><body><main><p><a href="/">← Volver a ${esc(negocio.nombre)}</a></p><h1>Créditos de fotos</h1>
<p>Algunas fotos de la carta son ilustrativas y vienen de Wikimedia Commons:</p><ul>${items}</ul></main></body></html>
`
  return {
    name: 'creditos-fotos',
    // En desarrollo se sirve igual, así el link del pie también anda con npm run dev.
    configureServer(server) {
      server.middlewares.use('/creditos.html', (_req, res) => res.setHeader('Content-Type', 'text/html; charset=utf-8').end(html))
    },
    generateBundle() {
      if (creditos.length) this.emitFile({ type: 'asset', fileName: 'creditos.html', source: html })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), seoLocal(), creditosFotos()],
})
