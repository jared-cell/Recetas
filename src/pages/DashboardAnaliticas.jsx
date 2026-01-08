import React from 'react'
import PageTemplate from '../components/PageTemplate'

export default function DashboardAnaliticas(){
  return (
    <PageTemplate title="Analíticas" img="/designs/page_006.png">
      <div className="grid" style={{marginTop:8}}>
        <div className="widget"><h3>1,250</h3><p>Recetas totales</p></div>
        <div className="widget"><h3>15</h3><p>Categorías</p></div>
        <div className="widget"><h3>8,345</h3><p>Usuarios</p></div>
      </div>

      <div style={{marginTop:18}}>
        <div className="panel" style={{padding:14}}>
          <h4 style={{margin:0}}>Gráficas resumen (placeholder)</h4>
          <div style={{height:180, background:'#f8fafc', marginTop:12, borderRadius:8}} />
        </div>
      </div>
    </PageTemplate>
  )
}
