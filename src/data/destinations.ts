/**
 * ============================================================================
 *  AI-Driven SDLC · ROLE: ARCHITECT
 * ----------------------------------------------------------------------------
 *  El Architect define el modelo de datos local de la aplicación. No se usa
 *  backend, Firebase, APIs externas ni API keys: todos los destinos viven en
 *  este arreglo tipado. Las imágenes se generan como Data-URI SVG locales para
 *  garantizar que la app funcione 100% offline y compile sin recursos externos.
 * ============================================================================
 */

export type ExperienceTag =
  | 'Cultura'
  | 'Naturaleza'
  | 'Playa'
  | 'Aventura'
  | 'Historia'

export interface Destination {
  id: string
  name: string
  country: string
  region: string
  image: string
  description: string
  tags: ExperienceTag[]
  bestSeason: string
  estimatedBudget: number // en USD, presupuesto aproximado por persona
  activities: string[]
}

/**
 * Genera una imagen SVG local (Data-URI) con un degradado y el nombre del
 * destino. Evita depender de archivos binarios o servicios externos.
 */
function localImage(label: string, from: string, to: string): string {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${from}"/>
          <stop offset="100%" stop-color="${to}"/>
        </linearGradient>
      </defs>
      <rect width="600" height="400" fill="url(#g)"/>
      <text x="50%" y="50%" fill="rgba(255,255,255,0.95)" font-family="system-ui, sans-serif"
            font-size="38" font-weight="700" text-anchor="middle" dominant-baseline="middle">
        ${label}
      </text>
    </svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`
}

export const destinations: Destination[] = [
  {
    id: 'antigua-guatemala',
    name: 'Antigua Guatemala',
    country: 'Guatemala',
    region: 'Sacatepéquez',
    image: localImage('Antigua Guatemala', '#7c3aed', '#db2777'),
    description:
      'Ciudad colonial Patrimonio de la Humanidad, famosa por sus calles empedradas, ruinas barrocas y el Volcán de Agua de fondo.',
    tags: ['Cultura', 'Historia'],
    bestSeason: 'Noviembre - Abril',
    estimatedBudget: 280,
    activities: ['Tour de iglesias coloniales', 'Café de origen', 'Mercado de artesanías'],
  },
  {
    id: 'lago-atitlan',
    name: 'Lago de Atitlán',
    country: 'Guatemala',
    region: 'Sololá',
    image: localImage('Lago de Atitlán', '#0ea5e9', '#2563eb'),
    description:
      'Un lago volcánico rodeado de tres volcanes y pueblos mayas tradicionales accesibles en lancha.',
    tags: ['Naturaleza', 'Cultura'],
    bestSeason: 'Noviembre - Marzo',
    estimatedBudget: 320,
    activities: ['Kayak en el lago', 'Visita a San Juan La Laguna', 'Senderismo'],
  },
  {
    id: 'tikal',
    name: 'Tikal',
    country: 'Guatemala',
    region: 'Petén',
    image: localImage('Tikal', '#16a34a', '#065f46'),
    description:
      'La gran ciudad maya en plena selva del Petén, con templos piramidales que sobresalen del dosel arbóreo.',
    tags: ['Historia', 'Naturaleza', 'Aventura'],
    bestSeason: 'Diciembre - Abril',
    estimatedBudget: 450,
    activities: ['Tour arqueológico al amanecer', 'Avistamiento de aves', 'Templo IV'],
  },
  {
    id: 'semuc-champey',
    name: 'Semuc Champey',
    country: 'Guatemala',
    region: 'Alta Verapaz',
    image: localImage('Semuc Champey', '#22c55e', '#0d9488'),
    description:
      'Piscinas naturales turquesa escalonadas sobre un puente de piedra caliza, en medio de la selva tropical.',
    tags: ['Naturaleza', 'Aventura'],
    bestSeason: 'Enero - Abril',
    estimatedBudget: 260,
    activities: ['Baño en pozas naturales', 'Cuevas de Kanba', 'Tubing en el río Cahabón'],
  },
  {
    id: 'quetzaltenango',
    name: 'Quetzaltenango',
    country: 'Guatemala',
    region: 'Quetzaltenango',
    image: localImage('Quetzaltenango', '#f59e0b', '#b45309'),
    description:
      'Conocida como Xela, segunda ciudad del país, puerta de entrada a volcanes, aguas termales y cultura k’iche’.',
    tags: ['Cultura', 'Aventura'],
    bestSeason: 'Octubre - Marzo',
    estimatedBudget: 240,
    activities: ['Ascenso al Volcán Santa María', 'Aguas termales Fuentes Georginas', 'Mercado La Democracia'],
  },
  {
    id: 'rio-dulce',
    name: 'Río Dulce',
    country: 'Guatemala',
    region: 'Izabal',
    image: localImage('Río Dulce', '#06b6d4', '#0369a1'),
    description:
      'Un cañón fluvial que conecta el lago de Izabal con el Caribe, rodeado de manglares, garzas y aguas termales.',
    tags: ['Naturaleza', 'Aventura'],
    bestSeason: 'Enero - Mayo',
    estimatedBudget: 300,
    activities: ['Paseo en lancha por el cañón', 'Castillo de San Felipe', 'Reserva de manatíes'],
  },
  {
    id: 'monterrico',
    name: 'Monterrico',
    country: 'Guatemala',
    region: 'Santa Rosa',
    image: localImage('Monterrico', '#eab308', '#ea580c'),
    description:
      'Playa de arena volcánica negra en el Pacífico, célebre por su reserva natural y la liberación de tortugas.',
    tags: ['Playa', 'Naturaleza'],
    bestSeason: 'Noviembre - Abril',
    estimatedBudget: 220,
    activities: ['Liberación de tortugas', 'Tour por los manglares', 'Atardecer en la playa'],
  },
  {
    id: 'flores',
    name: 'Flores',
    country: 'Guatemala',
    region: 'Petén',
    image: localImage('Flores', '#ec4899', '#7c3aed'),
    description:
      'Pintoresca isla colonial sobre el lago Petén Itzá, base ideal para explorar Tikal y la selva del norte.',
    tags: ['Cultura', 'Historia', 'Naturaleza'],
    bestSeason: 'Diciembre - Abril',
    estimatedBudget: 290,
    activities: ['Recorrido por la isla', 'Atardecer en el lago', 'Tour a Yaxhá'],
  },
]

/** Lista de filtros de experiencia disponibles en la UI. */
export const experienceFilters: Array<'Todos' | ExperienceTag> = [
  'Todos',
  'Cultura',
  'Naturaleza',
  'Playa',
  'Aventura',
  'Historia',
]
