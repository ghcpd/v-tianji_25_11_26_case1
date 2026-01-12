import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import FilterBar from '../../components/FilterBar';

describe('FilterBar Component', () => {
  test('renders all filter buttons', () => {
    const onFilterChange = jest.fn();
    render(<FilterBar currentFilter="all" onFilterChange={onFilterChange} />);

    expect(screen.getByRole('button', { name: /all/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /active/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /completed/i })).toBeInTheDocument();
  });

  test('marks active filter button', () => {
    const onFilterChange = jest.fn();
    const { container } = render(<FilterBar currentFilter="active" onFilterChange={onFilterChange} />);

    const activeButton = container.querySelector('.filter-button.active');
    expect(activeButton).toHaveTextContent('Active');
  });

  test('calls onFilterChange when filter button is clicked', () => {
    const onFilterChange = jest.fn();
    render(<FilterBar currentFilter="all" onFilterChange={onFilterChange} />);

    const activeButton = screen.getByRole('button', { name: /show active todos/i });
    fireEvent.click(activeButton);

    expect(onFilterChange).toHaveBeenCalledWith('active');
  });

  test('has proper ARIA attributes for active state', () => {
    const onFilterChange = jest.fn();
    const { container } = render(<FilterBar currentFilter="active" onFilterChange={onFilterChange} />);

    const buttons = screen.getAllByRole('button');
    const activeButton = buttons[1]; // Active button is second

    expect(activeButton).toHaveAttribute('aria-pressed', 'true');
  });

  test('has proper ARIA attributes for inactive state', () => {
    const onFilterChange = jest.fn();
    const { container } = render(<FilterBar currentFilter="active" onFilterChange={onFilterChange} />);

    const allButton = screen.getByRole('button', { name: /show all todos/i });
    expect(allButton).toHaveAttribute('aria-pressed', 'false');
  });

  test('has group role with proper aria-label', () => {
    const onFilterChange = jest.fn();
    const { container } = render(<FilterBar currentFilter="all" onFilterChange={onFilterChange} />);

    const group = container.querySelector('[role="group"]');
    expect(group).toHaveAttribute('aria-label', 'Filter todos');
  });

  test('updates active state when currentFilter prop changes', () => {
    const onFilterChange = jest.fn();
    const { rerender, container } = render(<FilterBar currentFilter="all" onFilterChange={onFilterChange} />);

    let activeButton = container.querySelector('.filter-button.active');
    expect(activeButton).toHaveTextContent('All');

    rerender(<FilterBar currentFilter="completed" onFilterChange={onFilterChange} />);

    activeButton = container.querySelector('.filter-button.active');
    expect(activeButton).toHaveTextContent('Completed');
  });

  test('all filter buttons are clickable', () => {
    const onFilterChange = jest.fn();
    render(<FilterBar currentFilter="all" onFilterChange={onFilterChange} />);

    const allButton = screen.getByRole('button', { name: /show all todos/i });
    const activeButton = screen.getByRole('button', { name: /show active todos/i });
    const completedButton = screen.getByRole('button', { name: /show completed todos/i });

    fireEvent.click(allButton);
    expect(onFilterChange).toHaveBeenCalledWith('all');

    fireEvent.click(activeButton);
    expect(onFilterChange).toHaveBeenCalledWith('active');

    fireEvent.click(completedButton);
    expect(onFilterChange).toHaveBeenCalledWith('completed');
  });
});
