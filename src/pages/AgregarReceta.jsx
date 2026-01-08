import React, {useState} from 'react'
import PageTemplate from '../components/PageTemplate'
import { useNavigate } from 'react-router-dom'
import { addDoc, collection } from 'firebase/firestore'
import { db } from '../firebase/config'

export default function AgregarReceta(){
  const nav = useNavigate()
  const [title,setTitle] = useState('')
  const [ingredients,setIngredients] = useState('')
  const [steps,setSteps] = useState('')

  async function submit(e){
    e.preventDefault()
    try {
      // guarda en Firebase Firestore (colección 'recetas')
      await addDoc(collection(db, 'recetas'), {
        title, ingredients, steps, createdAt: new Date()
      })
      alert('Receta creada: ' + title)
      nav('/recetas')
    } catch(err) {
      console.error(err)
      alert('Error al crear receta. Revisa la consola.')
    }
  }

  return (
    <PageTemplate title="Agregar Nueva Receta" img="/designs/page_009.png">
      <form className="form" onSubmit={submit} style={{maxWidth:780}}>
        <label>Título</label>
        <input value={title} onChange={e=>setTitle(e.target.value)} />
        <label>Ingredientes</label>
        <textarea value={ingredients} onChange={e=>setIngredients(e.target.value)} rows={5} />
        <label>Procedimiento</label>
        <textarea value={steps} onChange={e=>setSteps(e.target.value)} rows={6} />
        <div style={{display:'flex',gap:8}}>
          <button className="btn primary" type="submit">Guardar</button>
          <button className="btn" type="button" onClick={()=>nav(-1)}>Cancelar</button>
        </div>
      </form>
    </PageTemplate>
  )
}
