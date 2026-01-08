import React from 'react'
import PageTemplate from '../components/PageTemplate'
import { useNavigate } from 'react-router-dom'

export default function DashboardDatosCuriosos(){
  const nav = useNavigate()
  return (
    <PageTemplate title="Gestión de Datos Curiosos" img="/designs/page_001.png">
      <div style={{display:'flex', gap:16}}>
        <div style={{flex:1}}>
          <div style={{marginBottom:12}}>
            <input placeholder="Buscar por palabra clave o categoría..." style={{width:'100%',padding:10,borderRadius:8,border:'1px solid var(--border)'}}/>
          </div>
          <div className="panel" style={{padding:0}}>
            <table className="table">
              <thead>
                <tr>
                  <th>Título</th>
                  <th>Categoría</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Dato Curioso ejemplo</td>
                  <td>General</td>
                  <td><span className="badge green">Publicado</span></td>
                  <td><button className="btn">Editar</button></td>
                </tr>
                <tr>
                  <td>Otro Dato</td>
                  <td>Tips</td>
                  <td><span className="badge yellow">Borrador</span></td>
                  <td><button className="btn">Editar</button></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div style={{width:320}}>
          <div className="widget">
            <h3>Acceso Rápido</h3>
            <div style={{marginTop:10,display:'flex',flexDirection:'column',gap:8}}>
              <button className="btn primary" onClick={() => nav('/recetas')}>Gestionar Recetas</button>
              <button className="btn ghost" onClick={() => nav('/categorias')}>Administrar Categorías</button>
            </div>
          </div>
        </div>
      </div>
    </PageTemplate>
  )
}
