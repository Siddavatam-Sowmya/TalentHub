// RegisteredEvents.js

import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import './RegisteredEvents.css';

function RegisteredEvents() {
  const location = useLocation();
  const [registeredEvents, setRegisteredEvents] = useState([]);

  useEffect(() => {
    if (location.state && location.state.registeredEvents) {
      setRegisteredEvents(location.state.registeredEvents);
    }
  }, [location.state]);

  return (
    <div className="registered-events-container">
      {/* Animated Header Container */}
      <div className="header-container">
        <h2 className="animated-header">Registered Events</h2>
      </div>

      {/* Events Table */}
      {registeredEvents.length > 0 ? (
        <table className="events-table">
          <thead>
            <tr>
              <th>Event Name</th>
              <th>Date</th>
              <th>Location</th>
            </tr>
          </thead>
          <tbody>
            {registeredEvents.map((event, index) => (
              <tr key={index}>
                <td>{event.name}</td>
                <td>{event.date}</td>
                <td>{event.location}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No registered events found.</p>
      )}
    </div>
  );
}

export default RegisteredEvents;
