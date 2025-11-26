import React from 'react';
import { render, screen } from '@testing-library/react';
import StatsPanel from '../StatsPanel';

describe('StatsPanel', () => {
  test('renders counts and progress correctly', () => {
    const stats = { total: 5, active: 2, completed: 3 };
    render(<StatsPanel stats={stats} />);

    expect(screen.getByText('Total:')).toBeInTheDocument();
    expect(screen.getByText('Active:')).toBeInTheDocument();
    expect(screen.getByText('Completed:')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText('60% completed')).toBeInTheDocument();
    expect(screen.getByRole('progressbar')).toHaveAttribute('value', '60');
  });
});
