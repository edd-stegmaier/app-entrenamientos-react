import { HttpResponse } from 'msw'
import { graphql } from 'msw'
import { screen } from '@testing-library/react'
import { Route, Routes } from 'react-router'
import { describe, expect, it } from 'vitest'
import { GRAPHQL_ENDPOINT } from '../../graphql/endpoint.js'
import { server } from '../../__tests__/setup.js'
import { renderWithProviders } from '../../__tests__/renderWithProviders.jsx'
import EntrenamientoDetalle from '../EntrenamientoDetalle.jsx'

const apiGraphql = graphql.link(GRAPHQL_ENDPOINT)

function renderDetalle(id = 'fuerza-basica') {
  return renderWithProviders(
    <Routes>
      <Route
        path="/entrenamientos/:id"
        element={<EntrenamientoDetalle />}
      />
    </Routes>,
    { initialEntries: [`/entrenamientos/${id}`] },
  )
}

describe('EntrenamientoDetalle', () => {
  it('consulta por el id de ruta y presenta los datos GraphQL', async () => {
    renderDetalle()

    expect(await screen.findByText('Rutina de cuerpo completo para nivel inicial.'))
      .toBeInTheDocument()
    expect(screen.getByText('220')).toBeInTheDocument()
    expect(screen.getByText('Sentadillas')).toBeInTheDocument()
    expect(screen.getByText('12 repeticiones')).toBeInTheDocument()
    expect(screen.getByText('Flexiones')).toBeInTheDocument()
  })

  it('muestra que no se encontró un id sin detalle', async () => {
    renderDetalle('id-inexistente')

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No encontramos un entrenamiento con ese identificador.',
    )
    expect(screen.queryByText('calorías estimadas')).not.toBeInTheDocument()
  })

  it('muestra un error GraphQL accesible y permite reintentar', async () => {
    server.use(
      apiGraphql.query('ObtenerDetalleEntrenamiento', () =>
        HttpResponse.json({
          errors: [{ message: 'Fallo GraphQL simulado.' }],
        }),
      ),
    )
    renderDetalle()

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No se pudo cargar el entrenamiento.',
    )
    expect(
      screen.getByRole('button', { name: 'Reintentar' }),
    ).toBeInTheDocument()
  })
})
