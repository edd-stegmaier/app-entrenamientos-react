import { HttpResponse, http } from 'msw'
import { fireEvent, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { server } from '../../__tests__/setup.js'
import { renderWithProviders } from '../../__tests__/renderWithProviders.jsx'
import MiRutina from '../MiRutina.jsx'

function renderMiRutina(initialEntries = ['/mi-rutina']) {
  return renderWithProviders(<MiRutina />, { initialEntries })
}

describe('MiRutina', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('agenda una sesión, resume sus datos y guarda los cambios', async () => {
    const user = userEvent.setup()
    renderMiRutina(['/mi-rutina?entrenamiento=core-estabilidad'])

    const entrenamiento = await screen.findByRole('combobox', {
      name: 'Entrenamiento',
    })
    expect(entrenamiento).toHaveValue('core-estabilidad')

    await user.type(
      screen.getByRole('textbox', { name: 'Nombre de la rutina' }),
      'Semana de Alex',
    )
    await user.selectOptions(screen.getByRole('combobox', { name: 'Día' }), 'Miércoles')
    fireEvent.change(screen.getByLabelText('Hora'), {
      target: { value: '18:30' },
    })
    await user.click(screen.getByRole('button', { name: 'Agregar a la semana' }))

    expect(
      await screen.findByRole('heading', { name: 'Semana de Alex' }),
    ).toBeInTheDocument()
    const miercoles = screen.getByRole('region', { name: 'Miércoles' })
    expect(within(miercoles).getByText('18:30')).toBeInTheDocument()
    expect(
      within(miercoles).getByRole('heading', { name: 'Core y estabilidad' }),
    ).toBeInTheDocument()

    const resumen = screen.getByRole('region', { name: 'Resumen de la semana' })
    expect(resumen).toHaveTextContent('1')
    expect(resumen).toHaveTextContent('25 min')
    expect(resumen).toHaveTextContent('4')
    expect(resumen).toHaveTextContent('180 kcal')

    const rutinaGuardada = JSON.parse(
      window.localStorage.getItem('pulso-rutina-semanal'),
    )
    expect(rutinaGuardada).toMatchObject({
      nombre: 'Semana de Alex',
      sesiones: [
        {
          entrenamientoId: 'core-estabilidad',
          dia: 'Miércoles',
          hora: '18:30',
        },
      ],
    })

    await user.click(
      within(miercoles).getByRole('button', {
        name: 'Quitar Core y estabilidad del Miércoles',
      }),
    )
    expect(within(miercoles).getByText('Día libre')).toBeInTheDocument()
    expect(resumen).toHaveTextContent('0 min')
  })

  it('rechaza dos sesiones en el mismo día y horario', async () => {
    const user = userEvent.setup()
    renderMiRutina()

    await screen.findByRole('combobox', { name: 'Entrenamiento' })
    await user.click(screen.getByRole('button', { name: 'Agregar a la semana' }))
    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Entrenamiento' }),
      'cardio-intervalos',
    )
    await user.click(screen.getByRole('button', { name: 'Agregar a la semana' }))

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Ya tienes un entrenamiento agendado en ese horario.',
    )
    expect(screen.getByText('1 sesión')).toBeInTheDocument()
  })

  it('recupera y ordena las sesiones guardadas del calendario', async () => {
    window.localStorage.setItem(
      'pulso-rutina-semanal',
      JSON.stringify({
        nombre: 'Plan guardado',
        sesiones: [
          {
            id: 'sesion-tarde',
            entrenamientoId: 'core-estabilidad',
            dia: 'Lunes',
            hora: '18:30',
          },
          {
            id: 'sesion-manana',
            entrenamientoId: 'cardio-intervalos',
            dia: 'Lunes',
            hora: '06:30',
          },
        ],
      }),
    )
    renderMiRutina()

    expect(await screen.findByRole('heading', { name: 'Plan guardado' }))
      .toBeInTheDocument()
    await screen.findByRole('heading', { name: 'Core y estabilidad' })
    const lunes = screen.getByRole('region', { name: 'Lunes' })
    expect(within(lunes).getAllByText(/^\d{2}:\d{2}$/).map((hora) => hora.textContent))
      .toEqual(['06:30', '18:30'])
    expect(lunes).toHaveTextContent('Cardio por intervalos')
    expect(lunes).toHaveTextContent('Core y estabilidad')
  })

  it('muestra la colección vacía cuando no hay opciones para planificar', async () => {
    server.use(
      http.get('/api/entrenamientos', () => HttpResponse.json([])),
    )
    renderMiRutina()

    expect(
      await screen.findByText('Aún no hay entrenamientos disponibles para planificar.'),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'Agregar a la semana' }),
    ).not.toBeInTheDocument()
  })

  it('informa errores al cargar entrenamientos y al leer una rutina inválida', async () => {
    window.localStorage.setItem(
      'pulso-rutina-semanal',
      JSON.stringify({ nombre: 'Inválida', sesiones: [{ id: 2 }] }),
    )
    server.use(
      http.get('/api/entrenamientos', () =>
        HttpResponse.json(
          { mensaje: 'Catálogo no disponible.' },
          { status: 500 },
        ),
      ),
    )
    renderMiRutina()

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Catálogo no disponible.',
    )
    expect(screen.getByRole('status')).toHaveTextContent(
      'Los datos guardados no tienen el formato esperado.',
    )
    expect(
      screen.getByRole('link', { name: 'Volver al catálogo' }),
    ).toHaveAttribute('href', '/entrenamientos')
  })

  it('informa cuando el almacenamiento local no permite guardar', async () => {
    const user = userEvent.setup()
    const setItem = vi
      .spyOn(Storage.prototype, 'setItem')
      .mockImplementation(() => {
        throw new Error('Almacenamiento lleno.')
      })
    renderMiRutina()

    await screen.findByRole('combobox', { name: 'Entrenamiento' })
    await user.type(
      screen.getByRole('textbox', { name: 'Nombre de la rutina' }),
      'Plan local',
    )

    expect(await screen.findByRole('status')).toHaveTextContent(
      'No se pudo guardar la rutina. Almacenamiento lleno.',
    )
    expect(setItem).toHaveBeenCalledTimes(1)
  })
})
