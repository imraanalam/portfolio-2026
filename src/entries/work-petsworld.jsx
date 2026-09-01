import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/styles/app.css';
import '@/styles/document.css';
import Petsworld from '@/pages/work/Petsworld';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Petsworld />
  </StrictMode>,
);
