import { useState, useRef, useEffect } from 'react'

/**
 * GroupForm component
 * Small inline form that appears in the sidebar when "New Group" is clicked.
 * Props:
 *   onAdd    — fn(name) called with trimmed group name on submit
 *   onCancel — fn() called when user cancels
 */
export default function GroupForm({ onAdd, onCancel }) {
  const [name, setName] = useState('')
  const inputRef = useRef(null)

  // Auto-focus the input when form mounts
  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim()) return
    onAdd(name.trim())
    setName('')
  }

  // Allow Escape key to cancel
  function handleKeyDown(e) {
    if (e.key === 'Escape') onCancel()
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 animate-fade-in">
      <input
        ref={inputRef}
        type="text"
        value={name}
        onChange={e => setName(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Group name…"
        maxLength={30}
        className="
          w-full px-3 py-2 text-sm rounded-lg border border-slate-200
          focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent
          placeholder:text-slate-400
        "
      />
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={!name.trim()}
          className="
            flex-1 py-1.5 text-xs font-semibold rounded-lg
            bg-blue-600 text-white hover:bg-blue-700
            disabled:opacity-40 disabled:cursor-not-allowed
            transition-colors
          "
        >
          Add
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="
            flex-1 py-1.5 text-xs font-semibold rounded-lg
            bg-slate-100 text-slate-600 hover:bg-slate-200
            transition-colors
          "
        >
          Cancel
        </button>
      </div>
    </form>
  )
}
