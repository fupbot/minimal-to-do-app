import React from 'react'

export default function TodoInput({
  input,
  setInput,
  addTodo
}: {
  input: string,
  setInput: (val: string) => void,
  addTodo: () => void
}) {
  return (
    <div className="flex mb-4">
      <input
        className="flex-1 px-3 py-2 border rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-gray-700 dark:text-gray-100 dark:border-gray-600"
        type="text"
        placeholder="Add a note..."
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && addTodo()}
      />
      <button
        className="px-4 py-2 bg-blue-500 text-white rounded-r-md hover:bg-blue-600 transition"
        onClick={addTodo}
      >
        Add
      </button>
    </div>
  )
}
