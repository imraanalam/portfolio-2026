import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/styles/app.css';
import '@/styles/document.css';
import Liverpool from '@/pages/work/Liverpool';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Liverpool />
  </StrictMode>,
);
