import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../firebase/config";
import { doc, setDoc } from "firebase/firestore";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

export default function Registro() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Crear usuario en Firebase Auth
      const cred = await createUserWithEmailAndPassword(auth, email, password);

      // Guardar info extra en Firestore
      await setDoc(doc(db, "usuarios", cred.user.uid), {
        email,
        creado: new Date(),
        rol: "usuario" // por defecto todos los registros son usuario normal
      });

      navigate("/inicio"); // redirige a dashboard de usuario
    } catch (err) {
      // Manejar errores específicos de Firebase
      switch (err.code) {
        case "auth/email-already-in-use":
          setError("El correo ya está en uso");
          break;
        case "auth/invalid-email":
          setError("Correo inválido");
          break;
        case "auth/weak-password":
          setError("La contraseña debe tener al menos 6 caracteres");
          break;
        default:
          setError("Error al crear la cuenta");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-box" onSubmit={handleRegister}>
        <h2>Registro</h2>

        {error && <p className="error">{error}</p>}

        <input
          type="email"
          placeholder="Correo"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Creando cuenta..." : "Crear cuenta"}
        </button>

        <p onClick={() => navigate("/login")}>
          ¿Ya tienes cuenta? <span>Inicia sesión</span>
        </p>
      </form>
    </div>
  );
}
