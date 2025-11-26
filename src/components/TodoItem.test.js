import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import TodoItem from './TodoItem';

const TODO = { id: 1, text: 'Buy milk', completed: false };

describe('TodoItem', () => {
  test('renders todo and responds to toggle and delete', () => {
    const onToggle = jest.fn();
    const onDelete = jest.fn();
    const onUpdate = jest.fn();

    render(<TodoItem todo={TODO} onToggle={onToggle} onDelete={onDelete} onUpdate={onUpdate} />);

    const checkbox = screen.getByRole('checkbox');
    expect(screen.getByText('Buy milk')).toBeInTheDocument();

    fireEvent.click(checkbox);
    expect(onToggle).toHaveBeenCalledWith(TODO.id);

    const deleteBtn = screen.getByRole('button', { name: /delete todo/i });
    // title was 'Delete todo' so role based selection
    fireEvent.click(deleteBtn);
    expect(onDelete).toHaveBeenCalledWith(TODO.id);
  });

  test('supports editing - save and cancel behavior', async () => {
    const onToggle = jest.fn();
    const onDelete = jest.fn();
    const onUpdate = jest.fn();

    render(<TodoItem todo={TODO} onToggle={onToggle} onDelete={onDelete} onUpdate={onUpdate} />);

    const editBtn = screen.getByRole('button', { name: /edit todo buy milk/i });
      fireEvent.click(editBtn);

      const input = await screen.findByLabelText(/edit todo/i);
    expect(input).toBeInTheDocument();

    // cancel with Escape
    fireEvent.change(input, { target: { value: 'Buy almond milk' } });
    fireEvent.keyDown(input, { key: 'Escape' });
    expect(onUpdate).not.toHaveBeenCalled();

    // enter edit mode again and save — find a fresh edit button and click
    const editBtn2 = await screen.findByRole('button', { name: /edit todo buy milk/i });
    fireEvent.click(editBtn2);
      const input2 = await screen.findByLabelText(/edit todo/i);
    fireEvent.change(input2, { target: { value: 'Buy almond milk' } });

      const saveBtn = await screen.findByRole('button', { name: /save edited todo/i });
      fireEvent.click(saveBtn);

    expect(onUpdate).toHaveBeenCalledWith(TODO.id, 'Buy almond milk');
  });
});
