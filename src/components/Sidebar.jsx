import React from 'react'
import { NavLink } from 'react-router-dom'

const items = [
  {to:'/datos-curiosos',label:'Datos Curiosos'},
  {to:'/usuarios',label:'Usuarios'},
  {to:'/categorias',label:'Categorías'},
  {to:'/detalle-receta',label:'Detalle de Receta'},
  {to:'/recetas',label:'Recetas'},
  {to:'/analiticas',label:'Analíticas'},
  {to:'/mi-cuenta',label:'Mi Cuenta'},
  {to:'/mis-enviadas',label:'Mis Envíos'},
  {to:'/agregar-receta',label:'Agregar Receta'},
  {to:'/receta',label:'Receta Completa'},
  {to:'/galeria',label:'Galería'},
  {to:'/destacadas',label:'Destacadas'}
]

export default function Sidebar(){
  return (
    <aside className="sidebar" aria-label="Sidebar">
      <div>
        <div className="brand">RecestasCookio <small>Admin</small></div>
        <div style={{fontSize:12,color:'#6b7280'}}>Panel de administración</div>
      </div>
      <nav className="nav">
        {items.map(i => (
          <NavLink key={i.to} to={i.to} className={({isActive}) => isActive ? 'active' : ''}>
            {i.label}
          </NavLink>
        ))}
      </nav>
      <div style={{marginTop:'auto',fontSize:13,color:'#94a3b8'}}>Configuración · Cerrar sesión</div>
    </aside>
  )
}
