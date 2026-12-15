import { useEffect, useState } from 'react'
import { obtenerEntrenamientos } from '../controller/obtenerEntrenamientos.js'
import TarjetaEntrenamiento from './TarjetaEntrenamiento.jsx'

function ListaEntrenamientos() {
  const [entrenamientos, setEntrenamientos] = useState([])
  const [estado, setEstado] = useState('cargando')
  const [error, setError] = useState('')
  const [intento, setIntento] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    obtenerEntrenamientos({ signal: controller.signal }).then(
      (resultados) => {
        if (controller.signal.aborted) return
        setEntrenamientos(resultados)
        setEstado(resultados.length === 0 ? 'vacio' : 'listo')
      },
      (errorCarga) => {
        if (controller.signal.aborted) return
        setError(errorCarga.message)
        setEstado('error')
      },
    )
    return () => controller.abort()
  }, [intento])

  function reintentar() {
    setEstado('cargando')
    setError('')
    setIntento((actual) => actual + 1)
  }

  if (estado === 'cargando') {
    return <p className="estado-carga" role="status">Cargando entrenamientos...</p>
  }

  if (estado === 'error') {
    return (
      <div className="estado-error" role="alert">
        <p>{error}</p>
        <button type="button" onClick={reintentar}>
          Reintentar
        </button>
      </div>
    )
  }

  if (estado === 'vacio') {
    return (
      <p className="estado-vacio" role="status">
        Todavía no hay entrenamientos disponibles.
      </p>
    )
  }

  return (
    <div className="cuadricula-entrenamientos">
      {entrenamientos.map((entrenamiento) => (
        <TarjetaEntrenamiento
          key={entrenamiento.id}
          entrenamiento={entrenamiento}
        />
      ))}
    </div>
  )
}

export default ListaEntrenamientos
