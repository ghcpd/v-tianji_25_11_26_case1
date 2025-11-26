import React from 'react';
import './StatsPanel.css';

const StatsPanel = ({ stats }) => {
  return (
    <section className="stats-panel" aria-label="Todo statistics">
      <div className="stat-item">
        <span className="stat-label" id="total-label">Total</span>
        <span className="stat-value" aria-labelledby="total-label" role="status">
          {stats.total}
        </span>
      </div>
      <div className="stat-item">
        <span className="stat-label" id="active-label">Active</span>
        <span className="stat-value" aria-labelledby="active-label" role="status">
          {stats.active}
        </span>
      </div>
      <div className="stat-item">
        <span className="stat-label" id="completed-label">Completed</span>
        <span className="stat-value" aria-labelledby="completed-label" role="status">
          {stats.completed}
        </span>
      </div>
    </section>
  );
};

export default StatsPanel;



