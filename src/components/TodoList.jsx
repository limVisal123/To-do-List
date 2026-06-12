import TodoItem from './TodoItem.jsx'

/**
 * TodoList component
 * Maps over filtered todos and renders a TodoItem for each.
 * Shows an empty-state view when there are no tasks.
 * Props:
 *   todos       — filtered todo array from App.jsx
 *   onToggle    — fn(id)
 *   onEdit      — fn(id, newTitle)
 *   onDelete    — fn(id)
 *   searchQuery — used to render contextual empty state message
 */
export default function TodoList({ todos, onToggle, onEdit, onDelete, searchQuery }) {
  // ── Empty state ────────────────────────────────────────────────────────────
  if (todos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
        {/* Illustration */}
        <div className="text-6xl mb-4 opacity-80">
          {searchQuery ? '' : ''}
        </div>
        <h3 className="text-lg font-semibold text-slate-700 mb-1">
          {searchQuery ? 'No results found' : 'No tasks found'}
        </h3>
        <p className="text-sm text-slate-400 max-w-xs">
          {searchQuery
            ? `Nothing matched "${searchQuery}". Try a different search.`
            : 'Create your first task using the form above.'}
        </p>
      </div>
    )
  }

  // ── Separate pending and completed ─────────────────────────────────────────
  // Pending tasks appear first, completed tasks are visually de-emphasised below
  const pending   = todos.filter(t => !t.completed)
  const completed = todos.filter(t =>  t.completed)

  return (
    <div className="space-y-6 pb-8">
      {/* Pending tasks */}
      {pending.length > 0 && (
        <section>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">
            Pending — {pending.length}
          </p>
          <ul className="space-y-2.5">
            {pending.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={onToggle}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </ul>
        </section>
      )}

      {/* Completed tasks */}
      {completed.length > 0 && (
        <section>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">
            Completed — {completed.length}
          </p>
          <ul className="space-y-2.5">
            {completed.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={onToggle}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
