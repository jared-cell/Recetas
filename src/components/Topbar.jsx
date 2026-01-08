import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Topbar(){
  const nav = useNavigate()
  return (
    <div className="topbar">
      <div className="left">
        <button className="btn ghost" onClick={() => nav('/')}>Inicio</button>
        <div className="search">
          <input style={{border:'none', background:'transparent', outline:'none'}} placeholder="Buscar..." />
        </div>
      </div>
      <div className="actions">
        <div style={{fontSize:13,color:'#6b7280'}}>Admin</div>
        <button className="btn">Perfil</button>
      </div>
    </div>
  )
}
