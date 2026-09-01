import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/styles/app.css';
import '@/styles/document.css';
import Shipeezi from '@/pages/work/Shipeezi';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Shipeezi />
  </StrictMode>,
);
