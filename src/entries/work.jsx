import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/styles/app.css';
import '@/styles/document.css';
import Work from '@/pages/Work';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Work />
  </StrictMode>,
);
