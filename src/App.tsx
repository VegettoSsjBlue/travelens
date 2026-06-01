/**
 * ============================================================================
 *  TraveLens · App raíz
 * ----------------------------------------------------------------------------
 *  AI-Driven SDLC — Role-Based Prompting
 *
 *  ARCHITECT: definió la estructura del proyecto, el modelo de datos local
 *    (src/data/destinations.ts), y el flujo de búsqueda + itinerario sin
 *    backend ni APIs externas. Estado centralizado en App.tsx con useMemo
 *    para el filtrado derivado.
 *
 *  FRONTEND: implementó la UI responsive (grid de tarjetas, buscador, filtros,
 *    panel "Mi itinerario", modal de detalles), estados de carga/vacío y la
 *    jerarquía visual en App.css.
 *
 *  QA: validó accesibilidad (labels, roles, aria-*), estado vacío de búsqueda,
 *    bloqueo de duplicados en el itinerario, eliminación, cálculo de
 *    presupuesto total, marcado de favoritos y que `npm run build` compile sin
 *    errores de tipos. Pruebas en src/App.test.tsx.
 * ============================================================================
 */

import { useMemo, useState } from 'react'
import {
  destinations,
  experienceFilters,
  type Destination,
  type ExperienceTag,
} from './data/destinations'
import './App.css'

type Filter = 'Todos' | ExperienceTag

interface ItineraryItem {
  id: string
  favorite: boolean
}

