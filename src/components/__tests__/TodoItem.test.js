import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import TodoItem from '../TodoItem';

describe('TodoItem', () => {
  const todo = { id: 1, text: 'Test todo', completed: false };
  test('renders todo text and checkbox', () => {
    const onToggle = jest.fn();
    const onDelete = jest.fn();
    const onUpdate = jest.fn();
    render(<TodoItem todo={todo} onToggle={onToggle} onDelete={onDelete} onUpdate={onUpdate} />);

    expect(screen.getByText(/Test todo/i)).toBeInTheDocument();
    expect(screen.getByRole('checkbox')).toBeInTheDocument();
  });

  test('toggle checkbox triggers onToggle', () => {
    const onToggle = jest.fn();
    render(<TodoItem todo={todo} onToggle={onToggle} onDelete={() => {}} onUpdate={() => {}} />);

    fireEvent.click(screen.getByRole('checkbox'));
    expect(onToggle).toHaveBeenCalledWith(1);
  });

  test('delete confirms before calling onDelete', () => {
    const onDelete = jest.fn();
    window.confirm = jest.fn(() => true);
    render(<TodoItem todo={todo} onToggle={() => {}} onDelete={onDelete} onUpdate={() => {}} />);
    fireEvent.click(screen.getByLabelText('Delete todo'));
    expect(window.confirm).toHaveBeenCalled();
    expect(onDelete).toHaveBeenCalledWith(1);
  });

  test('delete is not called when confirmation is cancelled', () => {
    const onDelete = jest.fn();
    window.confirm = jest.fn(() => false);
    render(<TodoItem todo={todo} onToggle={() => {}} onDelete={onDelete} onUpdate={() => {}} />);
    fireEvent.click(screen.getByLabelText('Delete todo'));
    expect(window.confirm).toHaveBeenCalled();
    expect(onDelete).not.toHaveBeenCalled();
  });

  test('edit mode: save and cancel', () => {
    const onUpdate = jest.fn();
    render(<TodoItem todo={todo} onToggle={() => {}} onDelete={() => {}} onUpdate={onUpdate} />);

    // Enter edit mode
    fireEvent.doubleClick(screen.getByText(/Test todo/i));
    const input = screen.getByLabelText('Edit todo');
    expect(input).toBeInTheDocument();

    // Change text and Save
    fireEvent.change(input, { target: { value: 'Updated todo' } });
    fireEvent.click(screen.getByLabelText('Save edit'));
    expect(onUpdate).toHaveBeenCalledWith(1, 'Updated todo');

    // Enter edit mode again and Cancel
    fireEvent.doubleClick(screen.getByText(/Test todo/i));
    const input2 = screen.getByLabelText('Edit todo');
    fireEvent.change(input2, { target: { value: 'Another' } });
    fireEvent.click(screen.getByLabelText('Cancel edit'));
    expect(onUpdate).toHaveBeenCalledTimes(1);
  });
});
