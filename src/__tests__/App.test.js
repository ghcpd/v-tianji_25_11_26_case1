import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from '../App';

beforeEach(() => {
  window.localStorage.clear();
});

describe('App integration', () => {
  const addTodo = async (text, priority = 'medium') => {
    const input = screen.getByLabelText(/add a new todo/i);
    const prioritySelect = screen.getByLabelText(/select priority/i);
    const addButton = screen.getByRole('button', { name: /add/i });

    fireEvent.change(input, { target: { value: text } });
    fireEvent.change(prioritySelect, { target: { value: priority } });
    fireEvent.click(addButton);

    await screen.findByText(text);
  };

  test('adds a todo and updates stats', async () => {
    render(<App />);

    await addTodo('Task 1');

    expect(screen.getByText('Task 1')).toBeInTheDocument();
    const statsValues = Array.from(document.querySelectorAll('.stat-value')).map(
      (el) => el.textContent
    );
    expect(statsValues).toEqual(['1', '1', '0']);
  });

  test('filters, searches, toggles completion, and clears completed', async () => {
    render(<App />);

    await addTodo('Walk dog', 'high');
    await addTodo('Write report', 'low');

    // Mark 'Walk dog' completed
    const walkDogCheckbox = screen.getByLabelText(/mark walk dog as completed/i);
    fireEvent.click(walkDogCheckbox);

    // Completed filter shows only completed todo
    fireEvent.click(screen.getByRole('button', { name: /^completed$/i }));
    expect(screen.getByText('Walk dog')).toBeInTheDocument();
    expect(screen.queryByText('Write report')).not.toBeInTheDocument();

    // Active filter shows only active todo
    fireEvent.click(screen.getByRole('button', { name: /^active$/i }));
    expect(screen.getByText('Write report')).toBeInTheDocument();
    expect(screen.queryByText('Walk dog')).not.toBeInTheDocument();

    // Search narrows results
    const search = screen.getByPlaceholderText(/search todos/i);
    fireEvent.change(search, { target: { value: 'write' } });
    expect(screen.getByText('Write report')).toBeInTheDocument();
    expect(screen.queryByText('Walk dog')).not.toBeInTheDocument();

    // Clear completed removes completed todo
    fireEvent.change(search, { target: { value: '' } });
    fireEvent.click(screen.getByRole('button', { name: /all/i }));
    fireEvent.click(screen.getByRole('button', { name: /clear completed/i }));

    await waitFor(() => {
      expect(screen.queryByText('Walk dog')).not.toBeInTheDocument();
    });

    // Stats reflect remaining todo
    const statsValues = Array.from(document.querySelectorAll('.stat-value')).map(
      (el) => el.textContent
    );
    expect(statsValues).toEqual(['1', '1', '0']);
  });
});
