import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import About from './pages/About';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import Profile from './pages/Dashboard/Profile';
import HealthInput from './pages/Dashboard/HealthInput';
import Schedule from './pages/Dashboard/Schedule';
import Progress from './pages/Dashboard/Progress';
import Rewards from './pages/Dashboard/Rewards';
import Reports from './pages/Dashboard/Reports';
import Settings from './pages/Dashboard/Settings';

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/register" element={<Register />} />
    <Route path="/login" element={<Login />} />
    <Route path="/about" element={<About />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="/faq" element={<FAQ />} />
    <Route path="/dashboard/profile" element={<Profile />} />
    <Route path="/dashboard/healthinput" element={<HealthInput />} />
    <Route path="/dashboard/schedule" element={<Schedule />} />
    <Route path="/dashboard/progress" element={<Progress />} />
    <Route path="/dashboard/rewards" element={<Rewards />} />
    <Route path="/dashboard/reports" element={<Reports />} />
    <Route path="/dashboard/settings" element={<Settings />} />
  </Routes>
);

export default AppRoutes;