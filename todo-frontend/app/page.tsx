'use client';

import { useEffect, useState } from 'react';
import { getTodos, createTodo, updateTodo, deleteTodo } from '@/app/lib/api';

type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState('');

  const loadTodos = async () => {
    const data = await getTodos();
    setTodos(data);
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const addTodo = async () => {
    if (!title.trim()) return;
    await createTodo(title);
    setTitle('');
    loadTodos();
  };

  const toggleTodo = async (id: number, completed: boolean) => {
    await updateTodo(id, !completed);
    loadTodos();
  };

  const removeTodo = async (id: number) => {
    await deleteTodo(id);
    loadTodos();
  };

  return (
    <main style={{
      maxWidth: 500,
      margin: '40px auto',
      padding: 20,
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#f9f9f9',
      borderRadius: 10,
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    }}>
      <h1 style={{ textAlign: 'center', marginBottom: 20 }}>📝 Todo App</h1>

      <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="New todo"
          style={{
            flex: 1,
            padding: 10,
            borderRadius: 5,
            border: '1px solid #ccc',
            fontSize: 16,
          }}
        />
        <button
          onClick={addTodo}
          style={{
            padding: '10px 20px',
            borderRadius: 5,
            border: 'none',
            backgroundColor: '#4caf50',
            color: '#fff',
            fontWeight: 'bold',
            cursor: 'pointer',
          }}
        >
          Add
        </button>
      </div>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map(todo => (
          <li
            key={todo.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: 10,
              marginBottom: 10,
              backgroundColor: '#fff',
              borderRadius: 5,
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id, todo.completed)}
                style={{ width: 18, height: 18 }}
              />
              <span style={{
                textDecoration: todo.completed ? 'line-through' : '',
                fontSize: 16,
              }}>
                {todo.title}
              </span>
            </div>
            <button
              onClick={() => removeTodo(todo.id)}
              style={{
                background: 'transparent',
                border: 'none',
                fontSize: 18,
                cursor: 'pointer',
              }}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
