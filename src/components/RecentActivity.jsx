import React from 'react';
import './RecentActivity.css';

const RecentActivity = ({ activities }) => {
  if (!activities || activities.length === 0) return null;

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'normal':
        return 'status-normal';
      case 'completed':
        return 'status-completed';
      case 'pending':
        return 'status-pending';
      default:
        return 'status-default';
    }
  };

  return (
    <div className="recent-activity">
      <h3 className="card-title">Recent Activity</h3>
      
      <div className="activity-list">
        {activities.map((activity, index) => (
          <div key={index} className="activity-item">
            <div className="activity-date">
              {new Date(activity.date).toLocaleDateString()}
            </div>
            <div className="activity-content">
              <div className="activity-description">
                {activity.activity}
              </div>
              <div className={`activity-status ${getStatusColor(activity.status)}`}>
                {activity.status}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivity;
