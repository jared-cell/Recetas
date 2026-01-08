import React from 'react'
import PageTemplate from '../components/PageTemplate'

export default function MisRecetasEnviadas(){
  const items = [
    {title:'Tarta de Manzana', desc:'Postre clásico', img:'/designs/page_004.png'},
    {title:'Lasaña de Carne', desc:'Rica y cremosa', img:'/designs/page_004.png'}
  ]
  return (
    <PageTemplate title="Mis Recetas Enviadas" img="/designs/page_008.png">
      <div style={{display:'flex', flexDirection:'column', gap:12}}>
        {items.map((it,i)=>(
          <div key={i} style={{display:'flex', alignItems:'center', gap:12, padding:12, border:'1px solid var(--border)', borderRadius:8}}>
            <img src={it.img} alt="" style={{width:96,height:64,objectFit:'cover',borderRadius:6}} />
            <div style={{flex:1}}>
              <div style={{fontWeight:700}}>{it.title}</div>
              <div style={{color:'var(--muted)',fontSize:13}}>{it.desc}</div>
            </div>
            <div>
              <button className="btn primary">Ver receta</button>
            </div>
          </div>
        ))}
      </div>
    </PageTemplate>
  )
}

