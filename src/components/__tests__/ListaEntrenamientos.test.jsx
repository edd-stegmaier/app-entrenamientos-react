import { HttpResponse, http } from 'msw'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { server } from '../../__tests__/setup.js'
import { entrenamientos } from '../../mocks/entrenamiento/entrenamientosMock.js'
import ListaEntrenamientos from '../ListaEntrenamientos.jsx'

function renderLista() {
  return render(
    <MemoryRouter>
      <ListaEntrenamientos />
    </MemoryRouter>,
  )
}

describe('ListaEntrenamientos', () => {
  it('muestra carga y luego la colección recibida por REST', async () => {
    renderLista()

    expect(screen.getByRole('status')).toHaveTextContent('Cargando')
    expect(
      await screen.findByRole('heading', { name: 'Fuerza básica' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Cardio por intervalos' }),
    ).toBeInTheDocument()
  })

  it('muestra un mensaje cuando la colección está vacía', async () => {
    server.use(
      http.get('/api/entrenamientos', () => HttpResponse.json([])),
    )
    renderLista()

    expect(
      await screen.findByRole('status'),
    ).toHaveTextContent('Todavía no hay entrenamientos disponibles.')
    expect(screen.queryByRole('article')).not.toBeInTheDocument()
  })

  it('informa un error REST y vuelve a cargar al reintentar', async () => {
    let solicitudes = 0
    server.use(
      http.get('/api/entrenamientos', () => {
        solicitudes += 1
        if (solicitudes === 1) {
          return HttpResponse.json(
            { mensaje: 'Servicio temporalmente no disponible.' },
            { status: 500 },
          )
        }
        return HttpResponse.json(entrenamientos)
      }),
    )
    const user = userEvent.setup()
    renderLista()

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Servicio temporalmente no disponible.',
    )
    await user.click(screen.getByRole('button', { name: 'Reintentar' }))

    expect(
      await screen.findByRole('heading', { name: 'Fuerza básica' }),
    ).toBeInTheDocument()
  })
})
