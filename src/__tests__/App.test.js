import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

describe('App Component', () => {
  beforeEach(() => {
    localStorage.getItem.mockReturnValue(null);
  });

  test('renders app title and description', () => {
    render(<App />);
    expect(screen.getByText('Todo Application')).toBeInTheDocument();
    expect(screen.getByText('Manage your tasks efficiently')).toBeInTheDocument();
  });

  test('renders stats panel, form, filter bar, and todo list', () => {
    render(<App />);
    expect(screen.getByRole('region', { name: /todo statistics/i })).toBeInTheDocument();
    expect(screen.getByRole('form', { name: /add new todo/i })).toBeInTheDocument();
    expect(screen.getByRole('group', { name: /filter todos/i })).toBeInTheDocument();
  });

  test('shows initial empty state message', () => {
    render(<App />);
    expect(screen.getByText('No todos found')).toBeInTheDocument();
    expect(screen.getByText('Add a new task above to get started!')).toBeInTheDocument();
  });

  test('adds a new todo when form is submitted', async () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Add a new todo...');
    const button = screen.getByRole('button', { name: /add/i });

    await userEvent.type(input, 'Test todo');
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText('Test todo')).toBeInTheDocument();
    });
  });

  test('does not add empty todos', async () => {
    render(<App />);
    const button = screen.getByRole('button', { name: /add/i });
    fireEvent.click(button);

    const emptyMessage = screen.getByText('No todos found');
    expect(emptyMessage).toBeInTheDocument();
  });

  test('toggles todo completion status', async () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Add a new todo...');
    const addButton = screen.getByRole('button', { name: /add/i });

    await userEvent.type(input, 'Test todo');
    fireEvent.click(addButton);

    await waitFor(() => {
      const checkbox = screen.getByRole('checkbox', { name: /toggle completion/i });
      expect(checkbox).not.toBeChecked();

      fireEvent.click(checkbox);
      expect(checkbox).toBeChecked();
    });
  });

  test('deletes a todo', async () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Add a new todo...');
    const addButton = screen.getByRole('button', { name: /add/i });

    await userEvent.type(input, 'Test todo');
    fireEvent.click(addButton);

    await waitFor(() => {
      expect(screen.getByText('Test todo')).toBeInTheDocument();
    });

    const deleteButton = screen.getByRole('button', { name: /delete.*test todo/i });
    fireEvent.click(deleteButton);

    await waitFor(() => {
      expect(screen.queryByText('Test todo')).not.toBeInTheDocument();
    });
  });

  test('filters todos correctly', async () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Add a new todo...');
    const addButton = screen.getByRole('button', { name: /add/i });

    // Add first todo
    await userEvent.type(input, 'Todo 1');
    fireEvent.click(addButton);

    // Add second todo
    await userEvent.type(input, 'Todo 2');
    fireEvent.click(addButton);

    await waitFor(() => {
      expect(screen.getByText('Todo 1')).toBeInTheDocument();
      expect(screen.getByText('Todo 2')).toBeInTheDocument();
    });

    // Complete first todo
    const checkboxes = screen.getAllByRole('checkbox', { name: /toggle completion/i });
    fireEvent.click(checkboxes[0]);

    // Click Active filter
    const activeButton = screen.getByRole('button', { name: /show active todos/i });
    fireEvent.click(activeButton);

    await waitFor(() => {
      expect(screen.getByText('Todo 2')).toBeInTheDocument();
      expect(screen.queryByText('Todo 1')).not.toBeInTheDocument();
    });

    // Click Completed filter
    const completedButton = screen.getByRole('button', { name: /show completed todos/i });
    fireEvent.click(completedButton);

    await waitFor(() => {
      expect(screen.getByText('Todo 1')).toBeInTheDocument();
      expect(screen.queryByText('Todo 2')).not.toBeInTheDocument();
    });
  });

  test('shows clear completed button when there are completed todos', async () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Add a new todo...');
    const addButton = screen.getByRole('button', { name: /add/i });

    await userEvent.type(input, 'Test todo');
    fireEvent.click(addButton);

    await waitFor(() => {
      const checkbox = screen.getByRole('checkbox');
      fireEvent.click(checkbox);
    });

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /clear.*completed/i })).toBeInTheDocument();
    });
  });

  test('clears all completed todos', async () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Add a new todo...');
    const addButton = screen.getByRole('button', { name: /add/i });

    await userEvent.type(input, 'Todo 1');
    fireEvent.click(addButton);

    await userEvent.type(input, 'Todo 2');
    fireEvent.click(addButton);

    await waitFor(() => {
      const checkboxes = screen.getAllByRole('checkbox', { name: /toggle completion/i });
      fireEvent.click(checkboxes[0]);
    });

    await waitFor(() => {
      const clearButton = screen.getByRole('button', { name: /clear.*completed/i });
      fireEvent.click(clearButton);
    });

    await waitFor(() => {
      expect(screen.getByText('Todo 2')).toBeInTheDocument();
      expect(screen.queryByText('Todo 1')).not.toBeInTheDocument();
    });
  });

  test('updates todo text', async () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Add a new todo...');
    const addButton = screen.getByRole('button', { name: /add/i });

    await userEvent.type(input, 'Original text');
    fireEvent.click(addButton);

    await waitFor(() => {
      expect(screen.getByText('Original text')).toBeInTheDocument();
    });

    const todoText = screen.getByText('Original text');
    fireEvent.doubleClick(todoText);

    await waitFor(() => {
      const editInput = screen.getByDisplayValue('Original text');
      expect(editInput).toBeInTheDocument();
    });

    const editInput = screen.getByDisplayValue('Original text');
    await userEvent.clear(editInput);
    await userEvent.type(editInput, 'Updated text');
    fireEvent.blur(editInput);

    await waitFor(() => {
      expect(screen.getByText('Updated text')).toBeInTheDocument();
      expect(screen.queryByText('Original text')).not.toBeInTheDocument();
    });
  });

  test('persists todos to localStorage', async () => {
    localStorage.setItem.mockImplementation(() => {});
    render(<App />);
    const input = screen.getByPlaceholderText('Add a new todo...');
    const addButton = screen.getByRole('button', { name: /add/i });

    await userEvent.type(input, 'Test todo');
    fireEvent.click(addButton);

    await waitFor(() => {
      expect(localStorage.setItem).toHaveBeenCalledWith(
        'todos',
        expect.stringContaining('Test todo')
      );
    });
  });

  test('loads todos from localStorage on mount', () => {
    const mockTodos = [
      { id: 1, text: 'Saved todo', completed: false, createdAt: new Date().toISOString(), priority: 'medium' }
    ];
    localStorage.getItem.mockReturnValue(JSON.stringify(mockTodos));

    render(<App />);
    expect(screen.getByText('Saved todo')).toBeInTheDocument();
  });

  test('updates stats panel correctly', async () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Add a new todo...');
    const addButton = screen.getByRole('button', { name: /add/i });

    // Add a todo
    await userEvent.type(input, 'Test todo');
    fireEvent.click(addButton);

    await waitFor(() => {
      expect(screen.getByText('1')).toBeInTheDocument(); // Total count
    });
  });
});
