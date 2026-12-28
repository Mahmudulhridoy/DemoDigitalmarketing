import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './app/App';
import './styles/index.css';

// Clear one-time chunk reload guard once app boots cleanly
try {
  window.sessionStorage.removeItem('dm-chunk-reload-attempted');
} catch {
  // Ignore storage restrictions
}

// Auto-refresh once when a new deployment replaces previously cached Vite chunk hashes
window.addEventListener('vite:preloadError', (event) => {
  try {
    if (!window.sessionStorage.getItem('dm-chunk-reload-attempted')) {
      event.preventDefault();
      window.sessionStorage.setItem('dm-chunk-reload-attempted', '1');
      window.location.reload();
    }
  } catch {
    // Ignore storage restrictions
  }
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
