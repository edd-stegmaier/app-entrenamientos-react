import ListaEntrenamientos from '../components/ListaEntrenamientos.jsx'

function Entrenamientos() {
  return (
    <section className="pagina-entrenamientos" aria-labelledby="titulo-entrenamientos">
      <p className="sobrelinea">Encuentra tu ritmo</p>
      <h1 id="titulo-entrenamientos">Entrenamientos para cada día</h1>
      <p className="introduccion-entrenamientos">
        Explora rutinas de fuerza, cardio y movilidad para moverte a tu manera.
      </p>
      <ListaEntrenamientos />
    </section>
  )
}

export default Entrenamientos
