import React from 'react'

type Todo = {
  id: number
  text: string
  done: boolean
}

export default function TodoList({
  todos,
  toggleTodo
}: {
  todos: Todo[],
  toggleTodo: (id: number) => void
}) {
  return (
    <ul>
      {todos.map(todo => (
        <li
          key={todo.id}
          className="flex items-center py-2 border-b last:border-none border-gray-200 dark:border-gray-700"
        >
          <button
            className={`w-5 h-5 mr-3 rounded-full border flex items-center justify-center ${
              todo.done ? 'bg-blue-500 border-blue-500' : 'bg-white dark:bg-gray-700'
            }`}
            onClick={() => toggleTodo(todo.id)}
            aria-label="Toggle done"
          >
            {todo.done && (
              <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path d="M5 13l4 4L19 7" />
              </svg>
            )}
          </button>
          <span className={`flex-1 text-gray-700 dark:text-gray-200 ${todo.done ? 'line-through opacity-60' : ''}`}>
            {todo.text}
          </span>
        </li>
      ))}
    </ul>
  )
}
