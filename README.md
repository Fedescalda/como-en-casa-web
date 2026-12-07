# Rotisería Como en Casa — web

Web de la rotisería (Villa Constitución, Santa Fe). Hecha con React + Vite + TypeScript + Tailwind, con GSAP, Lenis y componentes de React Bits.

Todo lo que cambia seguido (menú del día, precios, promos, horarios) está en **`src/data/`**, separado del diseño. Para editarlo no hace falta saber programar: alcanza con cambiar un texto entre comillas o un número.

> **Cómo editar desde el celular o la compu sin instalar nada:** entrá al repositorio en GitHub, abrí el archivo, tocá el lápiz (✏️ *Edit*), cambiá lo que necesites y apretá **Commit changes**. Si la web está conectada a Vercel o Netlify (ver “Publicar”), en uno o dos minutos se actualiza sola.

---

## 1. Cambiar el menú del día

Archivo: `src/data/menu-del-dia.json`

```json
{
  "fecha": "2026-12-02",
  "nombre": "Pastel de papa con queso derretido",
  "descripcion": "Carne picada bien condimentada, puré cremoso y queso gratinado arriba.",
  "precio": 18000,
  "unidad": "kg",
  "foto": "/fotos/pastel-de-papa"
}
```

- **fecha**: la de hoy, en formato año-mes-día. Si no coincide con el día, la web no muestra un plato viejo como si fuera de hoy: invita a preguntar por WhatsApp.
- **precio**: solo números, sin `$` ni puntos (`18000`).
- **unidad**: `"kg"` (se pide de a medio kilo) o `"unidad"`.
- **foto**: una de las que están en `public/fotos/` (sin el `-480.webp` / `-800.webp` del final). Ver “Fotos” más abajo.

## 2. Actualizar precios y la carta

Archivo: `src/data/carta.json`. Está ordenado por categoría (minutas, pastas, carnes, guarniciones, empanadas, postres). Cada plato:

```json
{ "id": "alitas", "nombre": "Alitas fritas", "precio": 18000, "unidad": "kg", "foto": "/fotos/alitas" }
```

- Para cambiar un precio, cambiá el número.
- Si todavía no tiene precio, poné `"precio": null`: aparece “Consultá el precio” con un link a WhatsApp.
- Para agregar un plato, copiá una línea, cambiá el `id` (sin espacios ni tildes, único) y los datos. Para sacarlo, borrá la línea (cuidado con las comas: entre platos va una coma, después del último no).
- `foto` es opcional.

## 3. Agregar o sacar una promo por fecha

Archivo: `src/data/promos.json`. Cada promo aparece **sola** desde `inicio` hasta `fin` (incluidos) y después desaparece. Mientras hay una activa, arriba de todo se ve un aviso.

Ejemplo para sumar el Día del Padre (copialo dentro de los corchetes `[ ]`, separado por una coma de la promo anterior):

```json
{
  "id": "dia-del-padre-2027",
  "titulo": "Día del Padre",
  "bajada": "Encargá el almuerzo del domingo y que papá no cocine.",
  "inicio": "2027-06-08",
  "fin": "2027-06-19",
  "limites": ["Pedidos hasta el sábado 19 de junio"],
  "items": ["Carne al horno", "Matambre", "Empanadas por docena", "Postres"],
  "foto": "/fotos/carne-al-horno",
  "mensaje": "Hola! Quiero encargar para el Día del Padre:"
}
```

`limites` son las fechas límite para encargar. Si todavía no están definidas, dejalo vacío (`"limites": []`) y el recuadro no aparece.

Para sacar una promo antes de tiempo, cambiá su `fin` a una fecha pasada o borrala.

## 4. Horarios, WhatsApp, dirección y descuento

Archivo: `src/data/negocio.json`.

- **horarios**: por día, una lista de turnos `["desde", "hasta"]` en formato 24 h. Un día cerrado queda vacío: `"domingo": []`. Con esto se arma el cartel **Abierto ahora / Cerrado** (en hora argentina).
- **whatsapp**: número completo con 549 adelante y sin espacios (`5493400446440`). **telefonoVisible** es cómo se muestra.
- **descuentoEfectivo**: el porcentaje y los días. El carrito lo descuenta solo esos días si eligen efectivo.
- **viandas.facturacion**: `true` si facturan, `false` si no, `null` muestra “Consultanos cómo facturamos”.
- **sitio**: el dominio de la web (`https://www.rotiseriacomoencasa.com.ar`). De acá salen el canonical, la vista previa al compartir el link, los datos para Google, `robots.txt` y `sitemap.xml`. Si cambia el dominio, se cambia solo acá.

## 5. Reseñas de Google

