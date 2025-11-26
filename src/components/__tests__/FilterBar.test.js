import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import FilterBar from '../FilterBar';

describe('FilterBar', () => {
  test('renders filter buttons and highlights active', () => {
    const onFilterChange = jest.fn();
    render(<FilterBar currentFilter="active" onFilterChange={onFilterChange} />);

    const activeButton = screen.getByRole('tab', { name: /active/i });
    expect(activeButton).toHaveAttribute('aria-pressed', 'true');
  });

  test('clicking a filter calls onFilterChange', () => {
    const onFilterChange = jest.fn();
    render(<FilterBar currentFilter="all" onFilterChange={onFilterChange} />);

    const activeButton = screen.getByRole('tab', { name: /active/i });
    fireEvent.click(activeButton);
    expect(onFilterChange).toHaveBeenCalledWith('active');
  });
});
