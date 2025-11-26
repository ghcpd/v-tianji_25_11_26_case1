import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from '../App';

beforeEach(() => {
  localStorage.clear();
});

describe('App integration', () => {
  test('can add, toggle, filter, and clear todos', () => {
    render(<App />);

    const input = screen.getByPlaceholderText(/add a new todo/i);
    const addBtn = screen.getByRole('button', { name: /add/i });
    fireEvent.change(input, { target: { value: 'First task' } });
    fireEvent.click(addBtn);
    expect(screen.getByText('First task')).toBeInTheDocument();

    // mark completed
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    expect(checkbox).toBeChecked();

    // filter to active should hide it
    const activeFilter = screen.getByRole('tab', { name: /active/i });
    fireEvent.click(activeFilter);
    expect(screen.queryByText('First task')).not.toBeInTheDocument();

    // filter to completed should show it
    const completedFilter = screen.getByRole('tab', { name: /completed/i });
    fireEvent.click(completedFilter);
    expect(screen.getByText('First task')).toBeInTheDocument();

    // clear completed (confirm)
    window.confirm = jest.fn(() => true);
    const clearBtn = screen.getByText(/clear completed/i);
    fireEvent.click(clearBtn);
    expect(screen.queryByText('First task')).not.toBeInTheDocument();
  });
});
