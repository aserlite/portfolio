import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './services/i18n.ts';
import App from './App.tsx';
import './styles/global.css';
// Variables de thème (custom properties des 8 thèmes) chargées statiquement :
// disponibles dans le CSS initial, avant tout chunk lazy → pas de FOUC au
// switch de thème, et thème minimal enfin stylé.
import './styles/theme-variables.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
