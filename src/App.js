import React, { useState, useEffect, useMemo } from 'react';
import './App.css';
import TodoList from './components/TodoList';
import AddTodoForm from './components/AddTodoForm';
import FilterBar from './components/FilterBar';
import StatsPanel from './components/StatsPanel';

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState('created-desc');
  const [lastActionMessage, setLastActionMessage] = useState('');

  const PRIORITY_ORDER = useMemo(() => ({ high: 0, medium: 1, low: 2 }), []);

  useEffect(() => {
    try {
      const savedTodos = localStorage.getItem('todos');
      if (savedTodos) {
        const parsed = JSON.parse(savedTodos);
        if (Array.isArray(parsed)) {
          setTodos(parsed);
        }
      }
    } catch (error) {
      console.warn('Failed to load todos from localStorage:', error);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text, priority = 'medium') => {
    const normalized = text.trim();
    if (!normalized) {
      setLastActionMessage('Todo cannot be empty.');
      return { success: false, error: 'empty' };
    }

    const exists = todos.some(
      (todo) => todo.text.trim().toLowerCase() === normalized.toLowerCase()
    );
    if (exists) {
      setLastActionMessage('Todo already exists.');
      return { success: false, error: 'duplicate' };
    }

    const newTodo = {
      id: Date.now(),
      text: normalized,
      completed: false,
      createdAt: new Date().toISOString(),
      priority: priority || 'medium'
    };
    // newest at top
    setTodos([newTodo, ...todos]);
    setLastActionMessage('Todo added.');
    return { success: true };
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
    setLastActionMessage('Todo deleted.');
  };

  const updateTodo = (id, newText, newPriority) => {
    const normalized = newText.trim();
    if (!normalized) {
      setLastActionMessage('Todo cannot be empty.');
      return { success: false, error: 'empty' };
    }

    const exists = todos.some(
      (todo) =>
        todo.id !== id &&
        todo.text.trim().toLowerCase() === normalized.toLowerCase()
    );
    if (exists) {
      setLastActionMessage('Another todo with this text exists.');
      return { success: false, error: 'duplicate' };
    }

    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              text: normalized,
              priority: newPriority || todo.priority || 'medium'
            }
          : todo
      )
    );
    setLastActionMessage('Todo updated.');
    return { success: true };
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
    setLastActionMessage('Completed todos cleared.');
  };
  
  const filteredAndSortedTodos = useMemo(() => {
    const byFilter = todos.filter((todo) => {
      if (filter === 'active') return !todo.completed;
      if (filter === 'completed') return todo.completed;
      return true;
    });

    const bySearch = searchTerm
      ? byFilter.filter((todo) =>
          todo.text.toLowerCase().includes(searchTerm.toLowerCase())
        )
      : byFilter;

    const priorityRank = PRIORITY_ORDER;

    const sorted = [...bySearch].sort((a, b) => {
      switch (sortOption) {
        case 'priority-desc':
          return (priorityRank[a.priority] ?? 1) - (priorityRank[b.priority] ?? 1);
        case 'priority-asc':
          return (priorityRank[b.priority] ?? 1) - (priorityRank[a.priority] ?? 1);
        case 'created-asc':
          return new Date(a.createdAt) - new Date(b.createdAt);
        case 'created-desc':
        default:
          return new Date(b.createdAt) - new Date(a.createdAt);
      }
    });

    return sorted;
  }, [todos, filter, searchTerm, sortOption, PRIORITY_ORDER]);

  const stats = useMemo(() => ({
    total: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length
  }), [todos]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Todo Application</h1>
        <p>Manage your tasks efficiently</p>
      </header>
      
      <div className="app-container">
        <StatsPanel stats={stats} />

        <AddTodoForm onAdd={addTodo} lastActionMessage={lastActionMessage} />

        <FilterBar 
          currentFilter={filter} 
          onFilterChange={setFilter} 
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          sortOption={sortOption}
          onSortChange={setSortOption}
        />

        <TodoList
          todos={filteredAndSortedTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onUpdate={updateTodo}
        />
        
        {stats.completed > 0 && (
          <button onClick={clearCompleted} className="clear-button" aria-label="Clear completed todos" type="button">
            Clear Completed
          </button>
        )}
      </div>
    </div>
  );
}

export default App;



