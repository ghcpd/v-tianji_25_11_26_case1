import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('App Component - Integration Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('renders the application', () => {
    render(<App />);
    
    expect(screen.getByText('Todo Application')).toBeInTheDocument();
    expect(screen.getByText(/manage your tasks efficiently/i)).toBeInTheDocument();
  });

  test('adds a new todo', async () => {
    render(<App />);
    
    const input = screen.getByPlaceholderText(/add a new todo/i);
    const button = screen.getByRole('button', { name: /add todo button/i });
    
    await userEvent.type(input, 'Test todo');
    await userEvent.click(button);
    
    await waitFor(() => {
      expect(screen.getByText('Test todo')).toBeInTheDocument();
    });
  });

  test('displays notification after adding todo', async () => {
    render(<App />);
    
    const input = screen.getByPlaceholderText(/add a new todo/i);
    
    await userEvent.type(input, 'Test todo');
    fireEvent.submit(input.closest('form'));
    
    await waitFor(() => {
      expect(screen.getByText(/todo added successfully/i)).toBeInTheDocument();
    });
  });

  test('toggles todo completion', async () => {
    render(<App />);
    
    // Add a todo
    const input = screen.getByPlaceholderText(/add a new todo/i);
    await userEvent.type(input, 'Test todo');
    fireEvent.submit(input.closest('form'));
    
    await waitFor(() => {
      expect(screen.getByText('Test todo')).toBeInTheDocument();
    });
    
    // Toggle it
    const checkbox = screen.getByRole('checkbox');
    await userEvent.click(checkbox);
    
    expect(checkbox).toBeChecked();
  });

  test('deletes a todo', async () => {
    render(<App />);
    
    // Add a todo
    const input = screen.getByPlaceholderText(/add a new todo/i);
    await userEvent.type(input, 'Todo to delete');
    fireEvent.submit(input.closest('form'));
    
    await waitFor(() => {
      expect(screen.getByText('Todo to delete')).toBeInTheDocument();
    });
    
    // Delete it
    const deleteButton = screen.getByRole('button', { name: /delete todo/i });
    await userEvent.click(deleteButton);
    
    await waitFor(() => {
      expect(screen.queryByText('Todo to delete')).not.toBeInTheDocument();
    });
  });

  test('filters todos correctly', async () => {
    jest.setTimeout(10000);
    render(<App />);
    
    // Add two todos
    const input = screen.getByPlaceholderText(/add a new todo/i);
    
    await userEvent.type(input, 'Active todo');
    fireEvent.submit(input.closest('form'));
    
    await waitFor(() => {
      expect(screen.getByText('Active todo')).toBeInTheDocument();
    });
    
    await userEvent.type(input, 'Completed todo');
    fireEvent.submit(input.closest('form'));
    
    await waitFor(() => {
      expect(screen.getByText('Completed todo')).toBeInTheDocument();
    });
    
    // Complete one todo
    const checkboxes = screen.getAllByRole('checkbox');
    await userEvent.click(checkboxes[1]);
    
    // Filter to show only active
    const activeFilter = screen.getByRole('button', { name: /show active todos/i });
    await userEvent.click(activeFilter);
    
    expect(screen.getByText('Active todo')).toBeInTheDocument();
    expect(screen.queryByText('Completed todo')).not.toBeInTheDocument();
    
    // Filter to show only completed
    const completedFilter = screen.getByRole('button', { name: /show completed todos/i });
    await userEvent.click(completedFilter);
    
    expect(screen.queryByText('Active todo')).not.toBeInTheDocument();
    expect(screen.getByText('Completed todo')).toBeInTheDocument();
  });

  test('updates statistics correctly', async () => {
    render(<App />);
    
    // Initially all zeros
    const statsPanel = screen.getByRole('region', { name: /todo statistics/i });
    let statValues = statsPanel.querySelectorAll('.stat-value');
    expect(statValues[0]).toHaveTextContent('0'); // Total
    expect(statValues[1]).toHaveTextContent('0'); // Active
    expect(statValues[2]).toHaveTextContent('0'); // Completed
    
    // Add a todo
    const input = screen.getByPlaceholderText(/add a new todo/i);
    await userEvent.clear(input);
    await userEvent.type(input, 'Test todo');
    fireEvent.submit(input.closest('form'));
    
    await waitFor(() => {
      const updatedStatsPanel = screen.getByRole('region', { name: /todo statistics/i });
      const updatedStatValues = updatedStatsPanel.querySelectorAll('.stat-value');
      expect(updatedStatValues[0]).toHaveTextContent('1'); // Total
      expect(updatedStatValues[1]).toHaveTextContent('1'); // Active
      expect(updatedStatValues[2]).toHaveTextContent('0'); // Completed
    });
    
    // Complete the todo
    const checkbox = screen.getByRole('checkbox');
    await userEvent.click(checkbox);
    
    await waitFor(() => {
      const finalStatsPanel = screen.getByRole('region', { name: /todo statistics/i });
      const finalStatValues = finalStatsPanel.querySelectorAll('.stat-value');
      expect(finalStatValues[1]).toHaveTextContent('0'); // Active
      expect(finalStatValues[2]).toHaveTextContent('1'); // Completed
    });
  });

  test('clears completed todos', async () => {
    render(<App />);
    
    // Add two todos
    const input = screen.getByPlaceholderText(/add a new todo/i);
    
    await userEvent.clear(input);
    await userEvent.type(input, 'Todo 1');
    fireEvent.submit(input.closest('form'));
    
    await waitFor(() => {
      expect(screen.getByText('Todo 1')).toBeInTheDocument();
    });
    
    await userEvent.clear(input);
    await userEvent.type(input, 'Todo 2');
    fireEvent.submit(input.closest('form'));
    
    await waitFor(() => {
      expect(screen.getByText('Todo 2')).toBeInTheDocument();
    });
    
    // Complete one todo
    const checkboxes = screen.getAllByRole('checkbox');
    await userEvent.click(checkboxes[0]);
    
    // Clear completed
    const clearButton = screen.getByRole('button', { name: /clear.*completed/i });
    await userEvent.click(clearButton);
    
    await waitFor(() => {
      expect(screen.queryByText('Todo 1')).not.toBeInTheDocument();
      expect(screen.getByText('Todo 2')).toBeInTheDocument();
    });
  });

  test('persists todos to localStorage', async () => {
    render(<App />);
    
    const input = screen.getByPlaceholderText(/add a new todo/i);
    await userEvent.type(input, 'Persistent todo');
    fireEvent.submit(input.closest('form'));
    
    await waitFor(() => {
      expect(screen.getByText('Persistent todo')).toBeInTheDocument();
    });
    
    const saved = localStorage.getItem('todos');
    expect(saved).toBeTruthy();
    
    const todos = JSON.parse(saved);
    expect(todos).toHaveLength(1);
    expect(todos[0].text).toBe('Persistent todo');
  });

  test('loads todos from localStorage on mount', () => {
    const savedTodos = [
      {
        id: 1,
        text: 'Saved todo',
        completed: false,
        createdAt: new Date().toISOString()
      }
    ];
    
    localStorage.setItem('todos', JSON.stringify(savedTodos));
    
    render(<App />);
    
    expect(screen.getByText('Saved todo')).toBeInTheDocument();
  });

  test('edits a todo', async () => {
    render(<App />);
    
    // Add a todo
    const input = screen.getByPlaceholderText(/add a new todo/i);
    await userEvent.type(input, 'Original text');
    fireEvent.submit(input.closest('form'));
    
    await waitFor(() => {
      expect(screen.getByText('Original text')).toBeInTheDocument();
    });
    
    // Edit it
    const editButton = screen.getByRole('button', { name: /edit todo/i });
    await userEvent.click(editButton);
    
    const editInput = screen.getByRole('textbox', { name: /edit todo text/i });
    await userEvent.clear(editInput);
    await userEvent.type(editInput, 'Updated text{Enter}');
    
    await waitFor(() => {
      expect(screen.getByText('Updated text')).toBeInTheDocument();
      expect(screen.queryByText('Original text')).not.toBeInTheDocument();
    });
  });

  test('shows empty state when no todos match filter', async () => {
    render(<App />);
    
    // Add and complete a todo
    const input = screen.getByPlaceholderText(/add a new todo/i);
    await userEvent.type(input, 'Completed todo');
    fireEvent.submit(input.closest('form'));
    
    await waitFor(() => {
      expect(screen.getByText('Completed todo')).toBeInTheDocument();
    });
    
    const checkbox = screen.getByRole('checkbox');
    await userEvent.click(checkbox);
    
    // Filter to active (should show empty state)
    const activeFilter = screen.getByRole('button', { name: /show active todos/i });
    await userEvent.click(activeFilter);
    
    expect(screen.getByText(/no todos to display/i)).toBeInTheDocument();
  });
});
