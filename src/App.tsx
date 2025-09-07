import React, { useState, useEffect } from 'react'
import GreetingHeader from './components/GreetingHeader'
import DarkModeToggle from './components/DarkModeToggle'
import TimeDisplay from './components/TimeDisplay'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'

function useDateTime() {
  const [now, setNow] = useState(new Date())
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])
  return now
}

type Todo = {
  id: number
  text: string
  done: boolean
}

export default function App() {
  const now = useDateTime()
  const [todos, setTodos] = useState<Todo[]>([])
  const [input, setInput] = useState('')
  const [dark, setDark] = useState(true)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  const addTodo = () => {
    if (input.trim()) {
      setTodos([
        ...todos,
        { id: Date.now(), text: input.trim(), done: false }
      ])
      setInput('')
    }
  }

  const toggleTodo = (id: number) => {
    setTodos(todos =>
      todos.map(todo =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="w-full max-w-md p-6 rounded-xl shadow-lg bg-white dark:bg-gray-800 relative">
        <div className="flex justify-between items-center mb-6">
          <GreetingHeader hour={now.getHours()} />
          <DarkModeToggle dark={dark} setDark={setDark} />
        </div>
        <header className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">Daily To-Do</h1>
          <TimeDisplay now={now} />
        </header>
        <TodoInput input={input} setInput={setInput} addTodo={addTodo} />
        <TodoList todos={todos} toggleTodo={toggleTodo} />
      </div>
    </div>
  )
}
               