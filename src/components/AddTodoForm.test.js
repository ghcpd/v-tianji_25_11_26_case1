import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import AddTodoForm from './AddTodoForm';

describe('AddTodoForm', () => {
  test('renders input and disabled Add button initially and submits', () => {
    const onAdd = jest.fn();
    render(<AddTodoForm onAdd={onAdd} />);

    const input = screen.getByLabelText(/new todo/i);
    const button = screen.getByRole('button', { name: /add/i });

    expect(input).toBeInTheDocument();
    expect(button).toBeDisabled();

    fireEvent.change(input, { target: { value: '  walk dog  ' } });
    expect(button).toBeEnabled();

    fireEvent.click(button);

    expect(onAdd).toHaveBeenCalledTimes(1);
    expect(onAdd).toHaveBeenCalledWith('walk dog');
    expect(input).toHaveValue('');
  });
});
