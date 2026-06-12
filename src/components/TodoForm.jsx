import { useState } from 'react'

/**
 * TodoForm component
 * Renders a task-name input, a group dropdown, and the "Add Task" button.
 * Props:
 *   groups      — string[] of available group names
 *   activeGroup — pre-selects the currently active group in the dropdown
 *   onAddTodo   — fn(title, group) called on valid submission
 */
export default function TodoForm({ groups, activeGroup, onAddTodo }) {
  // Pre-select the active group when it's not "All Tasks"
  const defaultGroup = activeGroup !== 'All Tasks' ? activeGroup : (groups[0] || '')

  const [title, setTitle] = useState('')
  const [group, setGroup] = useState(defaultGroup)
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    // Validation
    if (!title.trim()) {
      setError('Task name cannot be empty.')
      return
    }
    if (!group) {
      setError('Please select a group.')
      return
    }

    // Call parent handler
    onAddTodo(title.trim(), group)

    // Reset form
    setTitle('')
    setError('')
    // Keep group selected — nicer UX when adding multiple tasks to same group
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
      <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-4">
        Add New Task
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        {/* Task title */}
        <input
          type="text"
          value={title}
          onChange={e => { setTitle(e.target.value); setError('') }}
          placeholder="What needs to be done?"
          className="
            flex-1 px-4 py-2.5 text-sm rounded-xl
            bg-slate-50 border border-slate-200
            focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent
            placeholder:text-slate-400
          "
        />

        {/* Group dropdown */}
        <select
          value={group}
          onChange={e => setGroup(e.target.value)}
          className="
            px-4 py-2.5 text-sm rounded-xl
            bg-slate-50 border border-slate-200
            focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent
            text-slate-700 cursor-pointer
            sm:w-36
          "
        >
          {groups.map(g => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>

        {/* Submit */}
        <button
          type="submit"
          className="
            flex items-center justify-center gap-2
            px-5 py-2.5 rounded-xl
            bg-blue-600 text-white text-sm font-semibold
            hover:bg-blue-700 active:scale-95
            transition-all duration-150 shadow-sm
            sm:w-auto whitespace-nowrap
          "
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
          Add Task
        </button>
      </form>

      {/* Inline error */}
      {error && (
        <p className="mt-2 text-xs text-red-500 animate-fade-in">{error}</p>
      )}
    </div>
  )
}
