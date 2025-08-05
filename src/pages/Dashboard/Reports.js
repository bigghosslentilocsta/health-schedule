import React, { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import '../../styles/Dashboard.css';

function Reports() {
  const [data, setData] = useState([]);

  useEffect(() => {
    // TODO: Replace with real API call
    setData([
      { name: 'Week 1', weight: 70, workouts: 3 },
      { name: 'Week 2', weight: 69.5, workouts: 4 },
      { name: 'Week 3', weight: 69, workouts: 5 },
      { name: 'Week 4', weight: 68.8, workouts: 4 },
    ]);
  }, []);

  return (
    <div>
      <h2>Reports</h2>
      <p>Weekly and monthly health insights:</p>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="weight" stroke="#3498db" name="Weight (kg)" />
          <Line type="monotone" dataKey="workouts" stroke="#27ae60" name="Workouts" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default Reports;
node -v
npm -v