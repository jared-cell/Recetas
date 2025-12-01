import React from "react";
import "../styles/Global.css";


function Home({ cambiarPagina }) {
  const recetasEjemplo = [
    {
      id: 1,
      titulo: "Tacos de Pollo",
      descripcion: "Deliciosos tacos de pollo con guacamole y limón.",
      imagen: "https://i.ibb.co/tHv3mZy/tacos.jpg",
    },
    {
      id: 2,
      titulo: "Ensalada César",
      descripcion: "Fresca y crujiente, perfecta para el almuerzo.",
      imagen: "https://i.ibb.co/pbJCD4Z/ensalada.jpg",
    },
    {
      id: 3,
      titulo: "Brownies de Chocolate",
      descripcion: "Suaves, esponjosos y llenos de sabor.",
      imagen: "https://i.ibb.co/vXj8Z4Y/brownies.jpg",
    },
  ];

  return (
    <div className="home-container">
      <header className="header">
        <h1 onClick={() => cambiarPagina("home")}>    FOODLOOT</h1>
        <nav>
          <button onClick={() => cambiarPagina("home")}>Inicio</button>
          <button onClick={() => cambiarPagina("recetas")}>Recetas</button>

          <button onClick={() => cambiarPagina("datos")}>Datos Curiosos</button>
          <button onClick={() => cambiarPagina("login")}>Iniciar Sesión</button>
          <button onClick={() => cambiarPagina("register")}>Registrarse</button>
        </nav>
      </header>

      <section className="hero">
        <h2>Bienvenido a la comunidad culinaria</h2>
        <p>Explora, comparte y disfruta recetas del mundo 🌎</p>
      </section>

      <section className="recetas">
        <h2>Recetas Populares</h2>
        <div className="recetas-grid">
          {recetasEjemplo.map((r) => (
            <div key={r.id} className="card">
              <img src={r.imagen} alt={r.titulo} />
              <h3>{r.titulo}</h3>
              <p>{r.descripcion}</p>
              <button>Ver receta</button>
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

export default Home;
