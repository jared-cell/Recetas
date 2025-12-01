import React from "react";
import "../styles/Global.css"; // Mantén aquí si tus estilos globales incluyen recetas

function Recetas({ cambiarPagina }) {
  const recetas = [
    {
      id: 1,
      titulo: "Pasta Alfredo",
      descripcion: "Cremosa, deliciosa y perfecta para una cena rápida.",
      imagen: "https://i.ibb.co/Tq2H3tV/pasta.jpg",
    },
    {
      id: 2,
      titulo: "Hamburguesa Clásica",
      descripcion: "Jugosa, llena de sabor y fácil de preparar.",
      imagen: "https://i.ibb.co/1Q5xgZL/hamburguesa.jpg",
    },
    {
      id: 3,
      titulo: "Sopa de Tomate",
      descripcion: "Caliente, suave y perfecta para el invierno.",
      imagen: "https://i.ibb.co/hCj2m8H/sopa.jpg",
    },
  ];

  return (
    <div className="recetas-page-container">
      <header className="header">
        <h1 onClick={() => cambiarPagina("home")}>🍽️ Recetas de Comidas</h1>
        <nav>
          <button onClick={() => cambiarPagina("home")}>Inicio</button>
          <button onClick={() => cambiarPagina("recetas")}>Recetas</button>
          <button onClick={() => cambiarPagina("datos")}>Datos Curiosos</button>
          <button onClick={() => cambiarPagina("login")}>Iniciar Sesión</button>
          <button onClick={() => cambiarPagina("register")}>Registrarse</button>
        </nav>
      </header>

      <section className="hero">
        <h2>Recetas para inspirarte</h2>
        <p>Encuentra platos deliciosos para cualquier ocasión 🍲🍔🍝</p>
      </section>

      <section className="recetas-page-grid-section">
        <div className="recetas-page-grid">
          {recetas.map((r) => (
            <div key={r.id} className="recetas-page-card">
              <img src={r.imagen} alt={r.titulo} />
              <h3>{r.titulo}</h3>
              <p>{r.descripcion}</p>
              <button onClick={() => alert(`Mostrando receta de ${r.titulo}`)}>
                Ver receta
              </button>
            </div>
          ))}
        </div>
      </section>

      <footer>
        <p>© 2025 Recetas de Comidas — Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}

export default Recetas;
