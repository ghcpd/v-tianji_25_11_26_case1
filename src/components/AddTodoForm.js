import React, { useState } from 'react';
import './AddTodoForm.css';

const AddTodoForm = ({ onAdd }) => {
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const MAX_LENGTH = 200;

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedInput = input.trim();
    
    if (!trimmedInput) {
      setError('Please enter a todo item');
      return;
    }
    
    if (trimmedInput.length > MAX_LENGTH) {
      setError(`Todo must be ${MAX_LENGTH} characters or less`);
      return;
    }
    
    onAdd(trimmedInput);
    setInput('');
    setError('');
  };

  const handleInputChange = (e) => {
    setInput(e.target.value);
    if (error) setError('');
  };

  const remainingChars = MAX_LENGTH - input.length;
  const isInputValid = input.trim().length > 0 && input.length <= MAX_LENGTH;

  return (
    <div className="add-todo-form-container">
      <form className="add-todo-form" onSubmit={handleSubmit} aria-label="Add new todo form">
        <div className="input-wrapper">
          <input
            type="text"
            value={input}
            onChange={handleInputChange}
            placeholder="Add a new todo..."
            className={`add-todo-input ${error ? 'error' : ''}`}
            maxLength={MAX_LENGTH}
            aria-label="New todo text"
            aria-describedby={error ? 'todo-error' : 'todo-char-count'}
            aria-invalid={!!error}
          />
          <span 
            id="todo-char-count" 
            className={`char-count ${remainingChars < 20 ? 'warning' : ''}`}
            aria-live="polite"
          >
            {remainingChars} characters remaining
          </span>
        </div>
        <button 
          type="submit" 
          className="add-todo-button"
          disabled={!isInputValid}
          aria-label="Add todo button"
        >
          Add
        </button>
      </form>
      {error && (
        <div id="todo-error" className="error-message" role="alert" aria-live="assertive">
          {error}
        </div>
      )}
    </div>
  );
};

export default AddTodoForm;



