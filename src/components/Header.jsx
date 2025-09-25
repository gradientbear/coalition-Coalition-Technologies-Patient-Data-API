import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-left">
        <h1>Patient Dashboard</h1>
        <p>Welcome back, Dr. Smith</p>
      </div>
      
      <div className="header-right">
        <div className="search-container">
          <input 
            type="text" 
            placeholder="Search patients..." 
            className="search-input"
            disabled
          />
          <button className="search-button" disabled>
            🔍
          </button>
        </div>
        
        <div className="header-actions">
          <button className="notification-btn">
            🔔
          </button>
          <button className="settings-btn">
            ⚙️
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
