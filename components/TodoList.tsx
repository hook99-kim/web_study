"use client";

import React, { useState, useEffect } from 'react';
import { Todo } from '../types/todo';
import { TodoItem } from './TodoItem';

export const TodoList: React.FC = () => {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [newTodoText, setNewTodoText] = useState('');

    // Load todos from local storage
    useEffect(() => {
        const savedTodos = localStorage.getItem('todos');
        if (savedTodos) {
            try {
                setTodos(JSON.parse(savedTodos));
            } catch (e) {
                console.error("Failed to parse todos", e);
            }
        }
    }, []);

    // Save todos to local storage
    useEffect(() => {
        localStorage.setItem('todos', JSON.stringify(todos));
    }, [todos]);

    const handleAddTodo = (e: React.FormEvent) => {
        e.preventDefault();
        if (newTodoText.trim()) {
            const newTodo: Todo = {
                id: crypto.randomUUID(),
                text: newTodoText.trim(),
                completed: false,
            };
            setTodos((prev) => [newTodo, ...prev]);
            setNewTodoText('');
        }
    };

    const handleToggleTodo = (id: string) => {
        setTodos((prev) =>
            prev.map((todo) =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        );
    };

    const handleDeleteTodo = (id: string) => {
        setTodos((prev) => prev.filter((todo) => todo.id !== id));
    };

    const handleEditTodo = (id: string, newText: string) => {
        setTodos((prev) =>
            prev.map((todo) =>
                todo.id === id ? { ...todo, text: newText } : todo
            )
        );
    };

    return (
        <div className="w-full max-w-2xl mx-auto p-4">
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-center mb-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">
                    애삼이 무사귀환
                </h1>
                <p className="text-center text-zinc-500 dark:text-zinc-400">
                    애삼아 잘 다녀와
                </p>
            </div>

            <form onSubmit={handleAddTodo} className="mb-8 relative">
                <input
                    type="text"
                    value={newTodoText}
                    onChange={(e) => setNewTodoText(e.target.value)}
                    placeholder="What needs to be done?"
                    className="w-full p-4 pl-5 pr-14 rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-lg placeholder:text-zinc-400"
                />
                <button
                    type="submit"
                    disabled={!newTodoText.trim()}
                    className="absolute right-2 top-2 bottom-2 aspect-square bg-blue-500 hover:bg-blue-600 disabled:bg-zinc-300 disabled:cursor-not-allowed text-white rounded-xl transition-all duration-200 flex items-center justify-center shadow-md hover:shadow-lg hover:scale-105 active:scale-95"
                    aria-label="Add Task"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="12" y1="5" x2="12" y2="19"></line>
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                </button>
            </form>

            <div className="space-y-4">
                {todos.length === 0 ? (
                    <div className="text-center py-12 px-4 rounded-3xl bg-zinc-50 dark:bg-zinc-800/50 border border-dashed border-zinc-200 dark:border-zinc-700">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-500 mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                                <polyline points="22 4 12 14.01 9 11.01"></polyline>
                            </svg>
                        </div>
                        <h3 className="text-lg font-medium text-zinc-900 dark:text-zinc-100 mb-1">
                            All caught up!
                        </h3>
                        <p className="text-zinc-500 dark:text-zinc-400">
                            You have no active tasks. Add one above to get started.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-1">
                        {todos.map((todo) => (
                            <TodoItem
                                key={todo.id}
                                todo={todo}
                                onToggle={handleToggleTodo}
                                onDelete={handleDeleteTodo}
                                onEdit={handleEditTodo}
                            />
                        ))}
                    </div>
                )}
            </div>

            {todos.length > 0 && (
                <div className="mt-6 flex justify-between items-center text-sm text-zinc-500 dark:text-zinc-400 px-2">
                    <span>{todos.filter(t => !t.completed).length} tasks remaining</span>
                    <span>{Math.round((todos.filter(t => t.completed).length / todos.length) * 100)}% done</span>
                </div>
            )}
        </div>
    );
};
