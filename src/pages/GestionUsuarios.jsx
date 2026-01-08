import React from 'react'
import PageTemplate from '../components/PageTemplate'

export default function GestionUsuarios(){
  return (
    <PageTemplate title="Gestión de Usuarios" img="/designs/page_002.png">
      <table className="table">
        <thead>
          <tr><th>Usuario</th><th>Rol</th><th>Estado</th><th>Acciones</th></tr>
        </thead>
        <tbody>
          <tr><td>Elena García</td><td>Administrador</td><td><span className="badge green">Activo</span></td><td><button className="btn">Ver</button></td></tr>
          <tr><td>Carlos Martínez</td><td>Usuario</td><td><span className="badge yellow">Pendiente</span></td><td><button className="btn">Ver</button></td></tr>
        </tbody>
      </table>
    </PageTemplate>
  )
}
