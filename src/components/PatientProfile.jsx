import React from 'react';
import './PatientProfile.css';

const PatientProfile = ({ patient }) => {
  if (!patient) return null;

  return (
    <div className="patient-profile">
      <div className="profile-header">
        <div className="patient-avatar">
          <div className="avatar-circle">
            {patient.name.split(' ').map(n => n[0]).join('')}
          </div>
        </div>
        <div className="patient-info">
          <h2 className="patient-name">{patient.name}</h2>
          <p className="patient-id">ID: {patient.id}</p>
          <div className="patient-status">
            <span className="status-indicator active"></span>
            <span className="status-text">Active</span>
          </div>
        </div>
      </div>
      
      <div className="profile-details">
        <div className="detail-row">
          <span className="detail-label">Email:</span>
          <span className="detail-value">{patient.email}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Phone:</span>
          <span className="detail-value">{patient.phone}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Address:</span>
          <span className="detail-value">
            {patient.address.street}, {patient.address.city} {patient.address.zipcode}
          </span>
        </div>
      </div>
    </div>
  );
};

export default PatientProfile;
