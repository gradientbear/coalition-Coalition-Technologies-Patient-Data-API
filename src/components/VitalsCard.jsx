import React from 'react';
import './VitalsCard.css';

const VitalsCard = ({ vitals }) => {
  if (!vitals) return null;

  return (
    <div className="vitals-card">
      <h3 className="card-title">Vital Signs</h3>
      
      <div className="vitals-grid">
        <div className="vital-item">
          <div className="vital-label">Blood Pressure</div>
          <div className="vital-value">
            {vitals.bloodPressure.systolic}/{vitals.bloodPressure.diastolic}
          </div>
          <div className="vital-unit">mmHg</div>
        </div>
        
        <div className="vital-item">
          <div className="vital-label">Heart Rate</div>
          <div className="vital-value">{vitals.heartRate}</div>
          <div className="vital-unit">bpm</div>
        </div>
        
        <div className="vital-item">
          <div className="vital-label">Temperature</div>
          <div className="vital-value">{vitals.temperature}</div>
          <div className="vital-unit">°F</div>
        </div>
        
        <div className="vital-item">
          <div className="vital-label">Weight</div>
          <div className="vital-value">{vitals.weight}</div>
          <div className="vital-unit">lbs</div>
        </div>
        
        <div className="vital-item">
          <div className="vital-label">Height</div>
          <div className="vital-value">{vitals.height}</div>
          <div className="vital-unit">in</div>
        </div>
        
        <div className="vital-item">
          <div className="vital-label">BMI</div>
          <div className="vital-value">{vitals.bmi}</div>
          <div className="vital-unit">kg/m²</div>
        </div>
      </div>
    </div>
  );
};

export default VitalsCard;
