import React from 'react';
import { render, screen } from '@testing-library/react';
import StatsPanel from '../../components/StatsPanel';

describe('StatsPanel Component', () => {
  const mockStats = {
    total: 10,
    active: 7,
    completed: 3
  };

  test('renders all stats', () => {
    render(<StatsPanel stats={mockStats} />);

    expect(screen.getByText('10')).toBeInTheDocument();
    expect(screen.getByText('7')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  test('displays stat labels', () => {
    render(<StatsPanel stats={mockStats} />);

    expect(screen.getByText('Total:')).toBeInTheDocument();
    expect(screen.getByText('Active:')).toBeInTheDocument();
    expect(screen.getByText('Completed:')).toBeInTheDocument();
  });

  test('has proper ARIA region attribute', () => {
    const { container } = render(<StatsPanel stats={mockStats} />);

    const region = container.querySelector('[role="region"]');
    expect(region).toHaveAttribute('aria-label', 'Todo statistics');
  });

  test('has ARIA labels for stat values', () => {
    render(<StatsPanel stats={mockStats} />);

    expect(screen.getByLabelText('10 total todos')).toBeInTheDocument();
    expect(screen.getByLabelText('7 active todos')).toBeInTheDocument();
    expect(screen.getByLabelText('3 completed todos')).toBeInTheDocument();
  });

  test('renders with zero stats', () => {
    const zeroStats = {
      total: 0,
      active: 0,
      completed: 0
    };

    render(<StatsPanel stats={zeroStats} />);

    const zeros = screen.getAllByText('0');
    expect(zeros).toHaveLength(3);
  });

  test('renders with large numbers', () => {
    const largeStats = {
      total: 1000,
      active: 750,
      completed: 250
    };

    render(<StatsPanel stats={largeStats} />);

    expect(screen.getByText('1000')).toBeInTheDocument();
    expect(screen.getByText('750')).toBeInTheDocument();
    expect(screen.getByText('250')).toBeInTheDocument();
  });

  test('updates when stats prop changes', () => {
    const { rerender } = render(<StatsPanel stats={mockStats} />);

    expect(screen.getByText('10')).toBeInTheDocument();

    const newStats = {
      total: 20,
      active: 15,
      completed: 5
    };

    rerender(<StatsPanel stats={newStats} />);

    expect(screen.getByText('20')).toBeInTheDocument();
    expect(screen.getByText('15')).toBeInTheDocument();
    expect(screen.getByText('5')).toBeInTheDocument();
  });
});
