import { useState, useRef, useEffect } from 'react'

/**
 * TodoItem component
 * Renders a single task card.
 * Supports: completion toggle, inline edit, delete.
 * Props:
 *   todo     — { id, title, group, completed, createdAt }
 *   onToggle — fn(id)
 *   onEdit   — fn(id, newTitle)
 *   onDelete — fn(id)
 */
export default function TodoItem({ todo, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(todo.title)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const inputRef = useRef(null)

  // Auto-focus the edit input when entering edit mode
  useEffect(() => {
    if (isEditing) inputRef.current?.focus()
  }, [isEditing])

  // ── Handlers ───────────────────────────────────────────────────────────────

  function handleSaveEdit() {
    if (!editValue.trim()) {
      setEditValue(todo.title)   // revert if blank
    } else {
      onEdit(todo.id, editValue)
    }
    setIsEditing(false)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter')  handleSaveEdit()
    if (e.key === 'Escape') { setEditValue(todo.title); setIsEditing(false) }
  }

  function handleDeleteClick() {
    if (confirmDelete) {
      onDelete(todo.id)         // second click = confirmed delete
    } else {
      setConfirmDelete(true)    // first click = ask for confirmation
      // Auto-reset after 3 seconds if user doesn't confirm
      setTimeout(() => setConfirmDelete(false), 3000)
    }
  }

  // ── Derived ────────────────────────────────────────────────────────────────
  const formattedDate = new Date(todo.createdAt).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  })

  const badgeClass = BADGE_CLASSES[todo.group] || BADGE_CLASSES.default

  return (
    <li className={`
      group/card bg-white rounded-xl border border-slate-200
      shadow-sm hover:shadow-md transition-all duration-200
      animate-fade-in
      ${todo.completed ? 'opacity-60' : ''}
    `}>
      <div className="flex items-start gap-3 p-4">

        {/* ── Checkbox ──────────────────────────────────────────────────── */}
        <button
          onClick={() => onToggle(todo.id)}
          aria-label={todo.completed ? 'Mark incomplete' : 'Mark complete'}
          className={`
            mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center
            flex-shrink-0 transition-all duration-200
            ${todo.completed
              ? 'bg-green-500 border-green-500'
              : 'border-slate-300 hover:border-blue-400'
            }
          `}
        >
          {todo.completed && (
            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>

        {/* ── Title + meta ──────────────────────────────────────────────── */}
        <div className="flex-1 min-w-0">
          {isEditing ? (
            /* Inline edit input */
            <input
              ref={inputRef}
              type="text"
              value={editValue}
              onChange={e => setEditValue(e.target.value)}
              onBlur={handleSaveEdit}
              onKeyDown={handleKeyDown}
              className="
                w-full text-sm font-medium text-slate-800
                border-b-2 border-blue-400 bg-transparent
                focus:outline-none pb-0.5
              "
            />
          ) : (
            /* Task title */
            <p className={`
              text-sm font-medium text-slate-800 leading-snug break-words
              ${todo.completed ? 'line-through text-slate-400' : ''}
            `}>
              {todo.title}
            </p>
          )}

          {/* Group badge + date */}
          <div className="flex items-center gap-2 mt-1.5 flex-wrap">
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${badgeClass}`}>
              {todo.group}
            </span>
            <span className="text-xs text-slate-400">{formattedDate}</span>
          </div>
        </div>

        {/* ── Action buttons ────────────────────────────────────────────── */}
        <div className="flex items-center gap-1 flex-shrink-0 opacity-0 group-hover/card:opacity-100 transition-opacity duration-150">
          {/* Edit button */}
          {!todo.completed && (
            <button
              onClick={() => { setIsEditing(!isEditing); setEditValue(todo.title) }}
              aria-label="Edit task"
              title="Edit"
              className="
                p-1.5 rounded-lg text-slate-400
                hover:text-blue-600 hover:bg-blue-50
                transition-colors duration-150
              "
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
          )}

          {/* Delete button (with confirmation) */}
          <button
            onClick={handleDeleteClick}
            aria-label={confirmDelete ? 'Confirm delete' : 'Delete task'}
            title={confirmDelete ? 'Click again to confirm' : 'Delete'}
            className={`
              p-1.5 rounded-lg transition-colors duration-150
              ${confirmDelete
                ? 'text-white bg-red-500 hover:bg-red-600'
                : 'text-slate-400 hover:text-red-500 hover:bg-red-50'
              }
            `}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
    </li>
  )
}

// Badge colour classes mapped by group name
const BADGE_CLASSES = {
  'Work':     'bg-blue-100 text-blue-700',
  'Study':    'bg-purple-100 text-purple-700',
  'Personal': 'bg-orange-100 text-orange-700',
  'default':  'bg-slate-100 text-slate-600',
}
