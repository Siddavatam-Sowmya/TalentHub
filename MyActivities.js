import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import './MyActivities.css';

function MyActivities() {
  const navigate = useNavigate(); // Initialize navigate
  const [userActivities, setUserActivities] = useState([]);

  useEffect(() => {
    // Fetch user activities (example data)
    setUserActivities([
      { event: 'Event 1', points: 50 },
      { event: 'Event 2', points: 30 },
      { event: 'Event 3', points: 40 },
    ]);
  }, []);

  const navigateToActivities = () => {
    navigate('/activities'); // Use navigate to go to activities page
  };

  return (
    <div className="my-activities-container">
      <h2>My Activities</h2>

      <div className="activity-summary">
        <p>Total Points: {userActivities.reduce((acc, activity) => acc + activity.points, 0)}</p>
      </div>

      <div className="event-list">
        <h3>Past Events</h3>
        <ul>
          {userActivities.map((activity, index) => (
            <li key={index}>
              <strong>{activity.event}</strong> - {activity.points} Points
            </li>
          ))}
        </ul>
      </div>

      {/* Button to navigate back to the activities page */}
      <button onClick={navigateToActivities}>Back to Activities</button>
    </div>
  );
}

export default MyActivities;
