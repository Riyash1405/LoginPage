import React, { useState } from 'react';
import './../styles/AuthForm.css';

const AuthForm = ({ formType, onSubmit }) => {
  const isSignup = formType === 'signup';
  const isLogin = formType === 'login' || formType === 'signin';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [username, setUsername] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Basic validation and data collection
    const formData = { email, password };
    if (isSignup) {
      if (password !== confirmPassword) {
        alert("Passwords don't match!");
        return;
      }
      formData.username = username;
    }
    
    // Call the parent component's submit function
    onSubmit(formData, formType);
  };

  return (
    <div className="auth-container">
      <div className="auth-header">
        <h1>{isSignup ? 'Create Account' : 'Welcome Back!'}</h1>
        <p>{isSignup ? 'Join us for a better experience.' : 'Please sign in to continue.'}</p>
      </div>
      
      <form onSubmit={handleSubmit} className="auth-form">
        {isSignup && (
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        )}
        
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {isSignup && (
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        )}

        <button type="submit" className="submit-button">
          {isSignup ? 'Sign Up' : 'Log In'}
        </button>
        
        {isLogin && (
          <a href="#" className="forgot-password">Forgot Password?</a>
        )}
        
        <div className="form-footer">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <a href={isLogin ? "/signup" : "/login"}>
                {isLogin ? 'Sign Up' : 'Log In'}
            </a>
        </div>

      </form>
    </div>
  );
};

export default AuthForm;