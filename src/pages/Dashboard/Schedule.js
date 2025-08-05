import React from 'react';
import '../../styles/Dashboard.css';

function Schedule() {
  // TODO: Fetch personalized schedule from backend
  const schedule = [
    { time: '7:00 AM', activity: 'Drink water' },
    { time: '7:30 AM', activity: 'Morning walk' },
    { time: '8:00 AM', activity: 'Healthy breakfast' },
    { time: '10:00 AM', activity: 'Stretch break' },
    { time: '12:30 PM', activity: 'Lunch - balanced meal' },
    { time: '3:00 PM', activity: 'Hydration reminder' },
    { time: '6:00 PM', activity: 'Evening exercise' },
    { time: '8:00 PM', activity: 'Light dinner' },
    { time: '10:00 PM', activity: 'Prepare for sleep' }
  ];

  return (
    <div>
      <h2>Your Health Schedule</h2>
      <ul>
        {schedule.map((item, idx) => (
          <li key={idx}>
            <strong>{item.time}</strong>: {item.activity}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Schedule;