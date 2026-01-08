import React from 'react'
import PageTemplate from '../components/PageTemplate'

export default function GestionCategorias(){
  return (
    <PageTemplate title="Gestión de Categorías" img="/designs/page_003.png">
      <table className="table">
        <thead><tr><th>Categoría</th><th>Recetas</th><th>Acciones</th></tr></thead>
        <tbody>
          <tr><td>Postres</td><td>12</td><td><button className="btn">Editar</button></td></tr>
          <tr><td>Ensaladas</td><td>7</td><td><button className="btn">Editar</button></td></tr>
        </tbody>
      </table>
    </PageTemplate>
  )
}
