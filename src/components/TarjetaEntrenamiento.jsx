import { Link } from 'react-router'

function TarjetaEntrenamiento({ entrenamiento }) {
  return (
    <article className="tarjeta-entrenamiento" data-cy="entrenamiento-card">
      <p className="etiqueta-categoria">{entrenamiento.categoria}</p>
      <h2 data-cy="entrenamiento-titulo">{entrenamiento.titulo}</h2>
      <p className="duracion-entrenamiento">
        Duración: {entrenamiento.duracionMinutos} min
      </p>
      {Number.isInteger(entrenamiento.cantidadEjercicios) &&
        Number.isFinite(entrenamiento.caloriasQuemadas) && (
          <p className="metadatos-entrenamiento">
            {entrenamiento.cantidadEjercicios} ejercicios
            <span aria-hidden="true"> · </span>
            {entrenamiento.caloriasQuemadas} kcal aprox.
          </p>
        )}
      <Link
        className="enlace-detalle"
        data-cy="ver-detalle"
        to={`/entrenamientos/${entrenamiento.id}`}
      >
        Ver entrenamiento
      </Link>
      <Link
        className="enlace-planificar"
        to={`/mi-rutina?entrenamiento=${entrenamiento.id}`}
      >
        Añadir a mi rutina
      </Link>
    </article>
  )
}

export default TarjetaEntrenamiento
