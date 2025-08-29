import React, { useState } from 'react';
import './App.css';
import { Todo } from './types';
import TodoList from './TodoList';

const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [inputValue, setInputValue] = useState('');

  // Добавление новой задачи
  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    const newTodo: Todo = { id: Date.now(), text: inputValue, completed: false };
    setTodos([...todos, newTodo]);
    setInputValue('');
  };

  // Отметка задачи как выполненной/невыполненной
  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo));
  };

  // Очистка выполненных задач
  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  // Фильтрация задач
  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  // Количество оставшихся задач
  const itemsLeft = todos.filter(todo => !todo.completed).length;

  return (
    <div className="app">
      <h1>todos</h1>
      <form onSubmit={addTodo}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Что нужно сделать?"
        />
      </form>
      <TodoList todos={filteredTodos} toggleTodo={toggleTodo} />
      <div className="footer">
        <span>{itemsLeft} задач осталось</span>
        <div className="filters">
          <button onClick={() => setFilter('all')} className={filter === 'all' ? 'active' : ''}>Все</button>
          <button onClick={() => setFilter('active')} className={filter === 'active' ? 'active' : ''}>Активные</button>
          <button onClick={() => setFilter('completed')} className={filter === 'completed' ? 'active' : ''}>Завершенные</button>
        </div>
        <button onClick={clearCompleted}>Очистить завершенные</button>
      </div>
    </div>
  );
};

export default App;