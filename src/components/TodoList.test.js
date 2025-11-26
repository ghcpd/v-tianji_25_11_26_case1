import React from 'react';
import { render, screen } from '@testing-library/react';
import TodoList from './TodoList';

describe('TodoList Component', () => {
  const mockTodos = [
    {
      id: 1,
      text: 'First todo',
      completed: false,
      createdAt: new Date('2023-11-26').toISOString()
    },
    {
      id: 2,
      text: 'Second todo',
      completed: true,
      createdAt: new Date('2023-11-25').toISOString()
    }
  ];

  const mockOnToggle = jest.fn();
  const mockOnDelete = jest.fn();
  const mockOnUpdate = jest.fn();

  test('renders empty state when no todos', () => {
    render(
      <TodoList
        todos={[]}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    expect(screen.getByText(/no todos to display/i)).toBeInTheDocument();
    expect(screen.getByText(/add a new todo above/i)).toBeInTheDocument();
  });

  test('renders all todos when provided', () => {
    render(
      <TodoList
        todos={mockTodos}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    expect(screen.getByText('First todo')).toBeInTheDocument();
    expect(screen.getByText('Second todo')).toBeInTheDocument();
  });

  test('passes correct props to TodoItem', () => {
    render(
      <TodoList
        todos={mockTodos}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    const checkboxes = screen.getAllByRole('checkbox');
    expect(checkboxes).toHaveLength(2);
    expect(checkboxes[0]).not.toBeChecked();
    expect(checkboxes[1]).toBeChecked();
  });

  test('has proper accessibility attributes', () => {
    render(
      <TodoList
        todos={mockTodos}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    const list = screen.getByRole('list', { name: /todo items/i });
    expect(list).toBeInTheDocument();
    
    const listItems = screen.getAllByRole('listitem');
    expect(listItems).toHaveLength(2);
  });

  test('empty state has proper accessibility', () => {
    render(
      <TodoList
        todos={[]}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    const emptyState = screen.getByRole('status');
    expect(emptyState).toBeInTheDocument();
  });
});
