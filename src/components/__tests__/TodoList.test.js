import React from 'react';
import { render, screen } from '@testing-library/react';
import TodoList from '../TodoList';

describe('TodoList', () => {
  test('shows empty state when no todos', () => {
    render(<TodoList todos={[]} onToggle={() => {}} onDelete={() => {}} onUpdate={() => {}} />);
    expect(screen.getByText(/No todos found/i)).toBeInTheDocument();
  });

  test('renders todo items when provided', () => {
    const todos = [{ id: 1, text: 'A', completed: false }, { id: 2, text: 'B', completed: true }];
    render(<TodoList todos={todos} onToggle={() => {}} onDelete={() => {}} onUpdate={() => {}} />);
    expect(screen.getByText('A')).toBeInTheDocument();
    expect(screen.getByText('B')).toBeInTheDocument();
  });
});
