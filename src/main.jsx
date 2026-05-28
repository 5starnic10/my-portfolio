import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { DesktopProvider } from './context/DesktopContext';
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <DesktopProvider>
        <App />
      </DesktopProvider>
    </BrowserRouter>
  </StrictMode>,
);
