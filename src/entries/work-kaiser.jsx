import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/styles/app.css';
import '@/styles/document.css';
import Kaiser from '@/pages/work/Kaiser';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Kaiser />
  </StrictMode>,
);
