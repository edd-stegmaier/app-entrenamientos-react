import { delay, graphql, http, HttpResponse } from 'msw'
import { GRAPHQL_ENDPOINT } from '../graphql/endpoint.js'
import { detallesEntrenamiento } from './entrenamiento/detallesMock.js'
import { entrenamientos } from './entrenamiento/entrenamientosMock.js'

const apiGraphql = graphql.link(GRAPHQL_ENDPOINT)

export const handlers = [
  http.get('/api/entrenamientos', async ({ request }) => {
    await delay(500)

    const url = new URL(request.url)
    const error = url.searchParams.get('error')

    if (error === '404') {
      return HttpResponse.json(
        { mensaje: 'No se encontró el listado de entrenamientos.' },
        { status: 404 },
      )
    }

    if (error === '500') {
      return HttpResponse.json(
        { mensaje: 'Error interno al cargar los entrenamientos.' },
        { status: 500 },
      )
    }

    return HttpResponse.json(entrenamientos)
  }),

  apiGraphql.query('ObtenerDetalleEntrenamiento', async ({ variables }) => {
    await delay(400)
    const entrenamiento = detallesEntrenamiento[variables.id] ?? null

    return HttpResponse.json({
      data: { entrenamiento },
    })
  }),
]
