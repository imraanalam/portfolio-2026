import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/styles/app.css';
import Ikea from '@/pages/work/Ikea';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Ikea />
  </StrictMode>,
);
