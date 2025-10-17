import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';

// Import global styles to apply them across the app
import './styles/GlobalStyles.css';

const App = () => {
  return (
    <Router>
      <Routes>
        {/* The primary login/sign-in page */}
        <Route path="/login" element={<LoginPage />} /> 
        
        {/* The sign-up page */}
        <Route path="/signup" element={<SignupPage />} />
        
        {/* Redirects users from the root URL to the login page */}
        <Route path="/" element={<Navigate replace to="/login" />} />
        
        {/* You can add a 404/Not Found page here */}
        <Route path="*" element={<h1>404 | Page Not Found</h1>} />
      </Routes>
    </Router>
  );
};

export default App;