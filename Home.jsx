import React from 'react';
import Saludo from '../components/Saludo';
import BotonToggle from '../components/BotonToggle';
import Card from '../components/Card';

export default function Home() {
  return (
    <div>
      <h2>Home</h2>

      {/* 1. Componente que recibe nombre */}
      <Saludo nombre="MIGUEL" />

      {/* 2. Botón con useState */}
      <div style={{ marginTop: 12 }}>
        <BotonToggle />
      </div>

      {/* 4. Ejemplo del Card */}
      <Card titulo="Mi tarjeta" descripcion="Esta es una Card de ejemplo usada en Home.">
        <small>Contenido adicional dentro de la Card</small>
      </Card>
    </div>
  );
}