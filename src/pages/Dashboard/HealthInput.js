import React, { useState } from 'react';
import '../../styles/Form.css';

function HealthInput() {
  const [input, setInput] = useState({
    food: '', exercise: '', workHours: '', sittingHours: ''
  });

  const handleChange = e => setInput({ ...input, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    // TODO: Save health input to backend
    alert('Health data saved!');
  };

  return (
    <div>
      <h2>Health Input</h2>
      <form className="form" onSubmit={handleSubmit}>
        <label>Food eaten today:</label>
        <input name="food" value={input.food} onChange={handleChange} required />
        <label>Exercise done today:</label>
        <input name="exercise" value={input.exercise} onChange={handleChange} required />
        <label>Working hours:</label>
        <input name="workHours" type="number" value={input.workHours} onChange={handleChange} required />
        <label>Sitting hours:</label>
        <input name="sittingHours" type="number" value={input.sittingHours} onChange={handleChange} required />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default HealthInput;