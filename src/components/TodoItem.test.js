import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TodoItem from './TodoItem';

describe('TodoItem Component', () => {
  const mockTodo = {
    id: 1,
    text: 'Test todo',
    completed: false,
    createdAt: new Date('2023-11-26').toISOString()
  };

  const mockOnToggle = jest.fn();
  const mockOnDelete = jest.fn();
  const mockOnUpdate = jest.fn();

  beforeEach(() => {
    mockOnToggle.mockClear();
    mockOnDelete.mockClear();
    mockOnUpdate.mockClear();
  });

  test('renders todo text and date', () => {
    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    expect(screen.getByText('Test todo')).toBeInTheDocument();
    expect(screen.getByText(/Nov 26, 2023/i)).toBeInTheDocument();
  });

  test('renders checkbox with correct state', () => {
    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).not.toBeChecked();
  });

  test('calls onToggle when checkbox is clicked', async () => {
    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    const checkbox = screen.getByRole('checkbox');
    await userEvent.click(checkbox);
    
    expect(mockOnToggle).toHaveBeenCalledWith(1);
    expect(mockOnToggle).toHaveBeenCalledTimes(1);
  });

  test('calls onDelete when delete button is clicked', async () => {
    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    const deleteButton = screen.getByRole('button', { name: /delete todo/i });
    await userEvent.click(deleteButton);
    
    expect(mockOnDelete).toHaveBeenCalledWith(1);
    expect(mockOnDelete).toHaveBeenCalledTimes(1);
  });

  test('enters edit mode when edit button is clicked', async () => {
    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    const editButton = screen.getByRole('button', { name: /edit todo/i });
    await userEvent.click(editButton);
    
    expect(screen.getByRole('textbox', { name: /edit todo text/i })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /edit todo/i })).not.toBeInTheDocument();
  });

  test('enters edit mode on double click', () => {
    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    const todoText = screen.getByText('Test todo');
    fireEvent.doubleClick(todoText);
    
    expect(screen.getByRole('textbox', { name: /edit todo text/i })).toBeInTheDocument();
  });

  test('calls onUpdate when edit is saved', async () => {
    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    const editButton = screen.getByRole('button', { name: /edit todo/i });
    await userEvent.click(editButton);
    
    const input = screen.getByRole('textbox', { name: /edit todo text/i });
    await userEvent.clear(input);
    await userEvent.type(input, 'Updated todo');
    fireEvent.blur(input);
    
    expect(mockOnUpdate).toHaveBeenCalledWith(1, 'Updated todo');
  });

  test('saves edit on Enter key', async () => {
    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    const editButton = screen.getByRole('button', { name: /edit todo/i });
    await userEvent.click(editButton);
    
    const input = screen.getByRole('textbox', { name: /edit todo text/i });
    await userEvent.clear(input);
    await userEvent.type(input, 'Updated todo{Enter}');
    
    expect(mockOnUpdate).toHaveBeenCalledWith(1, 'Updated todo');
  });

  test('cancels edit on Escape key', async () => {
    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    const editButton = screen.getByRole('button', { name: /edit todo/i });
    await userEvent.click(editButton);
    
    const input = screen.getByRole('textbox', { name: /edit todo text/i });
    await userEvent.clear(input);
    await userEvent.type(input, 'Updated');
    fireEvent.keyDown(input, { key: 'Escape' });
    
    expect(mockOnUpdate).not.toHaveBeenCalled();
    expect(screen.getByText('Test todo')).toBeInTheDocument();
  });

  test('applies completed class when todo is completed', () => {
    const completedTodo = { ...mockTodo, completed: true };
    
    const { container } = render(
      <TodoItem
        todo={completedTodo}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    const todoItem = container.querySelector('.todo-item');
    expect(todoItem).toHaveClass('completed');
  });

  test('has proper accessibility attributes', () => {
    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toHaveAttribute('aria-label');
    expect(checkbox).toHaveAttribute('id', 'todo-checkbox-1');
    
    const editButton = screen.getByRole('button', { name: /edit todo/i });
    expect(editButton).toHaveAttribute('title', 'Edit todo');
    
    const deleteButton = screen.getByRole('button', { name: /delete todo/i });
    expect(deleteButton).toHaveAttribute('title', 'Delete todo');
  });

  test('does not update with empty text', async () => {
    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    const editButton = screen.getByRole('button', { name: /edit todo/i });
    await userEvent.click(editButton);
    
    const input = screen.getByRole('textbox', { name: /edit todo text/i });
    await userEvent.clear(input);
    fireEvent.blur(input);
    
    expect(mockOnUpdate).not.toHaveBeenCalled();
    expect(screen.getByText('Test todo')).toBeInTheDocument();
  });
});
