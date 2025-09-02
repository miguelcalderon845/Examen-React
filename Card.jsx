import React from 'react';

export default function Card({ titulo, descripcion, children }) {
  return (
    <div style={{ border: '1px solid #ddd', padding: 12, borderRadius: 8, marginTop: 12 }}>
      <h3>{titulo}</h3>
      <p>{descripcion}</p>
      {children}
    </div>
  );
}