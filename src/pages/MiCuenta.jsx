import React, {useState} from 'react'
import PageTemplate from '../components/PageTemplate'

export default function MiCuenta(){
  const [name,setName] = useState('Laura Morales')
  const [email,setEmail] = useState('laura@example.com')

  return (
    <PageTemplate title="Mi Cuenta" img="/designs/page_007.png">
      <div style={{maxWidth:680}}>
        <div style={{marginBottom:10}}>
          <label className="form-label">Nombre</label>
          <input value={name} onChange={(e)=>setName(e.target.value)} style={{width:'100%',padding:10,borderRadius:8,border:'1px solid var(--border)'}}/>
        </div>
        <div style={{marginBottom:10}}>
          <label className="form-label">Email</label>
          <input value={email} onChange={(e)=>setEmail(e.target.value)} style={{width:'100%',padding:10,borderRadius:8,border:'1px solid var(--border)'}}/>
        </div>
        <div style={{display:'flex',gap:8}}>
          <button className="btn primary">Guardar</button>
          <button className="btn">Eliminar cuenta</button>
        </div>
      </div>
    </PageTemplate>
  )
}
