import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import Dashboard from './pages/Dashboard';

// Import global styles to apply them across the app
import './styles/GlobalStyles.css';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} /> 
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/" element={<Navigate replace to="/login" />} />
        <Route path="/Dashboard" element={<Dashboard />} />
        <Route path="*" element={<h1>404 | Page Not Found</h1>} />
      </Routes>
    </Router>
  );
};

export default App;