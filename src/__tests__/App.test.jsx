import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from '../App.jsx'
import { renderWithProviders } from './renderWithProviders.jsx'

describe('App', () => {
  it('muestra la página de inicio y su enlace al catálogo', () => {
    renderWithProviders(<App />)

    expect(
      screen.getByRole('heading', { name: 'Haz espacio para sentirte bien.' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Explorar entrenamientos' }),
    ).toHaveAttribute('href', '/entrenamientos')
  })

  it('navega del listado al detalle usando REST y GraphQL', async () => {
    const user = userEvent.setup()
    renderWithProviders(<App />, { initialEntries: ['/entrenamientos'] })

    const enlacesDetalle = await screen.findAllByRole('link', {
      name: 'Ver entrenamiento',
    })
    await user.click(enlacesDetalle[0])

    expect(
      await screen.findByText('Rutina de cuerpo completo para nivel inicial.'),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '← Volver a entrenamientos' }))
      .toHaveAttribute('href', '/entrenamientos')
  })

  it('muestra una página accesible para rutas desconocidas', () => {
    renderWithProviders(<App />, { initialEntries: ['/ruta-desconocida'] })

    expect(
      screen.getByRole('heading', { name: 'Esta ruta no está disponible.' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Volver a entrenamientos' }),
    ).toHaveAttribute('href', '/entrenamientos')
  })
})
