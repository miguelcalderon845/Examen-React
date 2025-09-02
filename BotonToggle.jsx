import React, { useState } from 'react';

export default function BotonToggle() {
  const [encendido, setEncendido] = useState(false);

  return (
    <button onClick={() => setEncendido(e => !e)}>
      {encendido ? 'Encendido 🔵' : 'Apagado ⚪'}
    </button>
  );
}