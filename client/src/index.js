import React from 'react';
import ReactDOM from 'react-dom/client';
// import { BrowserRouter } from 'react-router-dom'; // Router to handle routing
import App from './App'; // Your main App component
import './index.css'; // Global styles (if any)
// import { BrowserRouter } from 'react-router-dom';
// import { DashboardLayout } from '@toolpad/core/DashboardLayout'; // Dashboard Layout import
// import DashboardLayoutBasic from './UsAdDb/DahBoardMain';

// Render the App component wrapped in BrowserRouter for routing
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App /> {/* Your main App component which includes DashboardLayout */}
  </React.StrictMode>
);
