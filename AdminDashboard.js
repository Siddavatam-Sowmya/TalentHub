import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminDashboard.css';

function AdminDashboard() {
  const navigate = useNavigate();
  const [events, setEvents] = useState([
    { id: 1, name: 'Event 1', date: '2024-11-10', location: 'R102', points: 10 },
    { id: 2, name: 'Event 2', date: '2024-12-15', location: 'C121', points: 20 },
    { id: 3, name: 'Event 3', date: '2024-11-25', location: 'M124', points: 15 },
  ]);

  const [newEvent, setNewEvent] = useState({
    name: '',
    date: '',
    location: '',
    points: ''
  });

  // Handle delete event
  const handleDelete = (id) => {
    const filteredEvents = events.filter(event => event.id !== id);
    setEvents(filteredEvents);
  };

  // Handle update event
  const handleUpdate = (id) => {
    const eventToUpdate = events.find(event => event.id === id);
    const updatedName = prompt('Enter new event name:', eventToUpdate.name);
    const updatedDate = prompt('Enter new event date:', eventToUpdate.date);
    const updatedLocation = prompt('Enter new event location:', eventToUpdate.location);
    const updatedPoints = prompt('Enter new points:', eventToUpdate.points);

    if (updatedName && updatedDate && updatedLocation && updatedPoints) {
      const updatedEvents = events.map(event =>
        event.id === id ?
          { ...event, name: updatedName, date: updatedDate, location: updatedLocation, points: parseInt(updatedPoints) } :
          event
      );
      setEvents(updatedEvents);
    }
  };

  // Handle adding a new event and pass it to Register.js
  const handleAddEvent = (e) => {
    e.preventDefault(); // Prevent form submission

    if (!newEvent.name || !newEvent.date || !newEvent.location || !newEvent.points) {
      alert('Please fill in all fields.');
      return;
    }

    const newEventData = {
      ...newEvent,
      id: events.length + 1, // Assign a new id
    };

    setEvents([...events, newEventData]);

    // Navigate to Register page and pass the new event
    navigate('/register', { state: { newEventData } });

    setNewEvent({ name: '', date: '', location: '', points: '' }); // Reset form fields
  };

  // Handle logout
  const handleLogout = () => {
    // Here you can clear session or local storage if necessary
    // localStorage.removeItem('adminData'); // Example if storing in localStorage

    navigate('/admin-login'); // Redirect to admin login page
  };

  return (
    <div className="admin-dashboard-container">
      <h1>Admin Dashboard</h1>

      {/* Add Event Form Container */}
      <div className="add-event-form-container">
        <h2>Add New Event</h2>
        <form onSubmit={handleAddEvent} className="add-event-form">
          {/* Event details grouped in a single container */}
          <div className="event-details-container">
            <div className="form-group">
              <label>Event Name:</label>
              <input
                type="text"
                value={newEvent.name}
                onChange={(e) => setNewEvent({ ...newEvent, name: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Event Date:</label>
              <input
                type="date"
                value={newEvent.date}
                onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Event Location:</label>
              <input
                type="text"
                value={newEvent.location}
                onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Points:</label>
              <input
                type="number"
                value={newEvent.points}
                onChange={(e) => setNewEvent({ ...newEvent, points: e.target.value })}
              />
            </div>
          </div>

          <button type="submit" className="add-btn">Add Event</button>
        </form>
      </div>

      {/* Events Table Container */}
      <div className="events-table-container">
        <h2>Event List</h2>
        <table className="events-table">
          <thead>
            <tr>
              <th>Event Name</th>
              <th>Date</th>
              <th>Location</th>
              <th>Points</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {events.map(event => (
              <tr key={event.id}>
                <td>{event.name}</td>
                <td>{event.date}</td>
                <td>{event.location}</td>
                <td>{event.points}</td>
                <td>
                  <button onClick={() => handleUpdate(event.id)} className="update-btn">Update</button>
                  <button onClick={() => handleDelete(event.id)} className="delete-btn">Delete</button>
                  {/* Add to Register button */}
                  <button onClick={() => navigate('/register', { state: { newEventData: event } })} className="add-to-register-btn">
                    Add to Register
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Logout Button */}
      <div className="logout-btn-container">
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </div>
    </div>
  );
}

export default AdminDashboard;
