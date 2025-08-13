import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Register.css';

function Register(props) {
  const navigate = useNavigate();
  const location = useLocation();
  const [events, setEvents] = useState([
    { name: "Creative Writing", date: "02-10-24", location: "R 407B", limit: 15, Points: 40 },
    { name: "Coding", date: "02-10-24", location: "C325", limit: 15, Points: 40 },
    { name: "Swimming", date: "02-10-24", location: "Indoor Stadium", limit: 15, Points: 40 },
    { name: "Photography", date: "02-10-24", location: "C425", limit: 15, Points: 40 },
    { name: "Public Speaking", date: "02-10-24", location: "Seminar Hall", limit: 15, Points: 40 }
  ]);
  const [registeredEvents, setRegisteredEvents] = useState([]);
  const [eventCounts, setEventCounts] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const registrationLimit = 3;

  // Check if there is a new event passed from AdminDashboard
  useEffect(() => {
    if (location.state && location.state.newEventData) {
      const { newEventData } = location.state;
      setEvents(prevEvents => [...prevEvents, newEventData]);
    }
  }, [location]);

  const handleRegister = (event) => {
    const currentCount = eventCounts[event.name] || 0;
    if (currentCount >= event.limit) {
      setSuccessMessage(`Registration limit for ${event.name} has been reached.`);
      return;
    }

    const isAlreadyRegistered = registeredEvents.some((e) => e.name === event.name);
    if (isAlreadyRegistered) {
      setSuccessMessage(`Already registered for ${event.name}`);
      return;
    }

    setRegisteredEvents((prevEvents) => [...prevEvents, event]);
    setEventCounts((prevCounts) => ({
      ...prevCounts,
      [event.name]: (prevCounts[event.name] || 0) + 1
    }));
    setSuccessMessage(`Successfully registered for ${event.name}`);
  };

  const handleCancel = (event) => {
    setRegisteredEvents((prevEvents) => prevEvents.filter((e) => e.name !== event.name));
    setEventCounts((prevCounts) => ({
      ...prevCounts,
      [event.name]: Math.max((prevCounts[event.name] || 0) - 1, 0)
    }));
    setSuccessMessage(`Cancelled registration for ${event.name}`);
  };

  const isRegistered = (eventName) => {
    return registeredEvents.some((event) => event.name === eventName);
  };

  const handleNavigateToActivities = () => {
    navigate('/activities', { state: { registeredEvents } });
  };

  return (
    <div className="animated-container">
      <div className="register-container">
        <h1>Event Registration</h1>

        {successMessage && (
          <div className="success-message-container">
            <p>{successMessage}</p>
          </div>
        )}

        <h2>Available Events</h2>
        <table className="events-table">
          <thead>
            <tr>
              <th>Event Name</th>
              <th>Date</th>
              <th>Location</th>
              <th>Limit</th>
              <th>Registered</th>
              <th>Points</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event, index) => {
              const currentCount = eventCounts[event.name] || 0;
              return (
                <tr key={index}>
                  <td>{event.name}</td>
                  <td>{event.date}</td>
                  <td>{event.location}</td>
                  <td>{event.limit}</td>
                  <td>{currentCount}</td>
                  <td>{event.Points}</td>
                  <td>
                    {isRegistered(event.name) ? (
                      <button className="cancel-btn" onClick={() => handleCancel(event)}>
                        Cancel
                      </button>
                    ) : (
                      <button
                        className="register-btn"
                        onClick={() => handleRegister(event)}
                        disabled={currentCount >= event.limit || registeredEvents.length >= registrationLimit}
                      >
                        Register
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <p>
          You can register for up to {registrationLimit} events.
        </p>
        <p>
          {registeredEvents.length >= registrationLimit
            ? `You have reached the registration limit of ${registrationLimit} events.`
            : `You can register for up to ${registrationLimit - registeredEvents.length} more events.`}
        </p>

        <button className="view-activities-btn" onClick={handleNavigateToActivities}>
          View Registered Events
        </button>
      </div>
    </div>
  );
}

export default Register;
