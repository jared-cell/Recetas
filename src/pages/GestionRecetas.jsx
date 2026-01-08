import React from 'react'
import PageTemplate from '../components/PageTemplate'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { requireAuth } from '../utils/requireAuth'

export default function GestionRecetas(){
  const nav = useNavigate()
  const { user, loading } = useAuth()

  if (loading) return null

  const handleCrearReceta = () => {
    if (!requireAuth(user, nav, '/agregar-receta')) return
    nav('/agregar-receta')
  }

  return (
    <PageTemplate title="Gestión de Recetas" img="/designs/page_005.png">
      <div style={{display:'flex',gap:16}}>
        <div style={{flex:1}}>
          <div style={{marginBottom:12, display:'flex', gap:8}}>
            <input
              placeholder="Buscar receta..."
              style={{
                flex:1,
                padding:10,
                borderRadius:8,
                border:'1px solid var(--border)'
              }}
            />

            {/* BOTÓN PROTEGIDO */}
            <button className="btn primary" onClick={handleCrearReceta}>
              Crear nueva receta
            </button>
          </div>

          <table className="table">
            <thead>
              <tr>
                <th>Título</th>
                <th>Categoría</th>
                <th>Autor</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Tarta de Manzana</td>
                <td>Postres</td>
                <td>Juana</td>
                <td><span className="badge green">Publicado</span></td>
                <td><button className="btn">Editar</button></td>
              </tr>
              <tr>
                <td>Sopa de Lentejas</td>
                <td>Vegan</td>
                <td>Carlos</td>
                <td><span className="badge green">Publicado</span></td>
                <td><button className="btn">Editar</button></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div style={{width:320}}>
          <div className="widget">
            <h3>Filtros</h3>
            <select
              style={{
                width:'100%',
                padding:10,
                borderRadius:8,
                border:'1px solid var(--border)'
              }}
            >
              <option>Todos</option>
            </select>
          </div>
        </div>
      </div>
    </PageTemplate>
  )
}