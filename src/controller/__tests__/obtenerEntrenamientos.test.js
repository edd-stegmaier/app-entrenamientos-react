import { HttpResponse, http } from 'msw'
import { describe, expect, it } from 'vitest'
import { server } from '../../__tests__/setup.js'
import { obtenerEntrenamientos } from '../obtenerEntrenamientos.js'

describe('obtenerEntrenamientos', () => {
  it('devuelve los datos del listado REST', async () => {
    const entrenamientos = await obtenerEntrenamientos()

    expect(entrenamientos).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: 'fuerza-basica',
          titulo: 'Fuerza básica',
          duracionMinutos: 30,
          categoria: 'Fuerza',
        }),
      ]),
    )
  })

  it.each([404, 500, 503])(
    'informa claramente una respuesta HTTP %i',
    async (status) => {
      server.use(
        http.get('/api/entrenamientos', () =>
          HttpResponse.json(
            { mensaje: `Error simulado ${status}` },
            { status },
          ),
        ),
      )

      await expect(obtenerEntrenamientos()).rejects.toThrow(
        `Error simulado ${status}`,
      )
    },
  )

  it('comunica los errores de conexión', async () => {
    server.use(
      http.get('/api/entrenamientos', () => HttpResponse.error()),
    )

    await expect(obtenerEntrenamientos()).rejects.toThrow(
      'No se pudo conectar con el servicio de entrenamientos.',
    )
  })

  it('rechaza respuestas que no contienen una lista', async () => {
    server.use(
      http.get('/api/entrenamientos', () =>
        HttpResponse.json({ entrenamientos: [] }),
      ),
    )

    await expect(obtenerEntrenamientos()).rejects.toThrow(
      'La respuesta del servicio no contiene una lista válida.',
    )
  })

  it('rechaza cuerpos que no son JSON válido', async () => {
    server.use(
      http.get(
        '/api/entrenamientos',
        () => new HttpResponse('respuesta inválida', {
          headers: { 'Content-Type': 'application/json' },
        }),
      ),
    )

    await expect(obtenerEntrenamientos()).rejects.toThrow(
      'El servicio devolvió una respuesta que no es JSON válido.',
    )
  })
})
