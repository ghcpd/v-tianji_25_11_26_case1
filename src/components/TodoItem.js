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
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="todo-checkbox"
      />
      
      {isEditing ? (
        <div className="todo-editing">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyPress}
            className="todo-edit-input"
            autoFocus
            aria-label="Edit todo"
          />
          <div className="edit-controls">
            <button
              onClick={handleSave}
              className="todo-action-btn save-btn"
              title="Save"
              aria-label="Save edited todo"
            >
              ✅
            </button>
            <button
              onClick={handleCancel}
              className="todo-action-btn cancel-btn"
              title="Cancel"
              aria-label="Cancel editing todo"
            >
              ✖️
            </button>
          </div>
        </div>
      ) : (
        <span
          className="todo-text"
          onDoubleClick={handleEdit}
        >
          {todo.text}
        </span>
      )}
      
      <div className="todo-actions">
        {!isEditing && (
          <>
            <button
              onClick={handleEdit}
              className="todo-action-btn edit-btn"
              title="Edit todo"
              aria-label={`Edit todo ${todo.text}`}
            >
              ✏️
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="todo-action-btn delete-btn"
              title="Delete todo"
              aria-label={`Delete todo ${todo.text}`}
            >
              🗑️
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default TodoItem;



