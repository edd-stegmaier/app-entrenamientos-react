import { useQuery } from '@apollo/client/react'
import { Link, useParams } from 'react-router'
import DetalleEntrenamiento from '../components/DetalleEntrenamiento.jsx'
import { OBTENER_DETALLE_ENTRENAMIENTO } from '../graphql/operaciones.js'

function EntrenamientoDetalle() {
  const { id } = useParams()
  const { data, loading, error, refetch } = useQuery(
    OBTENER_DETALLE_ENTRENAMIENTO,
    { variables: { id }, skip: !id },
  )

  return (
    <section className="pagina-entrenamientos pagina-detalle">
      <Link
        className="enlace-volver"
        data-cy="volver-entrenamientos"
        to="/entrenamientos"
      >
        ← Volver a entrenamientos
      </Link>

      {loading && (
        <p className="estado-carga" role="status">
          Cargando entrenamiento...
        </p>
      )}

      {error && (
        <div className="estado-error" role="alert">
          <p>No se pudo cargar el entrenamiento. {error.message}</p>
          <button type="button" onClick={() => refetch()}>
            Reintentar
          </button>
        </div>
      )}

      {!loading && !error && !data?.entrenamiento && (
        <p className="mensaje-sin-resultado" role="alert">
          No encontramos un entrenamiento con ese identificador.
        </p>
      )}

      {!loading && !error && data?.entrenamiento && (
        <DetalleEntrenamiento entrenamiento={data.entrenamiento} />
      )}
    </section>
  )
}

export default EntrenamientoDetalle
