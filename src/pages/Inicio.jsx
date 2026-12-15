import { Link } from 'react-router'

function Inicio() {
  return (
    <section className="pagina-inicio">
      <p className="sobrelinea">Muévete a tu manera</p>
      <h1>Haz espacio para sentirte bien.</h1>
      <p className="introduccion-entrenamientos">
        Encuentra una rutina sencilla para empezar hoy y avanzar a tu propio ritmo.
      </p>
      <Link className="enlace-principal" to="/entrenamientos">
        Explorar entrenamientos
      </Link>
    </section>
  )
}

export default Inicio
