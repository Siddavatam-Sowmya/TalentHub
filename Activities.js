import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Activities.css';

function Activities() {
  const navigate = useNavigate();
  const location = useLocation();
  const [registeredEvents, setRegisteredEvents] = useState([]);

  useEffect(() => {
    if (location.state && location.state.registeredEvents) {
      setRegisteredEvents(location.state.registeredEvents);
    }
  }, [location.state]);

  const navigateToRegister = () => {
    navigate('/register');
  };

  const navigateToRegisteredEvents = () => {
    navigate('/registered-events', { state: { registeredEvents } });
  };

  const navigateToMyActivities = () => {
    // Assuming user points are part of the registered events or can be derived
    const userPoints = registeredEvents.reduce((points, event) => points + event.points, 0);
    
    // Pass points and activity data to MyActivities page
    navigate('/my-activities', { state: { points: userPoints, registeredEvents } });
  };

  const handleLogout = () => {
    console.log('Logging out...');
    navigate('/'); // Redirect to home page after logout
  };

  return (
    <div className="container">
      <div className="grid-container">
        {/* Logout Button in the top left corner */}
        <button className="logout-button" onClick={handleLogout}>
          Logout <span className="arrow">→</span>
        </button>

        {/* Upcoming Events Section */}
        <div className="grid-item">
          <h2>Upcoming Events</h2>
          <button className="Show MyActivities-btn" onClick={navigateToRegisteredEvents}>
            Events Registered
          </button>
        </div>

        {/* My Activities Section */}
        <div className="grid-item">
          <h2>My Activities</h2>
          <button className="Show MyActivities-btn" onClick={navigateToMyActivities}>
            Show My Activities
          </button>
          <p>Track personal extracurricular involvement</p>
        </div>

        {/* Event Registration Section */}
        <div className="grid-item">
          <h2>Event Registration</h2>
          <button className="register-btn" onClick={navigateToRegister}>
            Register here
          </button>
        </div>

        {/* Notifications Section */}
        <div className="grid-item notification">
          <img 
            src="https://example.com/notification-image.webp"
            alt="Notifications"
            className="bell-icon"
          />
          <h2>Notifications</h2>
          <span className="badge">1</span>
        </div>
      </div>
    </div>
  );
}

export default Activities;
