import React from 'react';
import { render, screen } from '@testing-library/react';
import StatsPanel from '../components/StatsPanel';

test('renders stats values', () => {
  const stats = { total: 5, active: 3, completed: 2 };
  render(<StatsPanel stats={stats} />);
  expect(screen.getByText(/5/)).toBeInTheDocument();
  expect(screen.getByText(/3/)).toBeInTheDocument();
  expect(screen.getByText(/2/)).toBeInTheDocument();
});
