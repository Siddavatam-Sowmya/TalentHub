// src/Home.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Correct import for v6
import './Home.css';

function Home() {
  const navigate = useNavigate(); // Hook to handle the redirection
  const [showLoginOptions, setShowLoginOptions] = useState(false); // State to control the modal visibility

  const handleLoginClick = () => {
    setShowLoginOptions(true); // Show the login options modal
  };

  const handleAdminLogin = () => {
    setShowLoginOptions(false); // Hide the modal
    navigate('/admin-login'); // Redirect to admin login page
  };

  const handleUserLogin = () => {
    setShowLoginOptions(false); // Hide the modal
    navigate('/login'); // Redirect to user login page
  };

  return (
    <div className="home">
      <div className="home-container">
        <div className="home-content">
          <h1>TalentHub</h1>
          <ul>
            <li>We are dedicated to fostering a vibrant community through engaging extracurricular activities that inspire personal growth and teamwork.</li>
            <li>Our mission is to provide a platform where students can explore their interests, develop new skills, and build lasting friendships.</li>
            <li>From exciting workshops to community service projects, our activities are designed to empower participants and enrich their educational experience.</li>
            <li>Join us on this journey of exploration and connection!</li>
          </ul>
          <button onClick={handleLoginClick} className="login-button">Login</button>
        </div>
      </div>

      {/* Login Options Modal */}
      {showLoginOptions && (
        <div className="login-options-modal">
          <div className="modal-content">
            <h2>Select Login Type</h2>
            <button onClick={handleAdminLogin} className="modal-button">Admin Login</button>
            <button onClick={handleUserLogin} className="modal-button">User Login</button>
            <button onClick={() => setShowLoginOptions(false)} className="modal-button cancel-btn">Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
