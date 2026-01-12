import React, { useState } from 'react';
import './AddTodoForm.css';

const AddTodoForm = ({ onAdd }) => {
  const [input, setInput] = useState('');
  const maxLength = 100;
  const isInputValid = input.trim().length > 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isInputValid) {
      onAdd(input);
      setInput('');
    }
  };

  const handleChange = (e) => {
    const value = e.target.value;
    if (value.length <= maxLength) {
      setInput(value);
    }
  };

  return (
    <form className="add-todo-form" onSubmit={handleSubmit} role="form" aria-label="Add new todo">
      <div className="input-wrapper">
        <input
          type="text"
          value={input}
          onChange={handleChange}
          placeholder="Add a new todo..."
          className="add-todo-input"
          maxLength={maxLength}
          aria-label="Todo input field"
          aria-describedby="char-count"
          autoFocus
        />
        <span className="char-count" id="char-count" aria-live="polite">
          {input.length}/{maxLength}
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
  );
};

export default AddTodoForm;



