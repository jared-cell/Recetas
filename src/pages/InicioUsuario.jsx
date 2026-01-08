import React from "react";
import "../styles/inicioUsuario.css";

export default function InicioUsuario() {
  const recetas = [
    {
      nombre: "Pasta Carbonara",
      tipo: "Italiana",
      tiempo: "30 min",
      imagen: "https://images.unsplash.com/photo-1604908177523-026f0b37a223?auto=format&fit=crop&w=800&q=80",
    },
    {
      nombre: "Tacos al Pastor",
      tipo: "Mexicana",
      tiempo: "45 min",
      imagen: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=800&q=80",
    },
    {
      nombre: "Sopa de Tomate y Albahaca",
      tipo: "Vegetariana",
      tiempo: "25 min",
      imagen: "https://images.unsplash.com/photo-1617196036070-3c4f6d264b69?auto=format&fit=crop&w=800&q=80",
    },
    {
      nombre: "Pollo al Horno con Limón",
      tipo: "Principal",
      tiempo: "60 min",
      imagen: "https://images.unsplash.com/photo-1604908177523-026f0b37a223?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <div className="inicio-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">RecipeApp</div>
        <nav>
          <a href="#" className="active">Inicio</a>
          <a href="#">Buscar Recetas</a>
          <a href="#">Agregar Receta</a>
          <a href="#">Mis Recetas Enviadas</a>
          <a href="#">Mi Cuenta</a>
        </nav>
        <button className="logout">Cerrar Sesión</button>
      </aside>

      {/* Main */}
      <main className="main-content">
        <header>
          <h1>Recetas Destacadas</h1>
        </header>

        <section className="recetas-grid">
          {recetas.map((receta, index) => (
            <div key={index} className="receta-card">
              <div
                className="receta-imagen"
                style={{ backgroundImage: `url(${receta.imagen})` }}
              ></div>
              <div className="receta-info">
                <p className="nombre">{receta.nombre}</p>
                <p className="tipo">{receta.tipo}, {receta.tiempo}</p>
                <button className="ver-receta">Ver Receta</button>
              </div>
            </div>
          ))}
        </section>

        <footer>
          <a href="#">Sobre Nosotros</a>
          <a href="#">Contacto</a>
          <a href="#">Términos de Servicio</a>
          <p>© 2026 RecipeApp. Todos los derechos reservados.</p>
        </footer>
      </main>
    </div>
  );
}
