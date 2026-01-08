import React from 'react'
import PageTemplate from '../components/PageTemplate'

export default function GaleriaRecetas(){
  const cards = new Array(8).fill(0).map((_,i)=>({
    title: ['Paella Valenciana','Tarta de Queso','Gazpacho Andaluz','Ensalada César'][i%4],
    img:'/designs/page_010.png'
  }))

  return (
    <PageTemplate title="Galería de Recetas" img="/designs/page_011.png">
      <div className="cards">
        {cards.map((c,i)=>(
          <div className="card" key={i}>
            <img src={c.img} alt={c.title} />
            <div className="card-body">
              <div className="card-title">{c.title}</div>
              <div className="card-meta">Postre · 45 min</div>
              <div style={{ marginTop:'auto' }}>
                <button style={{ width:'100%' }}>Ver Receta</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageTemplate>
  )
}
