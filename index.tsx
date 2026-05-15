import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Point d'entrée React standard pour un projet TypeScript.
const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Root element introuvable');
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
