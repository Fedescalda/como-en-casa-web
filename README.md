# Como en casa — web

Proyecto base: React + Vite + TypeScript + Tailwind CSS v4, con GSAP (`gsap`, `@gsap/react`) y Lenis instalados.

## Scripts

Requiere Node `^20.19.0 || >=22.12.0`.

```sh
npm install
npm run dev      # servidor de desarrollo
npm run build    # chequeo de tipos + build de producción
npm run lint     # oxlint
npm run preview  # sirve el build
```

## Skills de agente

Las skills del repo están en `.agents/skills/` (carpeta que lee Codex), enlazadas en `.claude/skills/` para Claude Code. Las reglas comunes para ambos agentes están en `AGENTS.md` (`CLAUDE.md` lo importa) y se gestionan con el CLI de skills (`npx skills`). `skills-lock.json` fija el origen y el commit de cada una; para restaurarlas: `npx skills install`.

| Skill | Origen | Para qué |
| --- | --- | --- |
| `find-skills` | vercel-labs/skills | Buscar e instalar más skills |
| `audit` (unslop) | 0design/unslop-skill | Auditoría de diseño de interfaces ("slop"); escribe planes en `plans/` |
| `gsap-core`, `gsap-react`, `gsap-scrolltrigger`, `gsap-timeline`, `gsap-performance` | greensock/gsap-skills (oficial) | GSAP, `useGSAP`, ScrollTrigger, timelines y rendimiento |
| `cinematic-gsap-lenis-motion-system` | mengto/skills | Integración GSAP + ScrollTrigger + Lenis |
| `react-bits` | philotheephilix/reactbits.dev-skill | Traer componentes de React Bits desde su registro oficial |
| `frontend-design` | anthropics/skills | Dirección de diseño frontend |
| `ponytail`, `ponytail-review` | dietrichgebert/ponytail | Siempre activa: cambios mínimos y revisión de diffs |
| `web-design-guidelines` | vercel-labs/agent-skills | Revisión contra las Web Interface Guidelines |
