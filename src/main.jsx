import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ExperienceProvider } from './context/ExperienceContext';
import App from './App';
import './styles/global.css';
import './styles/animations.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <ExperienceProvider>
          <App />
        </ExperienceProvider>
      </MotionConfig>
    </BrowserRouter>
  </StrictMode>,
);
