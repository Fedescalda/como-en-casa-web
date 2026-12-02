import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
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
    transformIndexHtml: (html) =>
      html
        // sin dominio todavía: no publicar un canonical falso
        .replace(negocio.sitio ? '' : /\s*<link rel="canonical"[^>]*>/, '')
        .replaceAll('%SITIO%', negocio.sitio)
        .replace('</head>', `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>\n</head>`),
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), seoLocal()],
})
