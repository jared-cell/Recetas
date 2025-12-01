import React, { useState } from "react";
import Home from "./components/pages/Home";
import Recetas from "./components/pages/Recetas";
import Login from "./components/pages/Login";
import Register from "./components/pages/Register";
import DatosCuriosos from "./components/pages/DatosCuriosos";

import "./index.css";

function App() {
  const [pagina, setPagina] = useState("home");

  const cambiarPagina = (nuevaPagina) => {
    setPagina(nuevaPagina);
  };

  return (
    <>
      {pagina === "home" && <Home cambiarPagina={cambiarPagina} />}
      {pagina === "recetas" && <Recetas cambiarPagina={cambiarPagina} />}
      {pagina === "login" && <Login cambiarPagina={cambiarPagina} />}
      {pagina === "register" && <Register cambiarPagina={cambiarPagina} />}
      {pagina === "datos" && <DatosCuriosos cambiarPagina={cambiarPagina} />}
    </>
  );
}

export default App;
