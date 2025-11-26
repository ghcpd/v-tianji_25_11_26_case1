import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import AddTodoForm from '../AddTodoForm';

describe('AddTodoForm', () => {
  test('button is disabled when input is empty and enabled when typing', () => {
    const onAdd = jest.fn();
    render(<AddTodoForm onAdd={onAdd} />);
    const button = screen.getByRole('button', { name: /add/i });
    expect(button).toBeDisabled();

    const input = screen.getByPlaceholderText(/add a new todo/i);
    fireEvent.change(input, { target: { value: 'New task' } });
    expect(button).toBeEnabled();
    fireEvent.click(button);
    expect(onAdd).toHaveBeenCalledWith('New task');
  });

  test('enter key submits the input', () => {
    const onAdd = jest.fn();
    render(<AddTodoForm onAdd={onAdd} />);
    const input = screen.getByPlaceholderText(/add a new todo/i);
    fireEvent.change(input, { target: { value: 'Enter task' } });
    // simulate pressing Enter by submitting the form
    fireEvent.submit(input.closest('form'));
    expect(onAdd).toHaveBeenCalledWith('Enter task');
  });
});
