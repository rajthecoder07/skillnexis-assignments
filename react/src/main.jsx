/**
 * main.jsx — React Application Entry Point
 * React Blog UI | Ayush Gupta
 *
 * Bootstraps the React 19 app using the new createRoot API.
 * Wraps the app in React.StrictMode for development-time warnings.
 */

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Global base styles
import './index.css';

// Root component
import App from './App.jsx';

// Mount the React app onto the #root DOM element defined in index.html
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
