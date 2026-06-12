import { useState } from 'react'
import Sidebar from '../components/Sidebar.jsx'
import SearchBar from '../components/SearchBar.jsx'
import TodoForm from '../components/TodoForm.jsx'
import StatsCard from '../components/StatsCard.jsx'
import TodoList from '../components/TodoList.jsx'

/**
 * Home page — the single page of the app.
 * Receives all state and handlers from App.jsx as props.
 * Owns only local UI state: mobile sidebar toggle.
 */
export default function Home({
  todos, groups, activeGroup, searchQuery, stats, countForGroup,
  onAddTodo, onToggleTodo, onEditTodo, onDeleteTodo,
  onAddGroup, onSelectGroup, onSearch,
}) {
  // Controls mobile sidebar open/close
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">

      {/* ── Mobile overlay ─────────────────────────────────────────────────── */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── Sidebar ────────────────────────────────────────────────────────── */}
      <aside
        className={`
          fixed top-0 left-0 h-full z-30 w-64
          transform transition-transform duration-300 ease-in-out
          lg:relative lg:translate-x-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <Sidebar
          groups={groups}
          activeGroup={activeGroup}
          countForGroup={countForGroup}
          onSelectGroup={(g) => { onSelectGroup(g); setSidebarOpen(false) }}
          onAddGroup={onAddGroup}
        />
      </aside>

      {/* ── Main content ───────────────────────────────────────────────────── */}
      <main className="flex-1 overflow-y-auto">
        {/* Top bar with hamburger (mobile) */}
        <header className="sticky top-0 z-10 bg-slate-50/80 backdrop-blur-sm border-b border-slate-200 px-6 py-4 flex items-center gap-4 lg:hidden">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-lg hover:bg-slate-200 transition-colors"
            aria-label="Open menu"
          >
            <HamburgerIcon />
          </button>
          <span className="font-semibold text-slate-700">Taskflow</span>
        </header>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">

          {/* Page title */}
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              {activeGroup}
            </h1>
            <p className="text-sm text-slate-500 mt-0.5">
              {stats.pending} pending · {stats.completed} done
            </p>
          </div>

          {/* Search */}
          <SearchBar value={searchQuery} onChange={onSearch} />

          {/* Add task form */}
          <TodoForm groups={groups} onAddTodo={onAddTodo} activeGroup={activeGroup} />

          {/* Statistics */}
          <StatsCard stats={stats} />

          {/* Todo list */}
          <TodoList
            todos={todos}
            onToggle={onToggleTodo}
            onEdit={onEditTodo}
            onDelete={onDeleteTodo}
            searchQuery={searchQuery}
          />
        </div>
      </main>
    </div>
  )
}

// Hamburger icon (inline SVG — no external deps)
function HamburgerIcon() {
  return (
    <svg className="w-5 h-5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  )
}
