/**
 * End-to-End Test Suite
 * 
 * This file contains E2E tests that simulate real user interactions
 * with the Todo application. These tests verify the complete user flow
 * from adding todos to managing and filtering them.
 */

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('Todo Application - E2E Tests', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
  });

  describe('Complete User Flow', () => {
    test('user can complete full todo management workflow', async () => {
      render(<App />);

      // Step 1: User arrives at empty application
      expect(screen.getByText('Todo Application')).toBeInTheDocument();
      expect(screen.getByText(/no todos to display/i)).toBeInTheDocument();
      
      // Step 2: User adds first todo
      const input = screen.getByPlaceholderText(/add a new todo/i);
      await userEvent.type(input, 'Buy groceries');
      fireEvent.submit(input.closest('form'));
      
      await waitFor(() => {
        expect(screen.getByText('Buy groceries')).toBeInTheDocument();
        expect(screen.getByText(/todo added successfully/i)).toBeInTheDocument();
      });

      // Step 3: User adds second todo
      await userEvent.type(input, 'Walk the dog');
      fireEvent.submit(input.closest('form'));
      
      await waitFor(() => {
        expect(screen.getByText('Walk the dog')).toBeInTheDocument();
      });

      // Step 4: User adds third todo
      await userEvent.type(input, 'Read a book');
      fireEvent.submit(input.closest('form'));
      
      await waitFor(() => {
        expect(screen.getByText('Read a book')).toBeInTheDocument();
      });

      // Step 5: Verify statistics show correct counts
      const stats = screen.getByRole('region', { name: /todo statistics/i });
      const statValues = stats.querySelectorAll('.stat-value');
      expect(statValues[0]).toHaveTextContent('3'); // Total
      expect(statValues[1]).toHaveTextContent('3'); // Active
      expect(statValues[2]).toHaveTextContent('0'); // Completed

      // Step 6: User completes first todo
      const checkboxes = screen.getAllByRole('checkbox');
      await userEvent.click(checkboxes[0]);
      
      expect(checkboxes[0]).toBeChecked();
      let statsRegion = screen.getByRole('region', { name: /todo statistics/i });
      let statVals = statsRegion.querySelectorAll('.stat-value');
      expect(statVals[1]).toHaveTextContent('2'); // Active
      expect(statVals[2]).toHaveTextContent('1'); // Completed

      // Step 7: User completes second todo
      await userEvent.click(checkboxes[1]);
      
      expect(checkboxes[1]).toBeChecked();
      statsRegion = screen.getByRole('region', { name: /todo statistics/i });
      statVals = statsRegion.querySelectorAll('.stat-value');
      expect(statVals[1]).toHaveTextContent('1'); // Active
      expect(statVals[2]).toHaveTextContent('2'); // Completed

      // Step 8: User filters to show only active todos
      const activeFilter = screen.getByRole('button', { name: /show active todos/i });
      await userEvent.click(activeFilter);
      
      expect(screen.getByText('Read a book')).toBeInTheDocument();
      expect(screen.queryByText('Buy groceries')).not.toBeInTheDocument();
      expect(screen.queryByText('Walk the dog')).not.toBeInTheDocument();

      // Step 9: User filters to show only completed todos
      const completedFilter = screen.getByRole('button', { name: /show completed todos/i });
      await userEvent.click(completedFilter);
      
      expect(screen.getByText('Buy groceries')).toBeInTheDocument();
      expect(screen.getByText('Walk the dog')).toBeInTheDocument();
      expect(screen.queryByText('Read a book')).not.toBeInTheDocument();

      // Step 10: User returns to all todos view
      const allFilter = screen.getByRole('button', { name: /show all todos/i });
      await userEvent.click(allFilter);
      
      expect(screen.getByText('Buy groceries')).toBeInTheDocument();
      expect(screen.getByText('Walk the dog')).toBeInTheDocument();
      expect(screen.getByText('Read a book')).toBeInTheDocument();

      // Step 11: User edits a todo
      const editButtons = screen.getAllByRole('button', { name: /edit todo/i });
      await userEvent.click(editButtons[2]);
      
      const editInput = screen.getByRole('textbox', { name: /edit todo text/i });
      await userEvent.clear(editInput);
      await userEvent.type(editInput, 'Read 50 pages{Enter}');
      
      await waitFor(() => {
        expect(screen.getByText('Read 50 pages')).toBeInTheDocument();
        expect(screen.queryByText('Read a book')).not.toBeInTheDocument();
      });

      // Step 12: User clears completed todos
      const clearButton = screen.getByRole('button', { name: /clear.*completed/i });
      await userEvent.click(clearButton);
      
      await waitFor(() => {
        expect(screen.queryByText('Buy groceries')).not.toBeInTheDocument();
        expect(screen.queryByText('Walk the dog')).not.toBeInTheDocument();
        expect(screen.getByText('Read 50 pages')).toBeInTheDocument();
      });

      // Step 13: Verify final statistics
      const finalStats = screen.getByRole('region', { name: /todo statistics/i });
      const finalStatValues = finalStats.querySelectorAll('.stat-value');
      expect(finalStatValues[0]).toHaveTextContent('1'); // Total
      expect(finalStatValues[1]).toHaveTextContent('1'); // Active
      expect(finalStatValues[2]).toHaveTextContent('0'); // Completed
    });

    test('user can handle edge cases and validation', async () => {
      render(<App />);

      // Test 1: Try to submit empty todo
      const input = screen.getByPlaceholderText(/add a new todo/i);
      const button = screen.getByRole('button', { name: /add todo button/i });
      
      expect(button).toBeDisabled();
      
      // Test 2: Add todo with leading/trailing spaces
      await userEvent.type(input, '   Spaced todo   ');
      fireEvent.submit(input.closest('form'));
      
      await waitFor(() => {
        expect(screen.getByText('Spaced todo')).toBeInTheDocument();
      });

      // Test 3: Add very long todo and check character count
      const longText = 'A'.repeat(150);
      await userEvent.type(input, longText);
      
      expect(screen.getByText(/50 characters remaining/i)).toBeInTheDocument();
      
      // Test 4: Edit a todo and press Escape to cancel
      const editButton = screen.getByRole('button', { name: /edit todo/i });
      await userEvent.click(editButton);
      
      const editInput = screen.getByRole('textbox', { name: /edit todo text/i });
      await userEvent.clear(editInput);
      await userEvent.type(editInput, 'Changed text');
      fireEvent.keyDown(editInput, { key: 'Escape' });
      
      // Should revert to original text
      expect(screen.getByText('Spaced todo')).toBeInTheDocument();
      expect(screen.queryByText('Changed text')).not.toBeInTheDocument();

      // Test 5: Delete a todo
      const deleteButton = screen.getByRole('button', { name: /delete todo/i });
      await userEvent.click(deleteButton);
      
      await waitFor(() => {
        expect(screen.queryByText('Spaced todo')).not.toBeInTheDocument();
        expect(screen.getByText(/no todos to display/i)).toBeInTheDocument();
      });
    });

    test('user data persists across page reloads', async () => {
      // First render: Add todos
      const { unmount } = render(<App />);
      
      const input = screen.getByPlaceholderText(/add a new todo/i);
      
      await userEvent.type(input, 'Persistent todo 1');
      fireEvent.submit(input.closest('form'));
      
      await waitFor(() => {
        expect(screen.getByText('Persistent todo 1')).toBeInTheDocument();
      });
      
      await userEvent.type(input, 'Persistent todo 2');
      fireEvent.submit(input.closest('form'));
      
      await waitFor(() => {
        expect(screen.getByText('Persistent todo 2')).toBeInTheDocument();
      });

      // Complete one todo
      const checkbox = screen.getAllByRole('checkbox')[0];
      await userEvent.click(checkbox);

      // Unmount (simulate page close)
      unmount();

      // Second render: Verify data persisted
      render(<App />);
      
      expect(screen.getByText('Persistent todo 1')).toBeInTheDocument();
      expect(screen.getByText('Persistent todo 2')).toBeInTheDocument();
      
      const checkboxes = screen.getAllByRole('checkbox');
      expect(checkboxes[0]).toBeChecked();
      expect(checkboxes[1]).not.toBeChecked();
      
      const persistStats = screen.getByRole('region', { name: /todo statistics/i });
      const persistStatValues = persistStats.querySelectorAll('.stat-value');
      expect(persistStatValues[0]).toHaveTextContent('2'); // Total
      expect(persistStatValues[1]).toHaveTextContent('1'); // Active
      expect(persistStatValues[2]).toHaveTextContent('1'); // Completed
    });

    test('accessibility features work correctly', async () => {
      render(<App />);

      // Test keyboard navigation
      const input = screen.getByPlaceholderText(/add a new todo/i);
      
      // Add todo using keyboard
      await userEvent.type(input, 'Keyboard todo{Enter}');
      
      await waitFor(() => {
        expect(screen.getByText('Keyboard todo')).toBeInTheDocument();
      });

      // Verify ARIA labels
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveAttribute('aria-label');
      
      const editButton = screen.getByRole('button', { name: /edit todo/i });
      expect(editButton).toHaveAttribute('aria-label');
      
      const deleteButton = screen.getByRole('button', { name: /delete todo/i });
      expect(deleteButton).toHaveAttribute('aria-label');

      // Verify notification has proper ARIA
      await userEvent.type(input, 'Another todo{Enter}');
      
      await waitFor(() => {
        const notification = screen.getByText(/todo added successfully/i);
        expect(notification.closest('[role="status"]')).toBeInTheDocument();
      });

      // Verify filter buttons have aria-pressed
      const filterButtons = screen.getAllByRole('button', { pressed: true });
      expect(filterButtons.length).toBeGreaterThan(0);
    });

    test('responsive behavior with multiple operations', async () => {
      render(<App />);

      // Rapidly add multiple todos
      const input = screen.getByPlaceholderText(/add a new todo/i);
      
      const todos = ['Todo 1', 'Todo 2', 'Todo 3', 'Todo 4', 'Todo 5'];
      
      for (const todo of todos) {
        await userEvent.type(input, todo);
        fireEvent.submit(input.closest('form'));
        await waitFor(() => {
          expect(screen.getByText(todo)).toBeInTheDocument();
        });
      }

      // Verify all are visible
      let respStats = screen.getByRole('region', { name: /todo statistics/i });
      let respStatVals = respStats.querySelectorAll('.stat-value');
      expect(respStatVals[0]).toHaveTextContent('5'); // Total

      // Complete alternating todos
      const checkboxes = screen.getAllByRole('checkbox');
      await userEvent.click(checkboxes[0]);
      await userEvent.click(checkboxes[2]);
      await userEvent.click(checkboxes[4]);

      respStats = screen.getByRole('region', { name: /todo statistics/i });
      respStatVals = respStats.querySelectorAll('.stat-value');
      expect(respStatVals[2]).toHaveTextContent('3'); // Completed
      expect(respStatVals[1]).toHaveTextContent('2'); // Active

      // Filter to completed
      const completedFilter = screen.getByRole('button', { name: /show completed todos/i });
      await userEvent.click(completedFilter);

      expect(screen.getByText('Todo 1')).toBeInTheDocument();
      expect(screen.getByText('Todo 3')).toBeInTheDocument();
      expect(screen.getByText('Todo 5')).toBeInTheDocument();
      expect(screen.queryByText('Todo 2')).not.toBeInTheDocument();
      expect(screen.queryByText('Todo 4')).not.toBeInTheDocument();

      // Clear all completed
      const clearButton = screen.getByRole('button', { name: /clear.*completed/i });
      await userEvent.click(clearButton);

      await waitFor(() => {
        expect(screen.getByText(/3 completed todos cleared/i)).toBeInTheDocument();
      });

      // Switch to all view and verify only active remain
      const allFilter = screen.getByRole('button', { name: /show all todos/i });
      await userEvent.click(allFilter);

      expect(screen.getByText('Todo 2')).toBeInTheDocument();
      expect(screen.getByText('Todo 4')).toBeInTheDocument();
      const finalRespStats = screen.getByRole('region', { name: /todo statistics/i });
      const finalRespStatVals = finalRespStats.querySelectorAll('.stat-value');
      expect(finalRespStatVals[0]).toHaveTextContent('2'); // Total
    });
  });
});
