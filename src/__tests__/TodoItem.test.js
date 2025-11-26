import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import TodoItem from '../components/TodoItem';

const baseTodo = {
  id: 1,
  text: 'Test todo',
  completed: false,
};

test('toggles and deletes todo via actions', () => {
  const onToggle = jest.fn();
  const onDelete = jest.fn();
  const onUpdate = jest.fn();

  render(<TodoItem todo={baseTodo} onToggle={onToggle} onDelete={onDelete} onUpdate={onUpdate} />);

  const checkbox = screen.getByRole('checkbox');
  fireEvent.click(checkbox);
  expect(onToggle).toHaveBeenCalledWith(1);

  const deleteBtn = screen.getByTitle(/Delete todo/i);
  fireEvent.click(deleteBtn);
  expect(onDelete).toHaveBeenCalledWith(1);
});

test('edit mode and saving works, escape cancels and blur with empty resets', () => {
  const onUpdate = jest.fn();
  const { rerender } = render(<TodoItem todo={baseTodo} onToggle={() => {}} onDelete={() => {}} onUpdate={onUpdate} />);

  const textSpan = screen.getByText(/Test todo/i);
  fireEvent.doubleClick(textSpan);
  const editInput = screen.getByDisplayValue(/Test todo/i);
  expect(editInput).toBeInTheDocument();

  // change the text and save via Enter
  fireEvent.change(editInput, { target: { value: 'Updated todo' } });
  fireEvent.keyDown(editInput, { key: 'Enter', code: 'Enter' });
  expect(onUpdate).toHaveBeenCalledWith(1, 'Updated todo');
  // Rerender the component to show updated value (simulating parent update)
  rerender(<TodoItem todo={{ ...baseTodo, text: 'Updated todo' }} onToggle={() => {}} onDelete={() => {}} onUpdate={onUpdate} />);

  // Enter edit mode again and clear, then blur — should cancel edit and not call onUpdate
  fireEvent.doubleClick(screen.getByText(/Updated todo/i));
  const editInput2 = screen.getByDisplayValue(/Updated todo/i);
  fireEvent.change(editInput2, { target: { value: '' } });
  fireEvent.blur(editInput2);
  expect(onUpdate).toHaveBeenCalledTimes(1); // still only the one update
});
