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

  return (
    <div 
      className={`todo-item ${todo.completed ? 'completed' : ''}`}
      role="article"
      aria-label={`Todo: ${todo.text}${todo.completed ? ' (completed)' : ''}`}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="todo-checkbox"
        aria-label={`Toggle completion for: ${todo.text}`}
      />
      
      {isEditing ? (
        <div className="editing-mode">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyPress}
            className="todo-edit-input"
            aria-label="Edit todo text"
            autoFocus
          />
          <div className="edit-actions">
            <button
              onClick={handleSave}
              className="edit-action-btn save-btn"
              aria-label="Save changes"
            >
              ✓
            </button>
            <button
              onClick={handleCancel}
              className="edit-action-btn cancel-btn"
              aria-label="Cancel editing"
            >
              ✕
            </button>
          </div>
        </div>
      ) : (
        <>
          <span
            className="todo-text"
            onDoubleClick={handleEdit}
            role="button"
            tabIndex="0"
            onKeyPress={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                handleEdit();
              }
            }}
            aria-label={`Todo text: ${todo.text}. Double-click or press Enter to edit`}
          >
            {todo.text}
          </span>
          
          <div className="todo-actions">
            <button
              onClick={handleEdit}
              className="todo-action-btn edit-btn"
              title="Edit todo"
              aria-label={`Edit: ${todo.text}`}
            >
              ✏️
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="todo-action-btn delete-btn"
              title="Delete todo"
              aria-label={`Delete: ${todo.text}`}
            >
              🗑️
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default TodoItem;



