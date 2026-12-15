import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import TarjetaEntrenamiento from '../TarjetaEntrenamiento.jsx'

describe('TarjetaEntrenamiento', () => {
  it('muestra los datos y enlaza al detalle de su entrenamiento', () => {
    const entrenamiento = {
      id: 'fuerza-basica',
      titulo: 'Fuerza básica',
      duracionMinutos: 30,
      categoria: 'Fuerza',
    }

    render(
      <MemoryRouter>
        <TarjetaEntrenamiento entrenamiento={entrenamiento} />
      </MemoryRouter>,
    )

    const tarjeta = screen.getByRole('article')
    expect(
      within(tarjeta).getByRole('heading', { name: 'Fuerza básica' }),
    ).toBeInTheDocument()
    expect(within(tarjeta).getByText('Fuerza')).toBeInTheDocument()
    expect(within(tarjeta).getByText('Duración: 30 min')).toBeInTheDocument()
    expect(
      within(tarjeta).getByRole('link', { name: 'Ver entrenamiento' }),
    ).toHaveAttribute('href', '/entrenamientos/fuerza-basica')
  })
})
