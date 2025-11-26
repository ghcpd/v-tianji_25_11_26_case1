import React from 'react';
import './FilterBar.css';

const FilterBar = ({ currentFilter, onFilterChange }) => {
  const filters = [
    { id: 'all', label: 'All' },
    { id: 'active', label: 'Active' },
    { id: 'completed', label: 'Completed' }
  ];

  return (
    <div className="filter-bar" role="group" aria-label="Filter todos">
      {filters.map(filter => (
        <button
          key={filter.id}
          onClick={() => onFilterChange(filter.id)}
          className={`filter-button ${currentFilter === filter.id ? 'active' : ''}`}
          aria-pressed={currentFilter === filter.id}
          aria-label={`Show ${filter.label.toLowerCase()} todos`}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
};

export default FilterBar;



