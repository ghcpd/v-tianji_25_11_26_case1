import React from 'react';
import { render, screen } from '@testing-library/react';
import TodoList from '../components/TodoList';

test('shows empty message when there are no todos', () => {
  render(<TodoList todos={[]} onToggle={() => {}} onDelete={() => {}} onUpdate={() => {}} />);
  expect(screen.getByText(/No todos found/i)).toBeInTheDocument();
});
