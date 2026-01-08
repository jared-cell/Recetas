import React from 'react'

export default function PageTemplate({ title, img, children }) {
  return (
    <div style={{ width: '100%' }}>
      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1.5rem',
          marginBottom: '2rem'
        }}
      >
        {img && (
          <img
            src={img}
            alt={title}
            style={{ width: '80px', borderRadius: '12px' }}
          />
        )}
        <h1>{title}</h1>
      </div>

      {/* CONTENIDO */}
      <div>
        {children}
      </div>
    </div>
  )
}
