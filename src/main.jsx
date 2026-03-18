/**
 * Application Entry Point
 * =======================
 * Derma Advanced Aesthetics
 * Premium Medical Aesthetics & Beauty Clinic
 * 
 * @version 1.0.0
 * @author Derma Advanced Aesthetics
 * @license MIT
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Global styles
import './styles/global.css';

// Create root and render
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);