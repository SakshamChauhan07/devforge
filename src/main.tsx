import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './styles/reset.css';
import './styles/tokens.css';
import './styles/themes.css';
import './styles/accents.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/animations.css';
import './styles/polish.css';

const container = document.getElementById('root');
if (!container) {
  throw new Error('Root container element not found');
}

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
