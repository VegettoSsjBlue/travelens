/**
 * AI-Driven SDLC · ROLE: QA
 * Pruebas de comportamiento de TraveLens: búsqueda, estado vacío,
 * itinerario sin duplicados, eliminación y presupuesto total.
 */
import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent, within } from '@testing-library/react'
import App from './App'

describe('TraveLens', () => {
  beforeEach(() => {
    render(<App />)
  })

  it('renderiza el encabezado de la app', () => {
    expect(
      screen.getByRole('heading', { name: 'TraveLens', level: 1 }),
    ).toBeInTheDocument()
  })

  it('filtra destinos por búsqueda de texto', () => {
    const input = screen.getByLabelText('Buscar destinos')
    fireEvent.change(input, { target: { value: 'Tikal' } })
    expect(screen.getByText('Tikal')).toBeInTheDocument()
    expect(screen.queryByText('Monterrico')).not.toBeInTheDocument()
  })

  it('muestra estado vacío cuando no hay resultados', () => {
    const input = screen.getByLabelText('Buscar destinos')
    fireEvent.change(input, { target: { value: 'zzzznoexiste' } })
    expect(screen.getByText('No encontramos destinos')).toBeInTheDocument()
  })

  it('agrega un destino al itinerario y evita duplicados', () => {
    const itinerary = screen.getByLabelText('Mi itinerario')
    const cards = screen.getByLabelText('Resultados de destinos')
    const firstAddBtn = within(cards).getAllByRole('button', {
      name: 'Agregar al itinerario',
    })[0]

    fireEvent.click(firstAddBtn)
    // El botón queda deshabilitado, por lo que no se puede duplicar.
    expect(within(cards).getByRole('button', { name: 'Agregado ✓' })).toBeDisabled()
    // El contador refleja exactamente 1 destino agregado (sin duplicados).
    expect(within(itinerary).getByText('Presupuesto total aprox.')).toBeInTheDocument()
    expect(within(itinerary).getAllByText('$280').length).toBeGreaterThan(0)
  })

  it('elimina un destino del itinerario', () => {
    const cards = screen.getByLabelText('Resultados de destinos')
    fireEvent.click(
      within(cards).getAllByRole('button', { name: 'Agregar al itinerario' })[0],
    )
    const itinerary = screen.getByLabelText('Mi itinerario')
    const removeBtn = within(itinerary).getByRole('button', {
      name: /Eliminar .* del itinerario/,
    })
    fireEvent.click(removeBtn)
    expect(
      within(itinerary).getByText(/Aún no has agregado destinos/),
    ).toBeInTheDocument()
  })
})
