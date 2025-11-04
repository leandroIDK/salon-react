import React from 'react';
import { Outlet } from 'react-router-dom'; // <-- ¡Importante para el router!

// Importa tus componentes de layout
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';

// Importa tu CSS global
import './index.css'; // O './App.css' si prefieres, pero index.css ya tiene tu código

function App() {
  return (
    <div className="app-container">
      {/* 1. El Header siempre será visible */}
      <Header />

      {/* 2. <Outlet /> es el espacio donde React Router */}
      {/* renderizará la página actual (Home, About, Contacto) */}
      <main>
        <Outlet />
      </main>

      {/* 3. El Footer siempre será visible */}
      <Footer />
    </div>
  );
}

export default App;