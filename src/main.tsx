import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './styles/base.css';
import './styles/redazione.css';
import './styles/studio.css';
import './styles/indagine.css';
import './styles/overlays.css';

const root = document.getElementById('root');
if (!root) throw new Error('Elemento #root mancante');
createRoot(root).render(<StrictMode><App /></StrictMode>);
