import 'katex/dist/katex.min.css';
import './styles/global.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { App } from './App';
import { ContentProvider } from './content/ContentContext';
import { ProgressProvider } from './progress/ProgressContext';
import { markMissingBold } from './styles/bold-fallback';

markMissingBold();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ContentProvider>
        <ProgressProvider>
          <App />
        </ProgressProvider>
      </ContentProvider>
    </BrowserRouter>
  </StrictMode>,
);
