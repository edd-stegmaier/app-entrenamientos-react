function DetalleEntrenamiento({ entrenamiento }) {
  return (
    <article className="detalle-entrenamiento">
      <p className="sobrelinea">Tu sesión</p>
      <h1 data-cy="detalle-entrenamiento-titulo">
        {entrenamiento.id.replaceAll('-', ' ')}
      </h1>
      <p className="introduccion-entrenamientos">{entrenamiento.descripcion}</p>

      <p className="dato-calorias" data-cy="detalle-calorias">
        <strong>{entrenamiento.caloriasQuemadas}</strong>
        <span>calorías estimadas</span>
      </p>

      <section className="seccion-ejercicios" aria-labelledby="titulo-ejercicios">
        <h2 id="titulo-ejercicios">Ejercicios de la rutina</h2>
        {entrenamiento.ejercicios.length > 0 ? (
          <ol className="lista-ejercicios">
            {entrenamiento.ejercicios.map((ejercicio, indice) => (
              <li
                key={`${ejercicio.nombre}-${indice}`}
                data-cy="ejercicio-item"
              >
                <span>{ejercicio.nombre}</span>
                <strong>{ejercicio.repeticiones} repeticiones</strong>
              </li>
            ))}
          </ol>
        ) : (
          <p>Esta rutina todavía no tiene ejercicios registrados.</p>
        )}
      </section>
    </article>
  )
}

export default DetalleEntrenamiento
