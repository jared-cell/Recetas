import React, {useEffect, useState} from 'react'
import PageTemplate from '../components/PageTemplate'
import { useSearchParams } from 'react-router-dom'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../firebase/config'

export default function RecetaIndividual(){
  const [search] = useSearchParams()
  const id = search.get('id') // recibir id por query param ?id=xxx
  const [receta, setReceta] = useState(null)

  useEffect(() => {
    async function load() {
      if (!id) return
      try {
        const snap = await getDoc(doc(db, 'recetas', id))
        if (snap.exists()) setReceta({ id: snap.id, ...snap.data() })
      } catch(err) { console.error(err) }
    }
    load()
  }, [id])

  if (!id) return <PageTemplate title="Receta" img="/designs/page_010.png"><p>ID de receta no proporcionado.</p></PageTemplate>

  return (
    <PageTemplate title={receta ? receta.title : 'Cargando...'} img="/designs/page_010.png">
      {receta ? (
        <div style={{display:'flex',gap:18}}>
          <div style={{flex:2}}>
            <h2>{receta.title}</h2>
            <p style={{color:'var(--muted)'}}>Detalles de la receta</p>
            <h4>Ingredientes</h4>
            <ul style={{color:'var(--muted)'}}>
              {receta.ingredients.split('\n').map((l,i)=>(<li key={i}>{l}</li>))}
            </ul>
          </div>
          <div style={{width:320}}>
            <div className="panel" style={{padding:12}}>
              <h4>Preparación</h4>
              <ol style={{color:'var(--muted)'}}>
                {receta.steps.split('\n').map((s,i)=>(<li key={i}>{s}</li>))}
              </ol>
            </div>
          </div>
        </div>
      ) : <p>Cargando receta...</p>}
    </PageTemplate>
  )
}
