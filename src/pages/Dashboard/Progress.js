import React from 'react';
import '../../styles/Dashboard.css';

function Progress() {
  // TODO: Fetch progress data from backend
  const progress = {
    workouts: 10,
    mealsLogged: 20,
    waterIntake: '98%',
    streak: 7
  };

  return (
    <div>
      <h2>Progress</h2>
      <ul>
        <li>Workouts completed: {progress.workouts}</li>
        <li>Meals logged: {progress.mealsLogged}</li>
        <li>Water intake goal: {progress.waterIntake}</li>
        <li>Current streak: {progress.streak} days</li>
      </ul>
    </div>
  );
}

export default Progress;