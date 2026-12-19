import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { ArsenalProvider } from './hooks/useArsenal';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ArsenalProvider>
        <App />
      </ArsenalProvider>
    </BrowserRouter>
  </StrictMode>,
);
