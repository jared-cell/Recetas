import React from "react";
import "../styles/Global.css";

function DatosCuriosos({ cambiarPagina }) {
  const datos = [
    {
      id: 1,
      titulo: "🍫 El chocolate era usado como moneda",
      texto: "En la antigua civilización maya, los granos de cacao eran tan valiosos que se usaban como dinero.",
      imagen: "https://i.ibb.co/GWGTS1P/chocolate.jpg",
    },
    {
      id: 2,
      titulo: "🍕 La pizza margarita tiene un significado oculto",
      texto: "Sus ingredientes representan la bandera de Italia: rojo (tomate), blanco (mozzarella) y verde (albahaca).",
      imagen: "https://i.ibb.co/LpXgqbr/pizza.jpg",
    },
    {
      id: 3,
      titulo: "🍉 La sandía es 92% agua",
      texto: "Por eso es una de las frutas más hidratantes que existen. ¡Perfecta para el verano!",
      imagen: "https://i.ibb.co/QQpz3tG/sandia.jpg",
    },
  ];

  return (
    <div className="datos-container">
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
        <h2>Datos Curiosos de la Comida</h2>
        <p>Conoce hechos sorprendentes sobre tus alimentos favoritos 🍉🍕🍫</p>
      </section>

      <section className="datos-lista">
        <div className="datos-grid">
          {datos.map((d) => (
            <div key={d.id} className="card">
              <img src={d.imagen} alt={d.titulo} />
              <h3>{d.titulo}</h3>
              <p>{d.texto}</p>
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

export default DatosCuriosos;
