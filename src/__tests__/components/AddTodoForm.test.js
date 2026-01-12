import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AddTodoForm from '../../components/AddTodoForm';

describe('AddTodoForm Component', () => {
  test('renders form with input and button', () => {
    const onAdd = jest.fn();
    render(<AddTodoForm onAdd={onAdd} />);

    expect(screen.getByPlaceholderText('Add a new todo...')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /add/i })).toBeInTheDocument();
  });

  test('displays character count', async () => {
    const onAdd = jest.fn();
    render(<AddTodoForm onAdd={onAdd} />);

    const input = screen.getByPlaceholderText('Add a new todo...');
    await userEvent.type(input, 'Hello');

    expect(screen.getByText('5/100')).toBeInTheDocument();
  });

  test('limits input to 100 characters', async () => {
    const onAdd = jest.fn();
    render(<AddTodoForm onAdd={onAdd} />);

    const input = screen.getByPlaceholderText('Add a new todo...');
    const longText = 'a'.repeat(150);

    await userEvent.type(input, longText);

    expect(input.value.length).toBeLessThanOrEqual(100);
  });

  test('button is disabled when input is empty', () => {
    const onAdd = jest.fn();
    render(<AddTodoForm onAdd={onAdd} />);

    const button = screen.getByRole('button', { name: /add/i });
    expect(button).toBeDisabled();
  });

  test('button is enabled when input has text', async () => {
    const onAdd = jest.fn();
    render(<AddTodoForm onAdd={onAdd} />);

    const input = screen.getByPlaceholderText('Add a new todo...');
    const button = screen.getByRole('button', { name: /add/i });

    await userEvent.type(input, 'Test');

    expect(button).not.toBeDisabled();
  });

  test('calls onAdd with trimmed text', async () => {
    const onAdd = jest.fn();
    render(<AddTodoForm onAdd={onAdd} />);

    const input = screen.getByPlaceholderText('Add a new todo...');
    const button = screen.getByRole('button', { name: /add/i });

    await userEvent.type(input, '  Test todo  ');
    fireEvent.click(button);

    expect(onAdd).toHaveBeenCalledWith('Test todo');
  });

  test('clears input after submission', async () => {
    const onAdd = jest.fn();
    render(<AddTodoForm onAdd={onAdd} />);

    const input = screen.getByPlaceholderText('Add a new todo...');
    const button = screen.getByRole('button', { name: /add/i });

    await userEvent.type(input, 'Test todo');
    fireEvent.click(button);

    expect(input.value).toBe('');
  });

  test('submits form on Enter key', async () => {
    const onAdd = jest.fn();
    render(<AddTodoForm onAdd={onAdd} />);

    const input = screen.getByPlaceholderText('Add a new todo...');
    await userEvent.type(input, 'Test todo{Enter}');

    expect(onAdd).toHaveBeenCalledWith('Test todo');
  });

  test('does not submit empty todos', async () => {
    const onAdd = jest.fn();
    render(<AddTodoForm onAdd={onAdd} />);

    const button = screen.getByRole('button', { name: /add/i });
    fireEvent.click(button);

    expect(onAdd).not.toHaveBeenCalled();
  });

  test('has proper ARIA labels and attributes', () => {
    const onAdd = jest.fn();
    render(<AddTodoForm onAdd={onAdd} />);

    const form = screen.getByRole('form', { name: /add new todo/i });
    expect(form).toBeInTheDocument();

    const input = screen.getByLabelText('Todo input field');
    expect(input).toBeInTheDocument();

    const button = screen.getByLabelText('Add todo button');
    expect(button).toBeInTheDocument();
  });

  test('has character count with aria-live', () => {
    const onAdd = jest.fn();
    render(<AddTodoForm onAdd={onAdd} />);

    const charCount = screen.getByText('0/100');
    expect(charCount).toHaveAttribute('aria-live', 'polite');
  });
});
