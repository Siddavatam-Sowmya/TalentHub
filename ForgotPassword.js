import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ForgotPassword.css';

function ForgotPassword({ isAdmin }) {
  const [newPassword, setNewPassword] = useState('');
  const [reenterPassword, setReenterPassword] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [emailError, setEmailError] = useState('');
  const navigate = useNavigate();

  console.log("ForgotPassword component rendered"); // Check if the component is rendering

  const validateEmail = (email) => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address.');
      return;
    } else {
      setEmailError('');
    }

    if (newPassword === reenterPassword) {
      setMessage(`${isAdmin ? 'Admin' : 'User'} password updated successfully`);
      setTimeout(() => {
        navigate(isAdmin ? '/admin-login' : '/login');
      }, 2000);
    } else {
      setMessage('Passwords do not match');
    }
  };

  return (
    <div className="forgot-password-container">
      <div className="forgot-password-box">
        <h2>{isAdmin ? 'Admin Reset Password' : 'User Reset Password'}</h2>

        {/* Email input only for User */}
        {!isAdmin && (
          <>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            {emailError && <p className="error-message">{emailError}</p>}
          </>
        )}

        <form onSubmit={handleSubmit}>
          <input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Re-enter Password"
            value={reenterPassword}
            onChange={(e) => setReenterPassword(e.target.value)}
            required
          />
          <button type="submit" className="confirm-btn">Confirm</button>
        </form>

        {message && <p className="message">{message}</p>}

        <p className="forgot-password-link">
          <a href={isAdmin ? "/admin-login" : "/login"}>Back to Login</a>
        </p>
      </div>
    </div>
  );
}

export default ForgotPassword;
