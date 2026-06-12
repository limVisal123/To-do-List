# ✅ Taskflow — To-Do List Web Application

A modern, responsive, production-quality To-Do List app built with **React + Vite + Tailwind CSS**.
Everything runs entirely on the frontend — no backend, no database, no `.env` file.

---

## 📸 Features

| Feature | Details |
|---|---|
| **Create tasks** | Title + group selection, auto-generated ID |
| **Edit tasks** | Inline editing with keyboard support (Enter/Escape) |
| **Delete tasks** | Two-step confirmation to prevent accidents |
| **Complete tasks** | Checkbox toggle, strikethrough + muted styling |
| **Search** | Real-time, case-insensitive filtering while you type |
| **Groups** | Create unlimited groups; filter sidebar by group |
| **Statistics** | Total / Completed / Pending counts + progress bar |
| **Persistence** | Full LocalStorage sync — survives page refresh |
| **Responsive** | Mobile-first; collapsible sidebar on small screens |

---

## 🗂️ Folder Structure

```
src/
├── components/
│   ├── Sidebar.jsx       — Logo, group nav, task counts, new-group button
│   ├── GroupForm.jsx     — Inline form for creating a new group
│   ├── SearchBar.jsx     — Controlled search input with clear button
│   ├── TodoForm.jsx      — Add-task form (title + group dropdown)
│   ├── StatsCard.jsx     — Statistics tiles + completion progress bar
│   ├── TodoList.jsx      — Renders pending/completed sections or empty state
│   └── TodoItem.jsx      — Individual task card with edit/delete/toggle
├── pages/
│   └── Home.jsx          — Dashboard layout (sidebar + main content)
├── App.jsx               — Root: all state, localStorage, CRUD handlers
├── main.jsx              — React DOM entry point
└── index.css             — Tailwind directives + custom utilities
```

---

## 🧠 Architecture & Logic

### Component Responsibilities

**`App.jsx`** — The single source of truth.
- Holds `todos` and `groups` in `useState`, initialised from `localStorage`.
- Exposes CRUD handlers (`addTodo`, `editTodo`, `deleteTodo`, `toggleTodo`, `addGroup`).
- Derives `filteredTodos` (by active group + search query) before passing down.
- Passes everything to `Home.jsx` as props.

**`Home.jsx`** — Layout shell only.
- Sticky sidebar (desktop) / off-canvas sidebar (mobile).
- Owns only `sidebarOpen` local state.
- Composes all content components inside a scrollable `<main>`.

**`Sidebar.jsx`** — Navigation.
- Renders "All Tasks" + user groups as clickable items.
- Shows live task-count badge per group.
- Renders `GroupForm` inline when "New Group" is clicked.

**`TodoForm.jsx`** — Create task.
- Controlled inputs with inline validation (empty title guard).
- Pre-selects the currently active group for convenience.

**`TodoItem.jsx`** — Task card.
- Inline editing: click Edit → input appears; Enter saves, Escape cancels, blur saves.
- Two-step delete: first click highlights button red and asks for confirmation; second click deletes; auto-resets after 3 s.
- Action buttons only visible on card hover (clean look).

**`StatsCard.jsx`** — Stats.
- Calculates completion percentage and animates a gradient progress bar.

**`SearchBar.jsx`** — Search.
- Calls `onChange` on every keystroke; parent re-derives `filteredTodos` immediately.
- Shows a clear (×) button whenever there is a query.

**`TodoList.jsx`** — List.
- Splits todos into Pending and Completed sections for readability.
- Shows a contextual empty-state view (search vs. no tasks).

---

### CRUD Logic (in `App.jsx`)

```js
// CREATE
function addTodo(title, group) {
  const newTodo = { id: Date.now().toString(), title, group, completed: false, createdAt: new Date().toISOString() }
  setTodos(prev => [newTodo, ...prev])   // newest first
}

// READ — derived, not stored separately
const filteredTodos = todos.filter(todo => {
  const matchesGroup  = activeGroup === 'All Tasks' || todo.group === activeGroup
  const matchesSearch = todo.title.toLowerCase().includes(searchQuery.toLowerCase())
  return matchesGroup && matchesSearch
})

// UPDATE — toggle
function toggleTodo(id) {
  setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
}

// UPDATE — edit title
function editTodo(id, newTitle) {
  setTodos(prev => prev.map(t => t.id === id ? { ...t, title: newTitle.trim() } : t))
}

// DELETE
function deleteTodo(id) {
  setTodos(prev => prev.filter(t => t.id !== id))
}
```

---

### Search & Group Filtering

Both filters are applied together in a single `.filter()` call:

```js
const filteredTodos = todos.filter(todo => {
  const matchesGroup  = activeGroup === 'All Tasks' || todo.group === activeGroup
  const matchesSearch = todo.title.toLowerCase().includes(searchQuery.toLowerCase())
  return matchesGroup && matchesSearch
})
```

- **Group filter**: exact string match against `todo.group`; "All Tasks" bypasses it.
- **Search filter**: `.toLowerCase()` on both sides ensures case-insensitive matching.
- No libraries needed — standard JavaScript `.filter()` and `.includes()`.

---

### Local Storage Implementation

```js
// Read (with fallback for first load or corrupted data)
function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

// Write
function writeStorage(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)) } catch {}
}

// Sync on every change using useEffect
useEffect(() => { writeStorage('taskflow_todos', todos)  }, [todos])
useEffect(() => { writeStorage('taskflow_groups', groups) }, [groups])
```

State is initialised lazily from localStorage (passed as a function to `useState`), so the
initial render always has the correct persisted data — no flicker.

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Install & run locally

```bash
# 1. Clone / unzip the project
cd todo-app

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
# → http://localhost:5173

# 4. Build for production
npm run build

# 5. Preview the production build locally
npm run preview
```

---

## 🐙 GitHub Deployment

```bash
# 1. Create a new repo on github.com, then:
git init
git add .
git commit -m "feat: initial Taskflow app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/todo-app.git
git push -u origin main
```

---

## ▲ Vercel Deployment

### Option A — Vercel CLI (fastest)

```bash
npm install -g vercel
vercel          # follow prompts; framework is auto-detected as Vite
```

### Option B — Vercel Dashboard

1. Go to [vercel.com](https://vercel.com) and log in.
2. Click **Add New → Project**.
3. Import your GitHub repo.
4. Framework preset → **Vite** (auto-detected).
5. Click **Deploy**.

Your app will be live at `https://your-project.vercel.app` in ~30 seconds.

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React | 18 | UI library |
| Vite | 5 | Build tool & dev server |
| Tailwind CSS | 3 | Utility-first styling |
| LocalStorage | Web API | Persistence (no backend) |

---

## 📝 License

MIT — free to use, modify, and distribute.
