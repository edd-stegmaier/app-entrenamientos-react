import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { obtenerEntrenamientos } from '../controller/obtenerEntrenamientos.js'

const DIAS_SEMANA = [
  'Lunes',
  'Martes',
  'Miércoles',
  'Jueves',
  'Viernes',
  'Sábado',
  'Domingo',
]
const CLAVE_RUTINA = 'pulso-rutina-semanal'
const RUTINA_VACIA = { nombre: '', sesiones: [] }

function leerRutinaGuardada() {
  try {
    const datosGuardados = window.localStorage.getItem(CLAVE_RUTINA)
    if (!datosGuardados) {
      return {
        rutina: RUTINA_VACIA,
        almacenamientoHabilitado: true,
        errorAlmacenamiento: '',
      }
    }

    const rutina = JSON.parse(datosGuardados)
    if (!rutinaValida(rutina)) {
      throw new Error('Los datos guardados no tienen el formato esperado.')
    }

    return { rutina, almacenamientoHabilitado: true, errorAlmacenamiento: '' }
  } catch (error) {
    const detalle = error instanceof Error ? ` ${error.message}` : ''
    return {
      rutina: RUTINA_VACIA,
      almacenamientoHabilitado: false,
      errorAlmacenamiento:
        `No se pudo leer la rutina guardada.${detalle} Los cambios de esta sesión no se conservarán.`,
    }
  }
}

function rutinaValida(valor) {
  return (
    valor !== null &&
    typeof valor === 'object' &&
    typeof valor.nombre === 'string' &&
    Array.isArray(valor.sesiones) &&
    valor.sesiones.every(
      (sesion) =>
        typeof sesion.id === 'string' &&
        typeof sesion.entrenamientoId === 'string' &&
        DIAS_SEMANA.includes(sesion.dia) &&
        /^([01]\d|2[0-3]):[0-5]\d$/.test(sesion.hora),
    )
  )
}

