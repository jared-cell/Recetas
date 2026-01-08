import React from 'react'
import PageTemplate from '../components/PageTemplate'

export default function RecetasDestacadas(){
  const items = new Array(8).fill(0).map((_,i)=>({
    title:`Receta ${i+1}`,
    img:'/designs/page_010.png'
  }))
  return (
    <PageTemplate title="Recetas Destacadas" img="/designs/page_012.png">
      <div className="cards">
        {items.map((it,i)=>(
          <div key={i} className="card">
            <img src={it.img} alt="" />
            <div className="card-body">
              <div className="card-title">{it.title}</div>
              <div className="card-meta">Descripción breve</div>
              <div style={{marginTop:'auto'}}><button className="btn primary" style={{width:'100%'}}>Ver Receta</button></div>
            </div>
          </div>
        ))}
      </div>
    </PageTemplate>
  )
}
