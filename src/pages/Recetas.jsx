import '../styles/inicioUsuario.css'
import { Link, useNavigate } from 'react-router-dom'
import {
  FaHome,
  FaUtensils,
  FaList,
  FaLightbulb,
  FaUser,
  FaSignOutAlt
} from 'react-icons/fa'

export default function InicioUsuario() {
  const navigate = useNavigate()

  // Función para cerrar sesión
  const handleLogout = () => {
    // Aquí puedes limpiar token o estado de usuario
    navigate('/login') // Redirige a login
  }

  return (
    <div className="layout">

      {/* SIDEBAR */}
      <aside className="sidebar">
        <h2 className="logo">🍽️ Recetas</h2>

        <nav className="menu">
          <Link to="/">
            <FaHome /> <span>Inicio</span>
          </Link>

          <Link to="/recetas">
            <FaUtensils /> <span>Recetas</span>
          </Link>

          <Link to="/categorias">
            <FaList /> <span>Categorías</span>
          </Link>

          <Link to="/curiosidades">
            <FaLightbulb /> <span>Datos Curiosos</span>
          </Link>

          <Link to="/mi-cuenta">
            <FaUser /> <span>Mi Cuenta</span>
          </Link>
        </nav>

        {/* CERRAR SESIÓN */}
        <button className="logout" onClick={handleLogout}>
          <FaSignOutAlt /> Cerrar sesión
        </button>
      </aside>

      {/* CONTENIDO */}
      <div className="main">

        {/* TOPBAR */}
        <header className="topbar">
          <h1>Inicio</h1>
        </header>

        {/* DASHBOARD */}
        <section className="content">

          <div className="stats">
            <div className="stat-card">
              <p>Total de Recetas</p>
              <h2>1,250</h2>
            </div>

            <div className="stat-card">
              <p>Recetas Pendientes</p>
              <h2>15</h2>
            </div>

            <div className="stat-card">
              <p>Categorías</p>
              <h2>24</h2>
            </div>
          </div>

          <h2 className="section-title">Accesos rápidos</h2>

          <div className="quick">
            <Link className="quick-card" to="/recetas">Gestionar Recetas</Link>
            <Link className="quick-card" to="/solicitudes">Solicitudes</Link>
            <Link className="quick-card" to="/categorias">Categorías</Link>
            <Link className="quick-card" to="/usuarios">Usuarios</Link>
            <Link className="quick-card" to="/curiosidades">Datos Curiosos</Link>
          </div>

        </section>

        {/* TOP-LINKS */}
        <nav className="top-links">
          <Link className="link" to="/mis-recetas">Mis Recetas</Link>
          <Link className="link active" to="/buscar-recetas">Buscar Recetas</Link>
          <Link className="link" to="/crear-receta">Crear Nueva</Link>
        </nav>

      </div>
    </div>
  )
}
