import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import { App } from './App';

const app = (
  <StrictMode>
    <App pathname={window.location.pathname} />
  </StrictMode>
);
const root = document.getElementById('root');

if (!root) {
  throw new Error('App root element not found');
}

if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
