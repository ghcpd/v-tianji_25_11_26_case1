import React from 'react';
import './TodoList.css';
import TodoItem from './TodoItem';

const TodoList = ({ todos, onToggle, onDelete, onUpdate }) => {
  if (todos.length === 0) {
    return (
      <div className="todo-list-empty" role="status" aria-live="polite">
        <div className="empty-icon">✨</div>
        <p className="empty-title">No todos found</p>
        <p className="empty-message">Add a new task above to get started!</p>
      </div>
    );
  }

  return (
    <div 
      className="todo-list"
      role="list"
      aria-label={`Todo list with ${todos.length} item${todos.length !== 1 ? 's' : ''}`}
    >
      {todos.map(todo => (
        <div key={todo.id} role="listitem">
          <TodoItem
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
            onUpdate={onUpdate}
          />
        </div>
      ))}
    </div>
  );
};

export default TodoList;



