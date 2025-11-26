import React, { useEffect, useRef, useState } from 'react';
import './TodoItem.css';

const priorityLabels = {
  high: 'High',
  medium: 'Medium',
  low: 'Low'
};

const TodoItem = ({ todo, onToggle, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [editPriority, setEditPriority] = useState(todo.priority || 'medium');
  const [editError, setEditError] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    setEditText(todo.text);
    setEditPriority(todo.priority || 'medium');
  }, [todo.text, todo.priority]);

  const handleEdit = () => {
    setIsEditing(true);
    setEditText(todo.text);
    setEditPriority(todo.priority || 'medium');
    setEditError('');
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const handleSave = () => {
    const result = onUpdate(todo.id, editText, editPriority);
    if (result?.success) {
      setIsEditing(false);
      setEditError('');
    } else if (result?.error === 'duplicate') {
      setEditError('Another todo with this text exists.');
      inputRef.current?.focus();
    } else if (result?.error === 'empty') {
      setEditError('Todo cannot be empty.');
      inputRef.current?.focus();
    } else {
      setEditError('Unable to update todo.');
    }
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setEditPriority(todo.priority || 'medium');
    setEditError('');
    setIsEditing(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`} data-priority={todo.priority || 'medium'}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="todo-checkbox"
        aria-label={`Mark ${todo.text} as ${todo.completed ? 'active' : 'completed'}`}
      />

      {isEditing ? (
        <div className="todo-edit-wrapper">
          <input
            ref={inputRef}
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyPress}
            className="todo-edit-input"
            aria-invalid={!!editError}
            aria-describedby={`todo-${todo.id}-edit-error`}
          />
          <select
            className="todo-edit-priority"
            value={editPriority}
            onChange={(e) => setEditPriority(e.target.value)}
            aria-label="Select priority"
          >
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>

          <div className="todo-edit-actions">
            <button onClick={handleSave} className="todo-action-btn save-btn">Save</button>
            <button onClick={handleCancel} className="todo-action-btn cancel-btn">Cancel</button>
          </div>
          {editError && (
            <span id={`todo-${todo.id}-edit-error`} className="todo-edit-error" role="alert">
              {editError}
            </span>
          )}
        </div>
      ) : (
        <div className="todo-display" onDoubleClick={handleEdit}>
          <span className="todo-text">{todo.text}</span>
          <span className={`todo-priority-badge ${todo.priority || 'medium'}`} aria-label={`Priority ${priorityLabels[todo.priority || 'medium']}`}>
            {priorityLabels[todo.priority || 'medium']}
          </span>
        </div>
      )}

      <div className="todo-actions">
        {!isEditing && (
          <>
            <button
              onClick={handleEdit}
              className="todo-action-btn edit-btn"
              title="Edit todo"
              aria-label={`Edit ${todo.text}`}
            >
              ✏️
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="todo-action-btn delete-btn"
              title="Delete todo"
              aria-label={`Delete ${todo.text}`}
            >
              🗑️
            </button>
          </>
        )}
      </div>
    </li>
  );
};

export default TodoItem;



