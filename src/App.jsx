import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase/config";

import InicioUsuario from "./pages/InicioUsuario";
import Login from "./pages/Login";
import Registro from "./pages/Registro";

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) return <p>Cargando...</p>;

  return (
    <Router>
      <Routes>
        {/* Ruta principal: InicioUsuario siempre accesible */}
        <Route path="/" element={<InicioUsuario />} />

        {/* Login y Registro: solo si no hay usuario */}
        <Route
          path="/login"
          element={!user ? <Login /> : <Navigate to="/" />}
        />
        <Route
          path="/registro"
          element={!user ? <Registro /> : <Navigate to="/" />}
        />

        {/* Cualquier otra ruta: redirige a InicioUsuario */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}
