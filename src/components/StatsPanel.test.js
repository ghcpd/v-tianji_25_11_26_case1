import React from 'react';
import { render, screen } from '@testing-library/react';
import StatsPanel from './StatsPanel';

describe('StatsPanel Component', () => {
  test('renders all statistics', () => {
    const stats = {
      total: 5,
      active: 3,
      completed: 2
    };
    
    render(<StatsPanel stats={stats} />);
    
    expect(screen.getByText('Total')).toBeInTheDocument();
    expect(screen.getByText('5')).toBeInTheDocument();
    
    expect(screen.getByText('Active')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
    
    expect(screen.getByText('Completed')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
  });

  test('displays zero values correctly', () => {
    const stats = {
      total: 0,
      active: 0,
      completed: 0
    };
    
    render(<StatsPanel stats={stats} />);
    
    const values = screen.getAllByText('0');
    expect(values).toHaveLength(3);
  });

  test('has proper accessibility structure', () => {
    const stats = {
      total: 5,
      active: 3,
      completed: 2
    };
    
    render(<StatsPanel stats={stats} />);
    
    const section = screen.getByRole('region', { name: /todo statistics/i });
    expect(section).toBeInTheDocument();
    
    const statuses = screen.getAllByRole('status');
    expect(statuses).toHaveLength(3);
  });

  test('labels are correctly associated with values', () => {
    const stats = {
      total: 5,
      active: 3,
      completed: 2
    };
    
    render(<StatsPanel stats={stats} />);
    
    expect(screen.getByLabelText(/total/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/active/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/completed/i)).toBeInTheDocument();
  });
});
