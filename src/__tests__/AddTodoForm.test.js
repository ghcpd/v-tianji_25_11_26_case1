import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import AddTodoForm from '../components/AddTodoForm';

describe('AddTodoForm', () => {
  test('disables Add button when input is empty', () => {
    const mockAdd = jest.fn();
    render(<AddTodoForm onAdd={mockAdd} />);
    const addButton = screen.getByRole('button', { name: /add/i });
    expect(addButton).toBeDisabled();
  });

  test('calls onAdd with text and priority and clears input on success', () => {
    const mockAdd = jest.fn(() => ({ success: true }));
    render(<AddTodoForm onAdd={mockAdd} />);

    const input = screen.getByLabelText(/add a new todo/i);
    const prioritySelect = screen.getByLabelText(/select priority/i);
    const addButton = screen.getByRole('button', { name: /add/i });

    fireEvent.change(input, { target: { value: 'Test Todo' } });
    fireEvent.change(prioritySelect, { target: { value: 'high' } });
    expect(addButton).toBeEnabled();

    fireEvent.click(addButton);

    expect(mockAdd).toHaveBeenCalledWith('Test Todo', 'high');
    expect(input).toHaveValue('');
    expect(prioritySelect).toHaveValue('medium');
  });

  test('shows error message on duplicate todo', () => {
    const mockAdd = jest.fn(() => ({ success: false, error: 'duplicate' }));
    render(<AddTodoForm onAdd={mockAdd} />);

    const input = screen.getByLabelText(/add a new todo/i);
    const addButton = screen.getByRole('button', { name: /add/i });

    fireEvent.change(input, { target: { value: 'Duplicate' } });
    fireEvent.click(addButton);

    expect(mockAdd).toHaveBeenCalled();
    expect(screen.getByText(/already exists/i)).toBeInTheDocument();
  });
});
