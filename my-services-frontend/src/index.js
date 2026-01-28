import React from 'react';
import ReactDOM from 'react-dom/client';  // ← CRITICAL: /client added
import App from './App.js';
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
