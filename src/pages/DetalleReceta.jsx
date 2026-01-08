import React from 'react'
import PageTemplate from '../components/PageTemplate'

export default function DetalleReceta(){
  return (
    <PageTemplate title="Detalle de Receta" img="/designs/page_004.png">
      <div style={{display:'flex',gap:16}}>
        <div style={{flex:2}}>
          <h3>Tarta de Manzana Clásica</h3>
          <p style={{color:'var(--muted)'}}>Ingredientes y preparación resumida.</p>
        </div>
        <div style={{width:260}}>
          <div style={{background:'#fff',padding:12,borderRadius:8,border:'1px solid var(--border)'}}>
            <h4 style={{margin:0}}>Ingredientes</h4>
            <ul style={{marginTop:8,color:'var(--muted)'}}>
              <li>Manzanas</li>
              <li>Harina</li>
              <li>Azúcar</li>
            </ul>
          </div>
        </div>
      </div>
    </PageTemplate>
  )
}
