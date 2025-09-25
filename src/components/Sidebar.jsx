import React from 'react';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <h2>Coalition</h2>
        </div>
      </div>
      
      <nav className="sidebar-nav">
        <div className="nav-item active">
          <span className="nav-icon">🏠</span>
          <span className="nav-text">Dashboard</span>
        </div>
        <div className="nav-item">
          <span className="nav-icon">👥</span>
          <span className="nav-text">Patients</span>
        </div>
        <div className="nav-item">
          <span className="nav-icon">📊</span>
          <span className="nav-text">Analytics</span>
        </div>
        <div className="nav-item">
          <span className="nav-icon">⚙️</span>
          <span className="nav-text">Settings</span>
        </div>
      </nav>
      
      <div className="sidebar-footer">
        <div className="user-profile">
          <div className="user-avatar">👨‍⚕️</div>
          <div className="user-info">
            <div className="user-name">Dr. Smith</div>
            <div className="user-role">Physician</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