La sección "Lo que dicen en Google" muestra **sola** tu puntaje y las reseñas reales que elige Google (hasta 5, sin editar). Las trae la función `api/resenas.ts`, que corre en Vercel. Mientras no esté configurada, la sección invita a dejar una reseña.

**Costo:** Google no permite guardar las reseñas, así que cada visita que llega a esa parte de la página hace una consulta. Google regala un cupo mensual de consultas (alrededor de 1.000); pasado eso cobra unos USD 25 cada 1.000. Para una rotisería suele alcanzar el cupo gratis, pero poné el límite y la alerta del paso 4.

Para activarla (una sola vez):
1. Entrá a https://console.cloud.google.com con la cuenta de Google del negocio y creá un proyecto (por ejemplo "Como en Casa web"). Te va a pedir una tarjeta para la cuenta de facturación.
2. En **APIs y servicios → Biblioteca**, buscá **Places API (New)** y tocá **Habilitar**.
3. En **APIs y servicios → Credenciales → Crear credenciales → Clave de API**. Después, en esa clave, **Restricciones de API → Restringir clave → Places API (New)** y guardá.
4. Para no tener sorpresas:
   - En **Facturación → Presupuestos y alertas**, creá un presupuesto (por ejemplo USD 5) con aviso por mail.
   - En **APIs y servicios → Places API (New) → Cuotas**, bajá los pedidos por minuto de "Get Place" (por ejemplo a 10).
5. En Vercel: proyecto → **Settings → Environment Variables** → agregá `GOOGLE_PLACES_KEY` con la clave, para **Production**. Guardá y volvé a publicar (**Deployments → ⋯ → Redeploy**).

La clave queda solo en Vercel: nunca va en el código ni se ve en la web.

## 6. Fotos

Van en `public/fotos/`, cada una en dos tamaños webp: `nombre-480.webp` y `nombre-800.webp`. Para convertir una foto del celular: abrí https://squoosh.app, elegí formato **WebP**, calidad ~75, y exportala una vez con 480 px de ancho y otra con 800 px. Subí las dos a `public/fotos/` y usá `"/fotos/nombre"` en el JSON.

Las fotos actuales salen de los flyers y de Instagram de la rotisería.

## 7. Publicar

### Vercel (recomendado)
1. Entrá a https://vercel.com con tu cuenta de GitHub → **Add New… → Project** → elegí este repositorio.
2. Vercel detecta Vite solo (build: `npm run build`, carpeta: `dist`). Tocá **Deploy**.
3. Cada cambio que se guarde en la rama principal (`main`) se publica solo.

### Netlify
1. https://app.netlify.com → **Add new site → Import an existing project** → GitHub → este repositorio.
2. Build command: `npm run build` · Publish directory: `dist` → **Deploy**.

Para usar un dominio propio, agregalo en la configuración del proyecto en Vercel/Netlify y completá `sitio` en `negocio.json`.

---

## Para quien programe

```sh
npm install
npm run dev      # servidor local
npm run build    # chequeo de tipos + build
npm run lint     # oxlint
npm test         # tests de la lógica (horario, promos, totales)
```

Requiere Node `^20.19.0 || >=22.12.0`.

- `api/resenas.ts`: función de Vercel que trae puntaje y reseñas de Google Places (variable `GOOGLE_PLACES_KEY`), con tests en `resenas.test.ts`.
- `src/lib/logic.ts`: lógica pura (hora argentina, abierto/cerrado, promos activas, totales y descuento) con tests en `logic.test.ts`.
- `src/motion.ts`: Lenis + ScrollTrigger dentro de `gsap.matchMedia`; con `prefers-reduced-motion` no corre nada.
- `src/components/reactbits/`: SplitText y AnimatedContent traídos con el CLI de React Bits (no editar a mano).
- SEO: `vite.config.ts` genera los datos estructurados `Restaurant` desde `negocio.json`.
- `plans/`: planes de la auditoría de diseño unslop y su estado.

### Skills de agente

Las skills del repo están en `.agents/skills/` (Codex) y enlazadas en `.claude/skills/` (Claude Code). Las reglas comunes están en `AGENTS.md`. Se restauran con `npx skills install` (ver `skills-lock.json`).

| Skill | Origen |
| --- | --- |
| `find-skills` | vercel-labs/skills |
| `audit` (unslop) | 0design/unslop-skill |
| `gsap-core`, `gsap-react`, `gsap-scrolltrigger`, `gsap-timeline`, `gsap-performance` | greensock/gsap-skills |
| `cinematic-gsap-lenis-motion-system` | mengto/skills |
| `react-bits` | philotheephilix/reactbits.dev-skill |
| `frontend-design` | anthropics/skills |
| `web-design-guidelines` | vercel-labs/agent-skills |
| `ponytail`, `ponytail-review` | dietrichgebert/ponytail |
