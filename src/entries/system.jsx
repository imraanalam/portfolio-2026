import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/styles/app.css';
import '@/styles/document.css';
import System from '@/pages/System';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <System />
  </StrictMode>,
);
