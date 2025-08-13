import React from 'react';
import './UpcomingEvents.css';

function UpcomingEvents({ registeredEvents }) {
  return (
    <div className="upcoming-events-container">
      <h1>Upcoming Events</h1>

      {registeredEvents.length > 0 ? (
        <div className="registered-events-container">
          <h2>Registered Events</h2>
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
                <tr key={index} className="event-row">
                  <td>{event.name}</td>
                  <td>{event.date}</td>
                  <td>{event.location}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="no-events-message">
          No events available <span className="dot"></span>
        </p>
      )}
    </div>
  );
}

export default UpcomingEvents;