function App() {
  // --- FRONTEND: estado de la interfaz -------------------------------------
  const [query, setQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState<Filter>('Todos')
  const [itinerary, setItinerary] = useState<ItineraryItem[]>([])
  const [selected, setSelected] = useState<Destination | null>(null)

  // --- ARCHITECT: flujo de búsqueda + filtrado derivado --------------------
  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return destinations.filter((d) => {
      const matchesFilter =
        activeFilter === 'Todos' || d.tags.includes(activeFilter)
      if (!matchesFilter) return false
      if (!q) return true
      const haystack = [
        d.name,
        d.country,
        d.region,
        ...d.tags,
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [query, activeFilter])

  // --- ARCHITECT: operaciones del itinerario -------------------------------
  const inItinerary = (id: string) => itinerary.some((i) => i.id === id)

  const addToItinerary = (id: string) => {
    // QA: evita duplicados
    setItinerary((prev) =>
      prev.some((i) => i.id === id) ? prev : [...prev, { id, favorite: false }],
    )
  }

  const removeFromItinerary = (id: string) => {
    setItinerary((prev) => prev.filter((i) => i.id !== id))
  }

  const toggleFavorite = (id: string) => {
    setItinerary((prev) =>
      prev.map((i) => (i.id === id ? { ...i, favorite: !i.favorite } : i)),
    )
  }

  // Destinos completos presentes en el itinerario (preservando orden de inserción)
  const itineraryDestinations = useMemo(() => {
    return itinerary
      .map((item) => {
        const dest = destinations.find((d) => d.id === item.id)
        return dest ? { ...dest, favorite: item.favorite } : null
      })
      .filter((d): d is Destination & { favorite: boolean } => d !== null)
  }, [itinerary])

  const totalBudget = itineraryDestinations.reduce(
    (sum, d) => sum + d.estimatedBudget,
    0,
  )

  return (
    <div className="app">
      <header className="app-header">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            🧭
          </span>
          <div>
            <h1>TraveLens</h1>
            <p className="tagline">
              Planifica tu próxima aventura por Guatemala
            </p>
          </div>
        </div>
      </header>

      <main className="layout">
        <section className="explorer" aria-label="Explorar destinos">
          {/* FRONTEND: buscador accesible */}
          <div className="search-bar">
            <label htmlFor="search" className="sr-only">
              Buscar destinos
            </label>
            <span className="search-icon" aria-hidden="true">
              🔍
            </span>
            <input
              id="search"
              type="search"
              className="search-input"
              placeholder="Buscar por nombre, país, región o tag..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          {/* FRONTEND: filtros por tipo de experiencia */}
          <div
            className="filters"
            role="group"
            aria-label="Filtrar por experiencia"
          >
            {experienceFilters.map((f) => (
              <button
                key={f}
                type="button"
                className={`chip ${activeFilter === f ? 'chip--active' : ''}`}
                aria-pressed={activeFilter === f}
                onClick={() => setActiveFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>

          <p className="results-count">
            {results.length} destino{results.length === 1 ? '' : 's'} encontrado
            {results.length === 1 ? '' : 's'}
          </p>

          {/* QA: estado vacío claro */}
          {results.length === 0 ? (
            <div className="empty-state" role="status">
              <span aria-hidden="true">🗺️</span>
              <h3>No encontramos destinos</h3>
              <p>
                Prueba con otro término de búsqueda o cambia el filtro de
                experiencia.
              </p>
            </div>
          ) : (
            <ul className="grid" aria-label="Resultados de destinos">
              {results.map((d) => (
                <li key={d.id} className="card">
                  <img
                    className="card-img"
                    src={d.image}
                    alt={`Imagen de ${d.name}`}
                    loading="lazy"
                  />
                  <div className="card-body">
                    <div className="card-head">
                      <h3>{d.name}</h3>
                      <span className="card-region">
                        {d.country} · {d.region}
                      </span>
                    </div>
                    <p className="card-desc">{d.description}</p>

                    <div className="card-meta">
                      <span className="meta-pill" title="Mejor temporada">
                        🗓️ {d.bestSeason}
                      </span>
                      <span className="meta-pill" title="Presupuesto estimado">
                        💵 ${d.estimatedBudget}
                      </span>
                    </div>

                    <div className="tags">
                      {d.tags.map((t) => (
                        <span key={t} className="tag">
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="card-actions">
                      <button
                        type="button"
                        className="btn btn--ghost"
                        onClick={() => setSelected(d)}
                      >
                        Ver detalles
                      </button>
                      <button
                        type="button"
                        className="btn btn--primary"
                        onClick={() => addToItinerary(d.id)}
                        disabled={inItinerary(d.id)}
                      >
                        {inItinerary(d.id) ? 'Agregado ✓' : 'Agregar al itinerario'}
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* FRONTEND: panel del itinerario interactivo */}
        <aside className="itinerary" aria-label="Mi itinerario">
          <div className="itinerary-head">
            <h2>Mi itinerario</h2>
            <span className="counter" aria-live="polite">
              {itineraryDestinations.length}
            </span>
          </div>

          {itineraryDestinations.length === 0 ? (
            <p className="itinerary-empty">
              Aún no has agregado destinos. Usa “Agregar al itinerario” para
              empezar a planear tu viaje.
            </p>
          ) : (
            <>
              <ul className="itinerary-list">
                {itineraryDestinations.map((d) => (
                  <li key={d.id} className="itinerary-item">
                    <button
                      type="button"
                      className={`fav ${d.favorite ? 'fav--on' : ''}`}
                      aria-pressed={d.favorite}
                      aria-label={
                        d.favorite
                          ? `Quitar ${d.name} de prioritarios`
                          : `Marcar ${d.name} como prioritario`
                      }
                      title="Marcar como prioritario / favorito"
                      onClick={() => toggleFavorite(d.id)}
                    >
                      {d.favorite ? '★' : '☆'}
                    </button>
                    <div className="itinerary-info">
                      <span className="itinerary-name">{d.name}</span>
                      <span className="itinerary-sub">${d.estimatedBudget}</span>
                    </div>
                    <button
                      type="button"
                      className="remove"
                      aria-label={`Eliminar ${d.name} del itinerario`}
                      onClick={() => removeFromItinerary(d.id)}
                    >
                      ✕
                    </button>
                  </li>
                ))}
              </ul>

              <div className="itinerary-total">
                <span>Presupuesto total aprox.</span>
                <strong>${totalBudget}</strong>
              </div>
            </>
          )}
        </aside>
      </main>

      {/* QA / FRONTEND: sección visible que documenta el Role-Based Prompting */}
      <section className="sdlc" aria-label="AI-Driven SDLC Roles">
        <h2>AI-Driven SDLC · Roles</h2>
        <div className="sdlc-grid">
          <article className="role-card">
            <h3>🏗️ Architect</h3>
            <p>
              Definió la estructura del proyecto, los datos locales y el flujo
              de búsqueda e itinerario sin backend ni APIs externas.
            </p>
          </article>
          <article className="role-card">
            <h3>🎨 Frontend</h3>
            <p>
              Implementó la UI responsive: tarjetas, buscador, filtros, panel de
              itinerario y los estados de la interfaz.
            </p>
          </article>
          <article className="role-card">
            <h3>🔍 QA</h3>
            <p>
              Revisó accesibilidad, estados vacíos, duplicados, errores de
              interacción y que <code>npm run build</code> compile sin errores.
            </p>
          </article>
        </div>
      </section>

      {/* FRONTEND: modal de detalles del destino */}
      {selected && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={`Detalles de ${selected.name}`}
          onClick={() => setSelected(null)}
        >
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Cerrar detalles"
              onClick={() => setSelected(null)}
            >
              ✕
            </button>
            <img
              className="modal-img"
              src={selected.image}
              alt={`Imagen de ${selected.name}`}
            />
            <div className="modal-body">
              <h2>{selected.name}</h2>
              <p className="modal-region">
                {selected.country} · {selected.region}
              </p>
              <p>{selected.description}</p>

              <div className="card-meta">
                <span className="meta-pill">🗓️ {selected.bestSeason}</span>
                <span className="meta-pill">💵 ${selected.estimatedBudget}</span>
              </div>

              <h4>Actividades destacadas</h4>
              <ul className="activities">
                {selected.activities.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>

              <button
                type="button"
                className="btn btn--primary btn--block"
                onClick={() => {
                  addToItinerary(selected.id)
                  setSelected(null)
                }}
                disabled={inItinerary(selected.id)}
              >
                {inItinerary(selected.id)
                  ? 'Ya está en tu itinerario ✓'
                  : 'Agregar al itinerario'}
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="app-footer">
        <p>
          TraveLens · Demo académica AI-Driven SDLC · Datos locales, sin
          backend.
        </p>
      </footer>
    </div>
  )
}

export default App
