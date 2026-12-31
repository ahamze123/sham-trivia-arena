import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import { EnglishProvider } from './utils/english';

// Offline play. The page itself always comes from the network first, so a new version shows right away.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register(`${import.meta.env.BASE_URL}sw.js`, { updateViaCache: 'none' })
      .then(() => navigator.serviceWorker.ready)
      .then((reg) => reg.active?.postMessage('download-media'))
      .catch(() => {});
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <EnglishProvider>
      <App />
    </EnglishProvider>
  </StrictMode>
);
