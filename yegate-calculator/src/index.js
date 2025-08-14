// =============================================================================
// 📁 ARCHIVO: src/index.js
// 📍 UBICACIÓN: /yegate-calculator/src/index.js
// 🎯 PROPÓSITO: Punto de entrada principal de React
// =============================================================================

import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// Crear la raíz de React 18
const root = ReactDOM.createRoot(document.getElementById('root'));

// Renderizar la aplicación con StrictMode para desarrollo
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Service Worker para PWA (opcional)
// Si quieres que la app funcione offline, descomenta estas líneas:
/*
import * as serviceWorkerRegistration from './serviceWorkerRegistration';
serviceWorkerRegistration.register();
*/