import { useState, useEffect } from 'react'
import Home from './pages/Home.jsx'

// ─── Default seed data ────────────────────────────────────────────────────────
const DEFAULT_GROUPS = ['Work', 'Study']

const DEFAULT_TODOS = [
  {
    id: '1',
    title: 'Review project proposal',
    group: 'Work',
    completed: false,
    createdAt: new Date('2025-06-10').toISOString(),
  },
  {
    id: '2',
    title: 'Read Chapter 5 — React Deep Dive',
    group: 'Study',
    completed: true,
    createdAt: new Date('2025-06-09').toISOString(),
  },
]

// ─── Local Storage helpers ────────────────────────────────────────────────────
// Read from localStorage; return fallback if key absent or parse fails
function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

// Write a value to localStorage as JSON
function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Silently fail (e.g. private-mode storage quota)
  }
}

// ─── App component ────────────────────────────────────────────────────────────
export default function App() {
  // ── State ──────────────────────────────────────────────────────────────────
  // Todos: array of { id, title, group, completed, createdAt }
  const [todos, setTodos] = useState(() => readStorage('taskflow_todos', DEFAULT_TODOS))

  // Groups: array of group name strings
  const [groups, setGroups] = useState(() => readStorage('taskflow_groups', DEFAULT_GROUPS))

  // Currently selected group for filtering ('All Tasks' or a group name)
  const [activeGroup, setActiveGroup] = useState('All Tasks')

  // Search query string
  const [searchQuery, setSearchQuery] = useState('')

  // ── Persistence: sync state → localStorage on every change ────────────────
  useEffect(() => {
    writeStorage('taskflow_todos', todos)
  }, [todos])

  useEffect(() => {
    writeStorage('taskflow_groups', groups)
  }, [groups])

  // ── CRUD operations ────────────────────────────────────────────────────────

  // CREATE: add a new todo
  function addTodo(title, group) {
    const newTodo = {
      id: Date.now().toString(),      // simple unique ID using timestamp
      title: title.trim(),
      group,
      completed: false,
      createdAt: new Date().toISOString(),
    }
    setTodos(prev => [newTodo, ...prev])  // prepend so newest appears first
  }

  // UPDATE: toggle completed status
  function toggleTodo(id) {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  // UPDATE: edit the title of an existing todo
  function editTodo(id, newTitle) {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, title: newTitle.trim() } : todo
      )
    )
  }

  // DELETE: remove a todo by id
  function deleteTodo(id) {
    setTodos(prev => prev.filter(todo => todo.id !== id))
  }

  // CREATE GROUP: add a new group if it doesn't already exist
  function addGroup(name) {
    const trimmed = name.trim()
    if (!trimmed) return
    // Case-insensitive duplicate check
    const exists = groups.some(g => g.toLowerCase() === trimmed.toLowerCase())
    if (!exists) {
      setGroups(prev => [...prev, trimmed])
    }
  }

  // ── Derived / filtered list ────────────────────────────────────────────────
  const filteredTodos = todos.filter(todo => {
    // 1. Group filter
    const matchesGroup = activeGroup === 'All Tasks' || todo.group === activeGroup
    // 2. Search filter (case-insensitive)
    const matchesSearch = todo.title.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesGroup && matchesSearch
  })

  // ── Statistics ─────────────────────────────────────────────────────────────
  const stats = {
    total: todos.length,
    completed: todos.filter(t => t.completed).length,
    pending: todos.filter(t => !t.completed).length,
  }

  // ── Task count per group (for sidebar badges) ──────────────────────────────
  function countForGroup(groupName) {
    if (groupName === 'All Tasks') return todos.length
    return todos.filter(t => t.group === groupName).length
  }

  return (
    <Home
      // Data
      todos={filteredTodos}
      groups={groups}
      activeGroup={activeGroup}
      searchQuery={searchQuery}
      stats={stats}
      countForGroup={countForGroup}
      // Actions
      onAddTodo={addTodo}
      onToggleTodo={toggleTodo}
      onEditTodo={editTodo}
      onDeleteTodo={deleteTodo}
      onAddGroup={addGroup}
      onSelectGroup={setActiveGroup}
      onSearch={setSearchQuery}
    />
  )
}
