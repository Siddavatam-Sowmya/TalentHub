import React, { useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Home from './Home';
import About from './About';
import Contact from './Contact';
import Services from './Services';
import Activities from './Activities';
import SignUp from './SignUp';
import Login from './Login';
import Register from './Register';
import UpcomingEvents from './UpcomingEvents';
import ForgotPassword from './ForgotPassword';
import RegisteredEvents from './RegisteredEvents';
import AdminLogin from './AdminLogin';
import AdminDashboard from './AdminDashboard';
import MyActivities from './MyActivities';

import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [registeredEvents, setRegisteredEvents] = useState([]);

  const location = useLocation(); 

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleAdminLogin = () => {
    setIsLoggedIn(true);
  };

  
  const shouldHideNavbar = ['/login', '/signup', '/admin-login', '/admin-dashboard', '/'].includes(location.pathname);

  return (
    <div className="App">
      
      {!shouldHideNavbar && <Navbar isLoggedIn={isLoggedIn} />}
        
      <Routes>
        
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
        <Route path="/activities" element={<Activities />} />
        <Route path="/register" element={<Register setRegisteredEvents={setRegisteredEvents} />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/upcoming-events" element={<UpcomingEvents registeredEvents={registeredEvents} />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/registered-events" element={<RegisteredEvents registeredEvents={registeredEvents} />} />
        <Route path="/my-activities" element={<MyActivities />} />
        
        
        <Route path="/admin-login" element={<AdminLogin onAdminLogin={handleAdminLogin} />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
      </Routes>
    </div>
  );
}

export default App;
