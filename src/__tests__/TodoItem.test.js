import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import TodoItem from '../components/TodoItem';

const baseTodo = {
  id: 1,
  text: 'Buy milk',
  completed: false,
  priority: 'medium'
};

describe('TodoItem', () => {
  test('renders todo text and priority badge', () => {
    render(
      <TodoItem
        todo={baseTodo}
        onToggle={jest.fn()}
        onDelete={jest.fn()}
        onUpdate={jest.fn()}
      />
    );

    expect(screen.getByText('Buy milk')).toBeInTheDocument();
    expect(screen.getByLabelText(/priority medium/i)).toBeInTheDocument();
  });

  test('toggles completion when checkbox is clicked', () => {
    const onToggle = jest.fn();
    render(
      <TodoItem
        todo={baseTodo}
        onToggle={onToggle}
        onDelete={jest.fn()}
        onUpdate={jest.fn()}
      />
    );

    fireEvent.click(screen.getByRole('checkbox'));
    expect(onToggle).toHaveBeenCalledWith(baseTodo.id);
  });

  test('allows editing text and priority and saves', () => {
    const onUpdate = jest.fn(() => ({ success: true }));
    render(
      <TodoItem
        todo={baseTodo}
        onToggle={jest.fn()}
        onDelete={jest.fn()}
        onUpdate={onUpdate}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /edit/i }));
    const input = screen.getByDisplayValue('Buy milk');
    const prioritySelect = screen.getByLabelText(/select priority/i);

    fireEvent.change(input, { target: { value: 'Buy almond milk' } });
    fireEvent.change(prioritySelect, { target: { value: 'high' } });

    fireEvent.click(screen.getByRole('button', { name: /save/i }));

    expect(onUpdate).toHaveBeenCalledWith(baseTodo.id, 'Buy almond milk', 'high');
  });

  test('shows error on duplicate update and stays in edit mode', () => {
    const onUpdate = jest.fn(() => ({ success: false, error: 'duplicate' }));
    render(
      <TodoItem
        todo={baseTodo}
        onToggle={jest.fn()}
        onDelete={jest.fn()}
        onUpdate={onUpdate}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /edit/i }));
    const input = screen.getByDisplayValue('Buy milk');
    fireEvent.change(input, { target: { value: 'Buy bread' } });

    fireEvent.click(screen.getByRole('button', { name: /save/i }));

    expect(onUpdate).toHaveBeenCalled();
    expect(screen.getByText(/another todo with this text exists/i)).toBeInTheDocument();
    // still editing
    expect(screen.getByDisplayValue('Buy bread')).toBeInTheDocument();
  });
});
