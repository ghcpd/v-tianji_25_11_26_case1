import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import FilterBar from '../components/FilterBar';

test('renders filter buttons and calls onFilterChange', () => {
  const onFilterChange = jest.fn();
  const { getByText } = render(
    <FilterBar currentFilter="all" onFilterChange={onFilterChange} />
  );

  const activeBtn = getByText(/Active/i);
  fireEvent.click(activeBtn);
  expect(onFilterChange).toHaveBeenCalledWith('active');
  expect(activeBtn.getAttribute('aria-pressed')).toBe('false');
});
