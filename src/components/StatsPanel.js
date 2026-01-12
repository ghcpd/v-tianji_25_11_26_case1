import React from 'react';
import './StatsPanel.css';

const StatsPanel = ({ stats }) => {
  return (
    <div 
      className="stats-panel"
      role="region"
      aria-label="Todo statistics"
    >
      <div className="stat-item">
        <span className="stat-label">Total:</span>
        <span className="stat-value" aria-label={`${stats.total} total todos`}>
          {stats.total}
        </span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Active:</span>
        <span className="stat-value" aria-label={`${stats.active} active todos`}>
          {stats.active}
        </span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Completed:</span>
        <span className="stat-value" aria-label={`${stats.completed} completed todos`}>
          {stats.completed}
        </span>
      </div>
    </div>
  );
};

export default StatsPanel;



