import React, { useState } from 'react';
import '../../styles/Dashboard.css';

function Rewards() {
  // Example state for points and badges
  const [points] = useState(1200);
  const [badges] = useState([
    { name: 'Starter', description: 'Completed first schedule' },
    { name: 'Hydration Hero', description: 'Drank enough water for 7 days' },
    { name: 'Consistency Champ', description: 'Logged in for 14 days straight' }
  ]);

  return (
    <div>
      <h2>Rewards</h2>
      <p>You have <strong>{points}</strong> points!</p>
      <h3>Your Badges:</h3>
      <ul>
        {badges.map((badge, idx) => (
          <li key={idx}>
            <strong>{badge.name}</strong>: {badge.description}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Rewards;