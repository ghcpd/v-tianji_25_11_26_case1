import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  localStorage.clear();
});

test('full app flow: add, toggle, filter, edit, clear completed', () => {
  render(<App />);

  // initial empty state
  expect(screen.getByText(/no todos yet/i)).toBeInTheDocument();

  const input = screen.getByLabelText(/new todo/i);
  const add = screen.getByRole('button', { name: /add/i });

  // add first
  fireEvent.change(input, { target: { value: 'Task A' } });
  fireEvent.click(add);

  // add second
  fireEvent.change(input, { target: { value: 'Task B' } });
  fireEvent.click(add);

  // two items should be present
  expect(screen.getByText('Task A')).toBeInTheDocument();
  expect(screen.getByText('Task B')).toBeInTheDocument();

  // stats show 2 total, 2 active
  expect(screen.getByText(/Total:/i).nextSibling).toHaveTextContent('2');

  // toggle Task A
  const checkboxA = screen.getAllByRole('checkbox')[0];
  fireEvent.click(checkboxA);

  // filter by active to see only Task B
  const activeFilter = screen.getByRole('button', { name: /active/i });
  fireEvent.click(activeFilter);
  expect(screen.queryByText('Task A')).not.toBeInTheDocument();
  expect(screen.getByText('Task B')).toBeInTheDocument();

  // show completed and confirm Task A is visible again
  const completedFilter = screen.getByRole('button', { name: /^Completed$/i });
  fireEvent.click(completedFilter);
  expect(screen.getByText('Task A')).toBeInTheDocument();

  // clear completed
  const clearBtn = screen.getByRole('button', { name: /clear completed/i });
  fireEvent.click(clearBtn);
  expect(screen.queryByText('Task A')).not.toBeInTheDocument();

  // switch back to All so Task B is visible and edit it
  const allFilter = screen.getByRole('button', { name: /all/i });
  fireEvent.click(allFilter);

  // edit Task B inline
  const editBtn = screen.getByRole('button', { name: /edit todo Task B/i });
  fireEvent.click(editBtn);
  const editInput = screen.getByLabelText(/edit todo/i);
  fireEvent.change(editInput, { target: { value: 'Task B updated' } });
  fireEvent.keyDown(editInput, { key: 'Enter' });

  expect(screen.getByText('Task B updated')).toBeInTheDocument();
});
