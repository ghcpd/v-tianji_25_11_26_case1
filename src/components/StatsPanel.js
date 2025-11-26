import React from 'react';
import './StatsPanel.css';

const StatsPanel = ({ stats }) => {
  const percent = stats.total === 0 ? 0 : Math.round((stats.completed / stats.total) * 100);
  return (
    <div className="stats-panel">
            <div className="stat-progress">
              <label className="sr-only" htmlFor="progress">Completed percentage</label>
              <progress id="progress" value={percent} max="100">{percent}%</progress>
              <div className="progress-text">{percent}% completed</div>
            </div>
      <div className="stat-item">
        <span className="stat-label">Total:</span>
        <span className="stat-value">{stats.total}</span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Active:</span>
        <span className="stat-value">{stats.active}</span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Completed:</span>
        <span className="stat-value">{stats.completed}</span>
      </div>
    </div>
  );
};

export default StatsPanel;



