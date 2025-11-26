import React from 'react';
import './TodoList.css';
import TodoItem from './TodoItem';

const TodoList = ({ todos, onToggle, onDelete, onUpdate }) => {
  if (todos.length === 0) {
    return (
      <div className="todo-list-empty" role="status" aria-live="polite">
        <div className="empty-icon" aria-hidden="true">📝</div>
        <h3>No todos to display</h3>
        <p>Add a new todo above to get started on your tasks!</p>
      </div>
    );
  }

  return (
    <div className="todo-list" role="list" aria-label="Todo items">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  );
};

export default TodoList;



