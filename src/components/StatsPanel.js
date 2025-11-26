import React, { useMemo } from 'react';
import './StatsPanel.css';

const StatsPanel = ({ stats }) => {
  const completionRate = useMemo(() => {
    if (!stats.total) return 0;
    return Math.round((stats.completed / stats.total) * 100);
  }, [stats]);

  return (
    <div className="stats-panel" aria-label="Todo statistics">
      <div className="stat-item">
        <span className="stat-label">Total</span>
        <span className="stat-value">{stats.total}</span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Active</span>
        <span className="stat-value">{stats.active}</span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Completed</span>
        <span className="stat-value">{stats.completed}</span>
      </div>

      <div className="stat-progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow={completionRate}>
        <div className="stat-progress-fill" style={{ width: `${completionRate}%` }} />
      </div>
      <span className="stat-progress-label">Completion: {completionRate}%</span>
    </div>
  );
};

export default StatsPanel;



