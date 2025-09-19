import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/App.css'; 
import logo from '../purnachandra-logo.png'; 

function Header() {
  return (
    <header className="header">
      <nav>
        <div className="logo">
          <Link to="/">
            <img src={logo} alt="Purnachandra Foundation Logo" />
          </Link>
        </div>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About Us</Link></li>
          <li><Link to="/financials">Financials</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;