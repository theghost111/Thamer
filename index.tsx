import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Initialize Vercel Speed Insights (client-side only)
if (typeof window !== 'undefined') {
  import('@vercel/speed-insights/react').then(({ SpeedInsights }) => {
    // SpeedInsights will be initialized automatically via React integration
  }).catch((error) => {
    console.warn('Failed to load Vercel Speed Insights:', error);
  });
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);