import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css'; // pastikan ini benar
import { BrowserRouter } from 'react-router-dom';
import { StrictMode } from 'react';

ReactDOM.createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className="mx-auto">
      <App />
    </div>
  </StrictMode>
);
