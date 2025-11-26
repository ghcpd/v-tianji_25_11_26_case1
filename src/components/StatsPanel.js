import React from 'react';
import './StatsPanel.css';

const StatsPanel = ({ stats }) => {
  return (
    <div className="stats-panel" role="region" aria-label="Stats" data-testid="stats-panel">
      <div className="stat-item" aria-label="Total">
        <span className="stat-label">Total:</span>
        <span className="stat-value">{stats.total}</span>
      </div>
      <div className="stat-item" aria-label="Active">
        <span className="stat-label">Active:</span>
        <span className="stat-value">{stats.active}</span>
      </div>
      <div className="stat-item" aria-label="Completed">
        <span className="stat-label">Completed:</span>
        <span className="stat-value">{stats.completed}</span>
      </div>
    </div>
  );
};

export default StatsPanel;



