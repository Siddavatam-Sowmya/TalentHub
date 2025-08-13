import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import './AdminLogin.css';
import logo from './talenthub-logo.jpg';

function AdminLogin({ onAdminLogin }) {
  const [admin, setAdmin] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Hardcoded admin credentials
  const ADMIN_EMAIL = "admin@gmail.com";
  const ADMIN_PASSWORD = "admin123";

  const handleSubmit = (e) => {
    e.preventDefault();
    // Check if the entered credentials match the hardcoded credentials
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      setAdmin({ email });
      onAdminLogin();
    } else {
      setError("Invalid email or password");
    }
  };

  if (admin) {
    return <Navigate to="/admin-dashboard" />;
  }

  return (
    <div className="admin-login-container">
      {/* Video background */}
      <video autoPlay loop muted className="background-video">
        <source src="https://videocdn.cdnpk.net/videos/f6c634c2-ec79-5103-bd87-970ceef52d50/horizontal/previews/watermarked/large.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="admin-login-box">
        <img src={logo} alt="TalentHub Logo" className="logo" />
        <h2>Admin Login</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter Admin Email ID"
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
          {error && <p className="error-message">{error}</p>}
          <button type="submit" className="admin-login-btn">Login</button>
        </form>
      </div>
    </div>
  );
}

export default AdminLogin;
