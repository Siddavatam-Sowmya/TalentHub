import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const profileImage = 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png';

  return (
    <nav className="navbar">
      <Link to="/" className="logo">TalentHub</Link>
      <ul className="nav-links">
        <li><Link to="/activities">Activities</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/services">Services</Link></li>
        <li><Link to="/contact">Contact</Link></li>

        {/* Profile Icon without Dropdown */}
        <li className="profile">
          <img src={profileImage} alt="Profile" className="profile-pic" />
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
