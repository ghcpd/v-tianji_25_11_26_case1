import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import AddTodoForm from '../components/AddTodoForm';

test('calls onAdd and clears input when submitting a new todo', () => {
  const onAdd = jest.fn();
  render(<AddTodoForm onAdd={onAdd} />);

  const input = screen.getByPlaceholderText(/add a new todo/i);
  const button = screen.getByRole('button', { name: /add/i });

  fireEvent.change(input, { target: { value: 'New todo' } });
  expect(input.value).toBe('New todo');

  fireEvent.click(button);
  expect(onAdd).toHaveBeenCalledWith('New todo');
  expect(input.value).toBe('');
});
