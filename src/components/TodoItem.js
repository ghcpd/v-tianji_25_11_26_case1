import React, { useState } from 'react';
import './TodoItem.css';

const TodoItem = ({ todo, onToggle, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    if (editText.trim()) {
      onUpdate(todo.id, editText.trim());
      setIsEditing(false);
    } else {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  const formattedDate = new Date(todo.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div 
      className={`todo-item ${todo.completed ? 'completed' : ''}`}
      role="listitem"
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="todo-checkbox"
        id={`todo-checkbox-${todo.id}`}
        aria-label={`Mark "${todo.text}" as ${todo.completed ? 'incomplete' : 'complete'}`}
      />
      
      {isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleSave}
          onKeyDown={handleKeyPress}
          className="todo-edit-input"
          autoFocus
          maxLength={200}
          aria-label="Edit todo text"
        />
      ) : (
        <label 
          htmlFor={`todo-checkbox-${todo.id}`}
          className="todo-text"
          onDoubleClick={handleEdit}
          title="Double-click to edit"
        >
          <span className="todo-text-content">{todo.text}</span>
          <span className="todo-date" aria-label={`Created on ${formattedDate}`}>
            {formattedDate}
          </span>
        </label>
      )}
      
      <div className="todo-actions">
        {!isEditing && (
          <>
            <button
              onClick={handleEdit}
              className="todo-action-btn edit-btn"
              aria-label={`Edit todo: ${todo.text}`}
              title="Edit todo"
            >
              <span aria-hidden="true">✏️</span>
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="todo-action-btn delete-btn"
              aria-label={`Delete todo: ${todo.text}`}
              title="Delete todo"
            >
              <span aria-hidden="true">🗑️</span>
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default TodoItem;



