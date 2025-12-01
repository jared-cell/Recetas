import React, { useState } from "react";
import "../styles/Global.css";


function Login({ cambiarPagina }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const manejarSubmit = (e) => {
    e.preventDefault();
    alert(`Iniciando sesión con: ${email}`);
  };

  return (
    <div className="form-container">
      <h2>Iniciar Sesión</h2>
      <form onSubmit={manejarSubmit}>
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

        <button type="submit">Entrar</button>

        <p style={{ textAlign: "center", marginTop: "1rem" }}>
          ¿No tienes una cuenta?{" "}
          <button
            type="button"
            className="link-button"
            onClick={() => cambiarPagina("register")}
          >
            Regístrate aquí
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

export default Login;
