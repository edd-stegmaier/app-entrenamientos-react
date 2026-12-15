import { Link, NavLink, Route, Routes } from 'react-router'
import './App.css'
import Entrenamientos from './pages/Entrenamientos.jsx'
import EntrenamientoDetalle from './pages/EntrenamientoDetalle.jsx'
import Inicio from './pages/Inicio.jsx'
import MiRutina from './pages/MiRutina.jsx'
import PaginaNoEncontrada from './pages/PaginaNoEncontrada.jsx'

function App() {
  return (
    <div className="aplicacion">
      <header className="encabezado-sitio">
        <Link className="marca" to="/" aria-label="Pulso, inicio">
          <span className="marca-icono" aria-hidden="true">P</span>
          <span>Pulso</span>
        </Link>
        <nav aria-label="Navegación principal">
          <NavLink to="/" end>Inicio</NavLink>
          <NavLink to="/entrenamientos">Entrenamientos</NavLink>
          <NavLink to="/mi-rutina">Mi rutina</NavLink>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/entrenamientos" element={<Entrenamientos />} />
          <Route path="/mi-rutina" element={<MiRutina />} />
          <Route path="/entrenamientos/:id" element={<EntrenamientoDetalle />} />
          <Route path="*" element={<PaginaNoEncontrada />} />
        </Routes>
      </main>

      <footer className="pie-sitio">
        <p>Muévete a tu ritmo.</p>
      </footer>
    </div>
  )
}

export default App
