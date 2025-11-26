import React from 'react';
import { render, screen, fireEvent, within } from '@testing-library/react';
import App from '../App';

test('full app flows: add, toggle, filter, clear, delete', () => {
  render(<App />);

  const input = screen.getByPlaceholderText(/add a new todo/i);
  const addButton = screen.getByRole('button', { name: /add/i });

  // Add two todos
  fireEvent.change(input, { target: { value: 'Task A' } });
  fireEvent.click(addButton);
  fireEvent.change(input, { target: { value: 'Task B' } });
  fireEvent.click(addButton);

  // Check both present
  expect(screen.getByText(/Task A/i)).toBeInTheDocument();
  expect(screen.getByText(/Task B/i)).toBeInTheDocument();

  // Toggle Task A
  const taskACheckbox = screen.getAllByRole('checkbox')[0];
  fireEvent.click(taskACheckbox);

  // Stats should show 2 total, 1 active, 1 completed
  const statsPanel = screen.getByTestId('stats-panel');
  const totalStat = within(statsPanel).getByLabelText(/Total/i).querySelector('.stat-value');
  const activeStat = within(statsPanel).getByLabelText(/Active/i).querySelector('.stat-value');
  const completedStat = within(statsPanel).getByLabelText(/Completed/i).querySelector('.stat-value');
  expect(totalStat.textContent).toBe('2');
  expect(activeStat.textContent).toBe('1');
  expect(completedStat.textContent).toBe('1');

  // Filter 'Active' should show only Task B
  const activeFilter = screen.getByRole('button', { name: /Show Active todos/i });
  fireEvent.click(activeFilter);
  expect(screen.queryByText(/Task A/i)).not.toBeInTheDocument();
  expect(screen.getByText(/Task B/i)).toBeInTheDocument();

  // Show Completed filter
  const completedFilter = screen.getByRole('button', { name: /Show Completed todos/i });
  fireEvent.click(completedFilter);
  expect(screen.getByText(/Task A/i)).toBeInTheDocument();

  // Clear completed
  const clearButton = screen.getByText(/Clear Completed/i);
  fireEvent.click(clearButton);
  expect(screen.queryByText(/Task A/i)).not.toBeInTheDocument();

  // Switch to All and delete Task B
  const allFilter = screen.getByRole('button', { name: /All/i });
  fireEvent.click(allFilter);
  const deleteBtn = screen.getByTitle(/Delete todo/i);
  fireEvent.click(deleteBtn);
  expect(screen.queryByText(/Task B/i)).not.toBeInTheDocument();
});
