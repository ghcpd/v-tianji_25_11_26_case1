import React from 'react';
import './FilterBar.css';

const FilterBar = ({
  currentFilter,
  onFilterChange,
  searchTerm,
  onSearchChange,
  sortOption,
  onSortChange
}) => {
  const filters = [
    { id: 'all', label: 'All' },
    { id: 'active', label: 'Active' },
    { id: 'completed', label: 'Completed' }
  ];

  return (
    <div className="filter-bar" role="group" aria-label="Filter and search todos">
      <div className="filter-buttons" role="radiogroup" aria-label="Filter todos by status">
        {filters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => onFilterChange(filter.id)}
            className={`filter-button ${currentFilter === filter.id ? 'active' : ''}`}
            aria-pressed={currentFilter === filter.id}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="filter-utils">
        <label htmlFor="todo-search" className="sr-only">Search todos</label>
        <input
          id="todo-search"
          type="search"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="filter-search"
          placeholder="Search todos..."
        />

        <label htmlFor="todo-sort" className="sr-only">Sort todos</label>
        <select
          id="todo-sort"
          className="filter-sort"
          value={sortOption}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="created-desc">Newest first</option>
          <option value="created-asc">Oldest first</option>
          <option value="priority-desc">Priority: High → Low</option>
          <option value="priority-asc">Priority: Low → High</option>
        </select>
      </div>
    </div>
  );
};

export default FilterBar;