function MiRutina() {
  const [searchParams] = useSearchParams()
  const [estadoRutina, setEstadoRutina] = useState(leerRutinaGuardada)
  const [entrenamientos, setEntrenamientos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [errorCarga, setErrorCarga] = useState('')
  const [diaSeleccionado, setDiaSeleccionado] = useState(DIAS_SEMANA[0])
  const [horaSeleccionada, setHoraSeleccionada] = useState('07:00')
  const [entrenamientoSolicitado, setEntrenamientoSolicitado] = useState(
    searchParams.get('entrenamiento') ?? '',
  )
  const [errorHorario, setErrorHorario] = useState('')
  const { rutina, almacenamientoHabilitado, errorAlmacenamiento } = estadoRutina
  const entrenamientoSeleccionado = entrenamientos.some(
    ({ id }) => id === entrenamientoSolicitado,
  )
    ? entrenamientoSolicitado
    : entrenamientos[0]?.id ?? ''

  useEffect(() => {
    let activa = true
    const controller = new AbortController()

    obtenerEntrenamientos({ signal: controller.signal }).then(
      (resultados) => {
        if (!activa) return
        setEntrenamientos(resultados)
        setCargando(false)
      },
      (error) => {
        if (!activa || error.name === 'AbortError') return
        setErrorCarga(error.message)
        setCargando(false)
      },
    )

    return () => {
      activa = false
      controller.abort()
    }
  }, [])

  function actualizarRutina(actualizar) {
    const rutinaActualizada = actualizar(rutina)
    setEstadoRutina((actual) => ({ ...actual, rutina: rutinaActualizada }))
    if (!almacenamientoHabilitado) return
    try {
      window.localStorage.setItem(CLAVE_RUTINA, JSON.stringify(rutinaActualizada))
    } catch (error) {
      const detalle = error instanceof Error ? ` ${error.message}` : ''
      setEstadoRutina((actual) => ({
        ...actual,
        almacenamientoHabilitado: false,
        errorAlmacenamiento:
          `No se pudo guardar la rutina.${detalle} Los cambios se mantienen solo mientras esta página siga abierta.`,
      }))
    }
  }

  const entrenamientosPorId = useMemo(
    () => new Map(entrenamientos.map((entrenamiento) => [entrenamiento.id, entrenamiento])),
    [entrenamientos],
  )

  const resumen = useMemo(
    () =>
      rutina.sesiones.reduce(
        (total, sesion) => {
          const entrenamiento = entrenamientosPorId.get(sesion.entrenamientoId)
          if (!entrenamiento) return total
          return {
            sesiones: total.sesiones + 1,
            minutos: total.minutos + entrenamiento.duracionMinutos,
            ejercicios: total.ejercicios + entrenamiento.cantidadEjercicios,
            calorias: total.calorias + entrenamiento.caloriasQuemadas,
          }
        },
        { sesiones: 0, minutos: 0, ejercicios: 0, calorias: 0 },
      ),
    [rutina.sesiones, entrenamientosPorId],
  )

  function agregarSesion(evento) {
    evento.preventDefault()
    const horarioOcupado = rutina.sesiones.some(
      (sesion) =>
        sesion.dia === diaSeleccionado && sesion.hora === horaSeleccionada,
    )

    if (horarioOcupado) {
      setErrorHorario('Ya tienes un entrenamiento agendado en ese horario.')
      return
    }

    actualizarRutina((actual) => ({
      ...actual,
      sesiones: [
        ...actual.sesiones,
        {
          id: crypto.randomUUID(),
          entrenamientoId: entrenamientoSeleccionado,
          dia: diaSeleccionado,
          hora: horaSeleccionada,
        },
      ],
    }))
    setErrorHorario('')
  }

  function quitarSesion(id) {
    actualizarRutina((actual) => ({
      ...actual,
      sesiones: actual.sesiones.filter((sesion) => sesion.id !== id),
    }))
  }

  return (
    <section className="pagina-mi-rutina" aria-labelledby="titulo-mi-rutina">
      <div className="encabezado-rutina">
        <div>
          <p className="sobrelinea">Tu semana, a tu ritmo</p>
          <h1 id="titulo-mi-rutina">
            {rutina.nombre.trim() || 'Mi semana de entrenamiento'}
          </h1>
          <p className="introduccion-entrenamientos">
            Organiza tus sesiones y encuentra un espacio para moverte cada día.
            Tu planificación se guarda en este dispositivo.
          </p>
        </div>
        <label className="campo-nombre-rutina">
          Nombre de la rutina
          <input
            type="text"
            maxLength={50}
            placeholder="Ej. Rutina de Camila"
            value={rutina.nombre}
            onChange={(evento) =>
              actualizarRutina((actual) => ({
                ...actual,
                nombre: evento.target.value,
              }))
            }
          />
        </label>
      </div>

      {errorAlmacenamiento && (
        <p className="aviso-almacenamiento" role="status">
          {errorAlmacenamiento}
        </p>
      )}

      <section className="panel-planificador" aria-labelledby="titulo-agregar-sesion">
        <div className="titulo-panel-rutina">
          <div className="numero-panel" aria-hidden="true">01</div>
          <div>
            <h2 id="titulo-agregar-sesion">Arma tu semana</h2>
            <p>Elige una sesión, un día y la hora que mejor te acomode.</p>
          </div>
        </div>

        {cargando && (
          <p className="estado-carga" role="status">Cargando entrenamientos...</p>
        )}
        {errorCarga && (
          <div className="estado-error" role="alert">
            <p>{errorCarga}</p>
            <Link to="/entrenamientos">Volver al catálogo</Link>
          </div>
        )}

        {!cargando && !errorCarga && entrenamientos.length === 0 && (
          <p className="estado-vacio" role="status">
            Aún no hay entrenamientos disponibles para planificar.
          </p>
        )}

        {!cargando && !errorCarga && entrenamientos.length > 0 && (
          <form className="formulario-planificacion" onSubmit={agregarSesion}>
            <label>
              Entrenamiento
              <select
                value={entrenamientoSeleccionado}
                onChange={(evento) => setEntrenamientoSolicitado(evento.target.value)}
              >
                {entrenamientos.map((entrenamiento) => (
                  <option key={entrenamiento.id} value={entrenamiento.id}>
                    {entrenamiento.titulo} · {entrenamiento.duracionMinutos} min
                  </option>
                ))}
              </select>
            </label>
            <label>
              Día
              <select
                value={diaSeleccionado}
                onChange={(evento) => setDiaSeleccionado(evento.target.value)}
              >
                {DIAS_SEMANA.map((dia) => (
                  <option key={dia} value={dia}>{dia}</option>
                ))}
              </select>
            </label>
            <label>
              Hora
              <input
                type="time"
                required
                value={horaSeleccionada}
                onChange={(evento) => setHoraSeleccionada(evento.target.value)}
              />
            </label>
            <button className="boton-agregar-sesion" type="submit">
              Agregar a la semana
            </button>
            {errorHorario && (
              <p className="error-horario" role="alert">{errorHorario}</p>
            )}
          </form>
        )}
      </section>

      <section className="seccion-calendario" aria-labelledby="titulo-calendario">
        <div className="titulo-seccion-rutina">
          <div>
            <p className="sobrelinea">Vista semanal</p>
            <h2 id="titulo-calendario">Tu calendario</h2>
          </div>
          <span className="contador-sesiones">
            {rutina.sesiones.length} {rutina.sesiones.length === 1 ? 'sesión' : 'sesiones'}
          </span>
        </div>

        <div className="calendario-semanal">
          {DIAS_SEMANA.map((dia) => {
            const sesionesDelDia = rutina.sesiones
              .filter((sesion) => sesion.dia === dia)
              .sort((primera, segunda) => primera.hora.localeCompare(segunda.hora))

            return (
              <section className="columna-dia" key={dia} aria-label={dia}>
                <header className="encabezado-dia">
                  <h3>{dia}</h3>
                  <span>{sesionesDelDia.length}</span>
                </header>
                <div className="sesiones-del-dia">
                  {sesionesDelDia.length === 0 ? (
                    <p className="dia-libre">Día libre</p>
                  ) : (
                    sesionesDelDia.map((sesion) => {
                      const entrenamiento = entrenamientosPorId.get(sesion.entrenamientoId)
                      if (!entrenamiento) return null

                      return (
                        <article className="sesion-calendario" key={sesion.id}>
                          <time>{sesion.hora}</time>
                          <h4>{entrenamiento.titulo}</h4>
                          <p>
                            {entrenamiento.duracionMinutos} min
                            <span aria-hidden="true"> · </span>
                            {entrenamiento.categoria}
                          </p>
                          <button
                            className="boton-quitar-sesion"
                            type="button"
                            aria-label={`Quitar ${entrenamiento.titulo} del ${dia}`}
                            onClick={() => quitarSesion(sesion.id)}
                          >
                            Quitar
                          </button>
                        </article>
                      )
                    })
                  )}
                </div>
              </section>
            )
          })}
        </div>
      </section>

      <section className="resumen-rutina" aria-labelledby="titulo-resumen-rutina">
        <div className="titulo-resumen-rutina">
          <p className="sobrelinea">Tu avance planificado</p>
          <h2 id="titulo-resumen-rutina">Resumen de la semana</h2>
        </div>
        <dl className="metricas-rutina">
          <div>
            <dt>Sesiones</dt>
            <dd>{resumen.sesiones}</dd>
          </div>
          <div>
            <dt>Duración total</dt>
            <dd>{resumen.minutos}<span> min</span></dd>
          </div>
          <div>
            <dt>Ejercicios</dt>
            <dd>{resumen.ejercicios}</dd>
          </div>
          <div>
            <dt>Calorías estimadas</dt>
            <dd>{resumen.calorias}<span> kcal</span></dd>
          </div>
        </dl>
      </section>
    </section>
  )
}

export default MiRutina
