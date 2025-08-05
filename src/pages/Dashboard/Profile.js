import React, { useState } from 'react';
import '../../styles/Form.css';

function Profile() {
  const [profile, setProfile] = useState({
    dob: '', height: '', weight: ''
  });

  const handleChange = e => setProfile({ ...profile, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    // TODO: Save profile to backend
    alert('Profile updated!');
  };

  return (
    <div>
      <h2>Your Profile</h2>
      <form className="form" onSubmit={handleSubmit}>
        <label>Date of Birth:</label>
        <input name="dob" type="date" value={profile.dob} onChange={handleChange} required />
        <label>Height (cm):</label>
        <input name="height" type="number" value={profile.height} onChange={handleChange} required />
        <label>Weight (kg):</label>
        <input name="weight" type="number" value={profile.weight} onChange={handleChange} required />
        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default Profile;