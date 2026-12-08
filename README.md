# Rotisería Como en Casa — web

Web de la rotisería (Villa Constitución, Santa Fe). Hecha con React + Vite + TypeScript + Tailwind, con GSAP, Lenis y componentes de React Bits.

Todo lo que cambia seguido (menú del día, precios, promos, horarios) está en **`src/data/`**, separado del diseño. Para editarlo no hace falta saber programar: alcanza con cambiar un texto entre comillas o un número.

> **Cómo editar desde el celular o la compu sin instalar nada:** entrá al repositorio en GitHub, abrí el archivo, tocá el lápiz (✏️ *Edit*), cambiá lo que necesites y apretá **Commit changes**. Si la web está conectada a Vercel o Netlify (ver “Publicar”), en uno o dos minutos se actualiza sola.

---

## 1. Cambiar el menú del día

### Desde una planilla de Google (recomendado)

Se carga desde el celular y la web lo toma sola, sin tocar GitHub.

1. Subí `docs/plantilla-menu-del-dia.xlsx` a Google Drive y abrila con **Hojas de cálculo de Google** (Archivo → Guardar como Hojas de cálculo de Google).
2. **Archivo → Compartir → Publicar en la web**. Elegí la hoja **Menú** y el formato **Valores separados por comas (.csv)**. Tocá **Publicar** y copiá el link.
3. Pegá ese link en `src/data/negocio.json`, en `"menuDelDiaPlanilla"`. Esto se hace una sola vez.

Desde ahí, cada día es una fila: **Fecha** (dd/mm/aaaa), **Plato**, **Descripción** (opcional), **Precio** (solo el número), **Unidad** (kg, porción, unidad o docena) y **Foto** (opcional, se elige de la lista). La web muestra la fila con la fecha de hoy, así que se puede dejar cargada la semana entera. Si hoy no hay fila, invita a preguntar por WhatsApp. Google tarda unos 5 minutos en publicar los cambios.

### Desde el archivo (si `menuDelDiaPlanilla` está vacío)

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
- **unidad**: `"kg"` (el kg), `"porcion"` (la porción), `"unidad"` (c/u) o `"docena"` (la docena).
- **foto**: una de las que están en `public/fotos/` (sin el `-480.webp` / `-800.webp` del final). Ver “Fotos” más abajo.

## 2. Actualizar precios y la carta

Archivo: `src/data/carta.json`. Está ordenado por categoría (pastas, de olla, pollo, carnes, guarniciones, empanadas y pastas crudas). Para sumar una categoría, copiá un bloque entero. Cada plato:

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

Si la promo es de Navidad y Año Nuevo, agregale `"fiestas": true`: mientras esté activa aparece una guirnalda de luces arriba de todo y en la tarjeta, el menú dice **Fiestas** y la cinta de platos muestra lo de la promo.

`limites` son las fechas límite para encargar. Si todavía no están definidas, dejalo vacío (`"limites": []`) y el recuadro no aparece.

Para sacar una promo antes de tiempo, cambiá su `fin` a una fecha pasada o borrala.

## 4. Horarios, WhatsApp, dirección y descuento

Archivo: `src/data/negocio.json`.

- **horarios**: por día, una lista de turnos `["desde", "hasta"]` en formato 24 h. Un día cerrado queda vacío: `"domingo": []`. Con esto se arma el cartel **Abierto ahora / Cerrado** (en hora argentina).
- **whatsapp**: número completo con 549 adelante y sin espacios (`5493400446440`). **telefonoVisible** es cómo se muestra.
- **descuentoEfectivo**: el porcentaje y los días. Se muestra en el inicio, en contacto y en la consulta del pedido.
- **viandas.facturacion**: `true` si facturan, `false` si no, `null` muestra “Consultanos cómo facturamos”.
- **sitio**: el dominio de la web (`https://www.rotiseriacomoencasa.com.ar`). De acá salen el canonical, la vista previa al compartir el link, los datos para Google, `robots.txt` y `sitemap.xml`. Si cambia el dominio, se cambia solo acá.

## 5. Reseñas de Google

La franja "¿Ya nos probaste?" lleva a Google para dejar una reseña o ver todas. Los links están en `negocio.json`, en `google`.

## 6. Fotos

Van en `public/fotos/`, cada una en dos tamaños webp: `nombre-480.webp` y `nombre-800.webp`. Para convertir una foto del celular: abrí https://squoosh.app, elegí formato **WebP**, calidad ~75, y exportala una vez con 480 px de ancho y otra con 800 px. Subí las dos a `public/fotos/` y usá `"/fotos/nombre"` en el JSON.

Las fotos propias salen de los flyers y de Instagram de la rotisería. Las que no teníamos son fotos libres de Wikimedia Commons: su autor y licencia están en `src/data/creditos-fotos.json` y se muestran en una página aparte (`/creditos.html`), con un link chico al pie de la web. Si cambiás una por una propia, borrá su línea de ese archivo.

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
npm test         # tests de la lógica (horario y promos)
```

Requiere Node `^20.19.0 || >=22.12.0`.

- `src/lib/logic.ts`: lógica pura (hora argentina, abierto/cerrado, promos activas, precios) con tests en `logic.test.ts`.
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
