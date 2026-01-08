import { Link } from 'react-router-dom'
import PageTemplate from '../components/PageTemplate'

export default function Menu() {
  return (
    <PageTemplate title="Sistema de Recetas">
      <div style={{ maxWidth: '600px', margin: '0 auto', display: 'grid', gap: '1rem' }}>
        
        <Link to="/galeria">
          <button style={{ width: '100%' }}>
            🍽 Ver Galería de Recetas
          </button>
        </Link>

        <button disabled style={{ opacity: 0.6 }}>
          ✍ Enviar Receta (requiere login)
        </button>

        <button disabled style={{ opacity: 0.6 }}>
          💬 Comentar Recetas
        </button>

      </div>
    </PageTemplate>
  )
}
