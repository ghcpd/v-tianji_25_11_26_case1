import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FilterBar from './FilterBar';

describe('FilterBar Component', () => {
  const mockOnFilterChange = jest.fn();

  beforeEach(() => {
    mockOnFilterChange.mockClear();
  });

  test('renders all filter buttons', () => {
    render(<FilterBar currentFilter="all" onFilterChange={mockOnFilterChange} />);
    
    expect(screen.getByRole('button', { name: /show all todos/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /show active todos/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /show completed todos/i })).toBeInTheDocument();
  });

  test('highlights active filter button', () => {
    render(<FilterBar currentFilter="active" onFilterChange={mockOnFilterChange} />);
    
    const activeButton = screen.getByRole('button', { name: /show active todos/i });
    expect(activeButton).toHaveClass('active');
    expect(activeButton).toHaveAttribute('aria-pressed', 'true');
  });

  test('calls onFilterChange when filter is clicked', async () => {
    render(<FilterBar currentFilter="all" onFilterChange={mockOnFilterChange} />);
    
    const completedButton = screen.getByRole('button', { name: /show completed todos/i });
    await userEvent.click(completedButton);
    
    expect(mockOnFilterChange).toHaveBeenCalledWith('completed');
    expect(mockOnFilterChange).toHaveBeenCalledTimes(1);
  });

  test('has proper accessibility attributes', () => {
    render(<FilterBar currentFilter="all" onFilterChange={mockOnFilterChange} />);
    
    const filterGroup = screen.getByRole('group', { name: /filter todos/i });
    expect(filterGroup).toBeInTheDocument();
    
    const buttons = screen.getAllByRole('button');
    buttons.forEach(button => {
      expect(button).toHaveAttribute('aria-pressed');
      expect(button).toHaveAttribute('aria-label');
    });
  });

  test('only one button is active at a time', () => {
    render(<FilterBar currentFilter="completed" onFilterChange={mockOnFilterChange} />);
    
    const allButton = screen.getByRole('button', { name: /show all todos/i });
    const activeButton = screen.getByRole('button', { name: /show active todos/i });
    const completedButton = screen.getByRole('button', { name: /show completed todos/i });
    
    expect(allButton).not.toHaveClass('active');
    expect(activeButton).not.toHaveClass('active');
    expect(completedButton).toHaveClass('active');
  });
});
