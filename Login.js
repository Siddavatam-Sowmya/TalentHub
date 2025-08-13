// Login.js

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {
  // State variables for form inputs, login status, and error messages
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Handle form submission for login
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in both fields.');
      return;
    }
    console.log('User logged in:', email);
    setIsLoggedIn(true); // Set login state to true on successful login
    setError(''); // Clear error message if login is successful
    console.log('Navigating to /activities');
    navigate('/activities'); // Navigate to activities page
  };

  // Navigate to forgot password page
  const handleForgotPassword = () => {
    navigate('/forgot-password');
  };

  // Handle user logout and navigate back to login page
  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate('/login');
  };

  return (
    <div className="login-container">
      {/* Background Image Overlay */}
      <div className="background-image"></div>

      <div className="login-wrapper">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <div className="error-message">{error}</div>}
          <span className="forgot-password" onClick={handleForgotPassword}>
            Forgot Password?
          </span>
          <button className="login-btn" type="submit" disabled={!email || !password}>
            Login
          </button>
        </form>
        <p className="signup-text">
          Don’t have an account?{' '}
          <span className="signup-link" onClick={() => navigate('/signup')}>
            Sign up here
          </span>
        </p>
      </div>

      {/* Display logout button when the user is logged in */}
      {isLoggedIn && (
        <div className="logout-btn-container">
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      )}
    </div>
  );
}

export default Login;
