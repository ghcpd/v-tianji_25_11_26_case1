import React from 'react';
import { render, screen } from '@testing-library/react';
import TodoList from '../../components/TodoList';

describe('TodoList Component', () => {
  const mockTodos = [
    {
      id: 1,
      text: 'Test todo 1',
      completed: false,
      createdAt: new Date().toISOString(),
      priority: 'medium'
    },
    {
      id: 2,
      text: 'Test todo 2',
      completed: true,
      createdAt: new Date().toISOString(),
      priority: 'medium'
    }
  ];

  test('renders empty state when no todos', () => {
    const onToggle = jest.fn();
    const onDelete = jest.fn();
    const onUpdate = jest.fn();

    render(
      <TodoList
        todos={[]}
        onToggle={onToggle}
        onDelete={onDelete}
        onUpdate={onUpdate}
      />
    );

    expect(screen.getByText('No todos found')).toBeInTheDocument();
    expect(screen.getByText('Add a new task above to get started!')).toBeInTheDocument();
  });

  test('renders all todos', () => {
    const onToggle = jest.fn();
    const onDelete = jest.fn();
    const onUpdate = jest.fn();

    render(
      <TodoList
        todos={mockTodos}
        onToggle={onToggle}
        onDelete={onDelete}
        onUpdate={onUpdate}
      />
    );

    expect(screen.getByText('Test todo 1')).toBeInTheDocument();
    expect(screen.getByText('Test todo 2')).toBeInTheDocument();
  });

  test('has proper ARIA attributes', () => {
    const onToggle = jest.fn();
    const onDelete = jest.fn();
    const onUpdate = jest.fn();

    const { container } = render(
      <TodoList
        todos={mockTodos}
        onToggle={onToggle}
        onDelete={onDelete}
        onUpdate={onUpdate}
      />
    );

    const list = container.querySelector('[role="list"]');
    expect(list).toHaveAttribute('aria-label', expect.stringContaining('2 items'));
  });

  test('passes props to TodoItem components', () => {
    const onToggle = jest.fn();
    const onDelete = jest.fn();
    const onUpdate = jest.fn();

    render(
      <TodoList
        todos={mockTodos}
        onToggle={onToggle}
        onDelete={onDelete}
        onUpdate={onUpdate}
      />
    );

    // Check that edit and delete buttons are present for both todos
    expect(screen.getByRole('button', { name: /edit.*test todo 1/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /delete.*test todo 1/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /edit.*test todo 2/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /delete.*test todo 2/i })).toBeInTheDocument();
  });

  test('displays empty state with proper styling', () => {
    const onToggle = jest.fn();
    const onDelete = jest.fn();
    const onUpdate = jest.fn();

    const { container } = render(
      <TodoList
        todos={[]}
        onToggle={onToggle}
        onDelete={onDelete}
        onUpdate={onUpdate}
      />
    );

    const emptyState = container.querySelector('.todo-list-empty');
    expect(emptyState).toBeInTheDocument();
    expect(emptyState).toHaveAttribute('role', 'status');
  });

  test('shows correct item count in aria-label', () => {
    const onToggle = jest.fn();
    const onDelete = jest.fn();
    const onUpdate = jest.fn();

    const { container } = render(
      <TodoList
        todos={mockTodos}
        onToggle={onToggle}
        onDelete={onDelete}
        onUpdate={onUpdate}
      />
    );

    const list = container.querySelector('[role="list"]');
    expect(list).toHaveAttribute('aria-label', 'Todo list with 2 items');
  });

  test('shows singular form for single item', () => {
    const onToggle = jest.fn();
    const onDelete = jest.fn();
    const onUpdate = jest.fn();

    const { container } = render(
      <TodoList
        todos={[mockTodos[0]]}
        onToggle={onToggle}
        onDelete={onDelete}
        onUpdate={onUpdate}
      />
    );

    const list = container.querySelector('[role="list"]');
    expect(list).toHaveAttribute('aria-label', 'Todo list with 1 item');
  });
});
