import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

// 1. Importa tu CSS Global
import './index.css'; 

// 2. Importa tus componentes
import App from './App';
import Home from './pages/Home.jsx';
import About from './pages/about.jsx';
import Contacto from './pages/contacto.jsx';

// 3. Define tus rutas
const router = createBrowserRouter([
  {
    path: '/',
    element: <App />, // App.jsx es el "layout" (con Navbar y Footer)
    children: [
      {
        index: true, // Home es la página por defecto en "/"
        element: <Home />,
      },
      {
        path: 'about', // Se mostrará en /about
        element: <About />,
      },
      {
        path: 'contacto', // Se mostrará en /contacto
        element: <Contacto />,
      },
    ],
  },
]);

// 4. Renderiza la aplicación
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);