import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AddTodoForm from './AddTodoForm';

describe('AddTodoForm Component', () => {
  const mockOnAdd = jest.fn();

  beforeEach(() => {
    mockOnAdd.mockClear();
  });

  test('renders input and button', () => {
    render(<AddTodoForm onAdd={mockOnAdd} />);
    
    expect(screen.getByPlaceholderText(/add a new todo/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /add todo button/i })).toBeInTheDocument();
  });

  test('button is disabled when input is empty', () => {
    render(<AddTodoForm onAdd={mockOnAdd} />);
    
    const button = screen.getByRole('button', { name: /add todo button/i });
    expect(button).toBeDisabled();
  });

  test('button is enabled when input has text', async () => {
    render(<AddTodoForm onAdd={mockOnAdd} />);
    
    const input = screen.getByPlaceholderText(/add a new todo/i);
    const button = screen.getByRole('button', { name: /add todo button/i });
    
    await userEvent.type(input, 'New todo item');
    
    expect(button).toBeEnabled();
  });

  test('calls onAdd with input value when form is submitted', async () => {
    render(<AddTodoForm onAdd={mockOnAdd} />);
    
    const input = screen.getByPlaceholderText(/add a new todo/i);
    const button = screen.getByRole('button', { name: /add todo button/i });
    
    await userEvent.type(input, 'Test todo');
    await userEvent.click(button);
    
    expect(mockOnAdd).toHaveBeenCalledWith('Test todo');
    expect(mockOnAdd).toHaveBeenCalledTimes(1);
  });

  test('clears input after successful submission', async () => {
    render(<AddTodoForm onAdd={mockOnAdd} />);
    
    const input = screen.getByPlaceholderText(/add a new todo/i);
    
    await userEvent.type(input, 'Test todo');
    fireEvent.submit(input.closest('form'));
    
    await waitFor(() => {
      expect(input).toHaveValue('');
    });
  });

  test('shows error when trying to submit empty input', async () => {
    render(<AddTodoForm onAdd={mockOnAdd} />);
    
    const form = screen.getByRole('form', { name: /add new todo form/i });
    fireEvent.submit(form);
    
    await waitFor(() => {
      expect(screen.getByText(/please enter a todo item/i)).toBeInTheDocument();
    });
    expect(mockOnAdd).not.toHaveBeenCalled();
  });

  test('trims whitespace from input', async () => {
    render(<AddTodoForm onAdd={mockOnAdd} />);
    
    const input = screen.getByPlaceholderText(/add a new todo/i);
    
    await userEvent.type(input, '  Test todo  ');
    fireEvent.submit(input.closest('form'));
    
    expect(mockOnAdd).toHaveBeenCalledWith('Test todo');
  });

  test('displays character count', () => {
    render(<AddTodoForm onAdd={mockOnAdd} />);
    
    expect(screen.getByText(/200 characters remaining/i)).toBeInTheDocument();
  });

  test('updates character count as user types', async () => {
    render(<AddTodoForm onAdd={mockOnAdd} />);
    
    const input = screen.getByPlaceholderText(/add a new todo/i);
    
    await userEvent.type(input, 'Hello');
    
    expect(screen.getByText(/195 characters remaining/i)).toBeInTheDocument();
  });

  test('shows warning when character count is low', async () => {
    render(<AddTodoForm onAdd={mockOnAdd} />);
    
    const input = screen.getByPlaceholderText(/add a new todo/i);
    const longText = 'a'.repeat(185);
    
    await userEvent.type(input, longText);
    
    const charCount = screen.getByText(/15 characters remaining/i);
    expect(charCount).toHaveClass('warning');
  });

  test('has proper accessibility attributes', () => {
    render(<AddTodoForm onAdd={mockOnAdd} />);
    
    const input = screen.getByPlaceholderText(/add a new todo/i);
    
    expect(input).toHaveAttribute('aria-label', 'New todo text');
    expect(input).toHaveAttribute('aria-describedby', 'todo-char-count');
    expect(input).toHaveAttribute('maxLength', '200');
  });

  test('clears error message when user starts typing', async () => {
    render(<AddTodoForm onAdd={mockOnAdd} />);
    
    const form = screen.getByRole('form', { name: /add new todo form/i });
    fireEvent.submit(form);
    
    await waitFor(() => {
      expect(screen.getByText(/please enter a todo item/i)).toBeInTheDocument();
    });
    
    const input = screen.getByPlaceholderText(/add a new todo/i);
    await userEvent.type(input, 'New');
    
    await waitFor(() => {
      expect(screen.queryByText(/please enter a todo item/i)).not.toBeInTheDocument();
    });
  });
});
