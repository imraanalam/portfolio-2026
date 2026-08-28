import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/styles/app.css';
import ShipeeziFilter from '@/pages/work/ShipeeziFilter';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ShipeeziFilter />
  </StrictMode>,
);
