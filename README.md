# 🧭 TraveLens

Planificador de viajes por Guatemala construido para un challenge académico que
simula una experiencia **AI-Driven SDLC** con _role-based prompting_.

App 100% local: **sin backend, sin Firebase, sin APIs externas y sin API keys**.
Todos los destinos viven en un arreglo tipado dentro del proyecto.

## ✨ Funcionalidades

- **Búsqueda de destinos** por nombre, país, región o tags.
- **Filtros** por tipo de experiencia: Todos, Cultura, Naturaleza, Playa,
  Aventura, Historia.
- **Tarjetas de destino** con imagen, descripción, mejor temporada, presupuesto
  estimado, tags y acciones (Ver detalles / Agregar al itinerario).
- **Modal de detalles** con actividades destacadas.
- **Itinerario interactivo** ("Mi itinerario"):
  - Agregar destinos evitando duplicados.
  - Eliminar destinos.
  - Contador de destinos.
  - Presupuesto total aproximado.
  - Marcar destinos como prioritarios / favoritos.
- **Diseño responsive** tipo travel app (desktop y móvil).
- **Estado vacío** claro cuando la búsqueda no arroja resultados.

## 🤖 AI-Driven SDLC · Role-Based Prompting

El código documenta (en comentarios y en una sección visible de la UI) cómo se
usaron 3 roles especializados:

- **🏗️ Architect** — estructura del proyecto, modelo de datos local
  (`src/data/destinations.ts`) y flujo de búsqueda + itinerario.
- **🎨 Frontend** — UI responsive, tarjetas, filtros, panel de itinerario y
  estados (`src/App.tsx`, `src/App.css`).
- **🔍 QA** — accesibilidad, estados vacíos, bloqueo de duplicados, eliminación,
  presupuesto, y que `npm run build` compile sin errores (`src/App.test.tsx`).

## 🛠️ Stack

Vite + React + TypeScript. Pruebas con Vitest + Testing Library + jsdom.

## 🚀 Scripts

```bash
npm install        # instala dependencias
npm run dev        # servidor de desarrollo
npm run build      # build de producción (tsc -b && vite build)
npm test           # ejecuta las pruebas (vitest run)
npm run preview    # sirve el build de producción
```

## 📁 Estructura

```
index.html
src/
  App.tsx               # componente raíz (lo importa el grader)
  App.css               # estilos responsive
  App.test.tsx          # pruebas (rol QA)
  main.tsx              # punto de entrada
  index.css             # reset base
  data/destinations.ts  # datos locales (8+ destinos)
  test/setup.ts         # setup de Testing Library
vite.config.ts          # config Vite + Vitest
```
