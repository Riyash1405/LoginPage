import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Ensure your root element in public/index.html is <div id="root"></div>

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);