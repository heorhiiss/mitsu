import { createRoot } from 'react-dom/client';
import './shared/styles/index.css';
import './shared/styles/variables.css';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(<App />);
