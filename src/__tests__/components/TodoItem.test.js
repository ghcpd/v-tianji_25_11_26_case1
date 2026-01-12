import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TodoItem from '../../components/TodoItem';

describe('TodoItem Component', () => {
  const mockTodo = {
    id: 1,
    text: 'Test todo',
    completed: false,
    createdAt: new Date().toISOString(),
    priority: 'medium'
  };

  test('renders todo item with text', () => {
    const onToggle = jest.fn();
    const onDelete = jest.fn();
    const onUpdate = jest.fn();

    render(
      <TodoItem
        todo={mockTodo}
        onToggle={onToggle}
        onDelete={onDelete}
        onUpdate={onUpdate}
      />
    );

    expect(screen.getByText('Test todo')).toBeInTheDocument();
  });

  test('renders checkbox', () => {
    const onToggle = jest.fn();
    const onDelete = jest.fn();
    const onUpdate = jest.fn();

    render(
      <TodoItem
        todo={mockTodo}
        onToggle={onToggle}
        onDelete={onDelete}
        onUpdate={onUpdate}
      />
    );

    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeInTheDocument();
    expect(checkbox).not.toBeChecked();
  });

  test('calls onToggle when checkbox is clicked', () => {
    const onToggle = jest.fn();
    const onDelete = jest.fn();
    const onUpdate = jest.fn();

    render(
      <TodoItem
        todo={mockTodo}
        onToggle={onToggle}
        onDelete={onDelete}
        onUpdate={onUpdate}
      />
    );

    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);

    expect(onToggle).toHaveBeenCalledWith(1);
  });

  test('displays strikethrough when completed', () => {
    const completedTodo = { ...mockTodo, completed: true };
    const onToggle = jest.fn();
    const onDelete = jest.fn();
    const onUpdate = jest.fn();

    const { container } = render(
      <TodoItem
        todo={completedTodo}
        onToggle={onToggle}
        onDelete={onDelete}
        onUpdate={onUpdate}
      />
    );

    const todoItem = container.querySelector('.todo-item.completed');
    expect(todoItem).toBeInTheDocument();
  });

  test('renders edit and delete buttons', () => {
    const onToggle = jest.fn();
    const onDelete = jest.fn();
    const onUpdate = jest.fn();

    render(
      <TodoItem
        todo={mockTodo}
        onToggle={onToggle}
        onDelete={onDelete}
        onUpdate={onUpdate}
      />
    );

    expect(screen.getByRole('button', { name: /edit.*test todo/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /delete.*test todo/i })).toBeInTheDocument();
  });

  test('enters edit mode on double click', async () => {
    const onToggle = jest.fn();
    const onDelete = jest.fn();
    const onUpdate = jest.fn();

    render(
      <TodoItem
        todo={mockTodo}
        onToggle={onToggle}
        onDelete={onDelete}
        onUpdate={onUpdate}
      />
    );

    const todoText = screen.getByText('Test todo');
    fireEvent.doubleClick(todoText);

    const editInput = screen.getByDisplayValue('Test todo');
    expect(editInput).toBeInTheDocument();
  });

  test('saves changes when save button is clicked', async () => {
    const onToggle = jest.fn();
    const onDelete = jest.fn();
    const onUpdate = jest.fn();

    render(
      <TodoItem
        todo={mockTodo}
        onToggle={onToggle}
        onDelete={onDelete}
        onUpdate={onUpdate}
      />
    );

    const todoText = screen.getByText('Test todo');
    fireEvent.doubleClick(todoText);

    const editInput = screen.getByDisplayValue('Test todo');
    await userEvent.clear(editInput);
    await userEvent.type(editInput, 'Updated todo');

    const saveButton = screen.getByRole('button', { name: /save changes/i });
    fireEvent.click(saveButton);

    expect(onUpdate).toHaveBeenCalledWith(1, 'Updated todo');
  });

  test('cancels edit when cancel button is clicked', async () => {
    const onToggle = jest.fn();
    const onDelete = jest.fn();
    const onUpdate = jest.fn();

    render(
      <TodoItem
        todo={mockTodo}
        onToggle={onToggle}
        onDelete={onDelete}
        onUpdate={onUpdate}
      />
    );

    const todoText = screen.getByText('Test todo');
    fireEvent.doubleClick(todoText);

    const editInput = screen.getByDisplayValue('Test todo');
    await userEvent.clear(editInput);
    await userEvent.type(editInput, 'Updated todo');

    const cancelButton = screen.getByRole('button', { name: /cancel editing/i });
    fireEvent.click(cancelButton);

    expect(screen.getByText('Test todo')).toBeInTheDocument();
    expect(onUpdate).not.toHaveBeenCalled();
  });

  test('saves on Enter key during edit', async () => {
    const onToggle = jest.fn();
    const onDelete = jest.fn();
    const onUpdate = jest.fn();

    render(
      <TodoItem
        todo={mockTodo}
        onToggle={onToggle}
        onDelete={onDelete}
        onUpdate={onUpdate}
      />
    );

    const todoText = screen.getByText('Test todo');
    fireEvent.doubleClick(todoText);

    const editInput = screen.getByDisplayValue('Test todo');
    await userEvent.clear(editInput);
    await userEvent.type(editInput, 'Updated todo{Enter}');

    expect(onUpdate).toHaveBeenCalledWith(1, 'Updated todo');
  });

  test('cancels edit on Escape key', async () => {
    const onToggle = jest.fn();
    const onDelete = jest.fn();
    const onUpdate = jest.fn();

    render(
      <TodoItem
        todo={mockTodo}
        onToggle={onToggle}
        onDelete={onDelete}
        onUpdate={onUpdate}
      />
    );

    const todoText = screen.getByText('Test todo');
    fireEvent.doubleClick(todoText);

    const editInput = screen.getByDisplayValue('Test todo');
    fireEvent.keyDown(editInput, { key: 'Escape' });

    expect(screen.getByText('Test todo')).toBeInTheDocument();
  });

  test('calls onDelete when delete button is clicked', () => {
    const onToggle = jest.fn();
    const onDelete = jest.fn();
    const onUpdate = jest.fn();

    render(
      <TodoItem
        todo={mockTodo}
        onToggle={onToggle}
        onDelete={onDelete}
        onUpdate={onUpdate}
      />
    );

    const deleteButton = screen.getByRole('button', { name: /delete.*test todo/i });
    fireEvent.click(deleteButton);

    expect(onDelete).toHaveBeenCalledWith(1);
  });

  test('has proper ARIA attributes', () => {
    const onToggle = jest.fn();
    const onDelete = jest.fn();
    const onUpdate = jest.fn();

    const { container } = render(
      <TodoItem
        todo={mockTodo}
        onToggle={onToggle}
        onDelete={onDelete}
        onUpdate={onUpdate}
      />
    );

    const article = container.querySelector('[role="article"]');
    expect(article).toHaveAttribute('aria-label', expect.stringContaining('Test todo'));
  });

  test('can enter edit mode by pressing Enter on todo text', async () => {
    const onToggle = jest.fn();
    const onDelete = jest.fn();
    const onUpdate = jest.fn();

    render(
      <TodoItem
        todo={mockTodo}
        onToggle={onToggle}
        onDelete={onDelete}
        onUpdate={onUpdate}
      />
    );

    const todoText = screen.getByText('Test todo');
    fireEvent.keyPress(todoText, { key: 'Enter', code: 'Enter', charCode: 13 });

    const editInput = screen.queryByDisplayValue('Test todo');
    expect(editInput).toBeInTheDocument();
  });
});
