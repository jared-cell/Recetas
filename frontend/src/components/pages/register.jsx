import React, { useState } from "react";
import "../styles/Global.css";


function Register({ cambiarPagina }) {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const manejarRegistro = (e) => {
    e.preventDefault();
    alert(`Registrando a: ${nombre} (${email})`);
  };

  return (
    <div className="form-container">
      <h2>Crear cuenta</h2>
      <form onSubmit={manejarRegistro}>
        <label>Nombre completo:</label>
        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />

        <label>Correo electrónico:</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Contraseña:</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Registrarse</button>

        <p style={{ textAlign: "center", marginTop: "1rem" }}>
          ¿Ya tienes cuenta?{" "}
          <button
            type="button"
            className="link-button"
            onClick={() => cambiarPagina("login")}
          >
            Inicia sesión aquí
          </button>
        </p>

        <p style={{ textAlign: "center", marginTop: "1rem" }}>
          <button
            type="button"
            className="link-button"
            onClick={() => cambiarPagina("home")}
          >
            ← Volver al inicio
          </button>
        </p>
      </form>
    </div>
  );
}

export default Register;
