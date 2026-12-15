import { Link } from 'react-router'

function PaginaNoEncontrada() {
  return (
    <section className="pagina-inicio">
      <p className="sobrelinea">Página no encontrada</p>
      <h1>Esta ruta no está disponible.</h1>
      <Link className="enlace-principal" to="/entrenamientos">
        Volver a entrenamientos
      </Link>
    </section>
  )
}

export default PaginaNoEncontrada
