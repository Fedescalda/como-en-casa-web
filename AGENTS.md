# Como en casa — instrucciones para agentes

Este repo lo trabajan Claude Code y Codex. Ambos siguen este archivo.

## Siempre
- Hablale al usuario siempre en español.
- Usá la skill **ponytail** (nivel full) en toda tarea de código: el cambio más chico que resuelve todo.
- Para revisar el trabajo del otro agente, usá **ponytail-review**.
- Antes de dar por terminado un cambio: `npm run build` y `npm run lint` sin errores.

## Stack
React + Vite + TypeScript + Tailwind CSS v4, GSAP (`@gsap/react`) y Lenis. Skills en `.agents/skills/` (ver README).

## Trabajo en equipo Claude + Codex
- Una rama por tarea; nadie reescribe commits del otro.
- Quien implementa no se aprueba solo: el otro agente revisa el diff con ponytail-review antes del merge.
