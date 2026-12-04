import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './CompanySite';
import './index.css';
import './company-site.css';
import './site-motion.css';

const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;

if (navigation?.type === 'reload') {
  const previousRestoration = history.scrollRestoration;
  history.scrollRestoration = 'manual';
  if (location.hash) {
    history.replaceState(history.state, '', location.pathname + location.search);
  }

  const startAtTop = () => window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  startAtTop();
  window.addEventListener('pageshow', () => {
    requestAnimationFrame(() => {
      startAtTop();
      history.scrollRestoration = previousRestoration;
    });
  }, { once: true });
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
