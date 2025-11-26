import React, { useState } from 'react';
import './AddTodoForm.css';

const MAX_TODO_LENGTH = 120;

const AddTodoForm = ({ onAdd, lastActionMessage }) => {
  const [input, setInput] = useState('');
  const [priority, setPriority] = useState('medium');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = onAdd(input, priority);
    if (result?.success) {
      setInput('');
      setPriority('medium');
      setError('');
    } else if (result?.error === 'duplicate') {
      setError('This todo already exists.');
    } else if (result?.error === 'empty') {
      setError('Please enter a todo.');
    } else {
      setError('Unable to add todo.');
    }
  };

  const remaining = MAX_TODO_LENGTH - input.length;
  const isDisabled = !input.trim();

  return (
    <form className="add-todo-form" onSubmit={handleSubmit}>
      <label htmlFor="todo-input" className="sr-only">
        Add a new todo
      </label>
      <div className="add-todo-input-wrapper">
        <input
          id="todo-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new todo..."
          className="add-todo-input"
          maxLength={MAX_TODO_LENGTH}
          aria-invalid={!!error}
          aria-describedby="todo-help todo-error"
          autoComplete="off"
        />
        <div className="add-todo-meta">
          <span id="todo-help" className="char-count" aria-live="polite">
            {remaining} characters remaining
          </span>
          {error && (
            <span id="todo-error" className="form-error" role="alert">
              {error}
            </span>
          )}
        </div>
      </div>

      <label htmlFor="todo-priority" className="sr-only">
        Select priority
      </label>
      <select
        id="todo-priority"
        className="add-todo-priority"
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>

      <button type="submit" className="add-todo-button" disabled={isDisabled}>
        Add
      </button>

      <div className="sr-only" role="status" aria-live="polite">
        {lastActionMessage}
      </div>
    </form>
  );
};

export default AddTodoForm;



