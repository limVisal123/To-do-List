import { useState } from 'react'
import GroupForm from './GroupForm.jsx'

/**
 * Sidebar component
 * Shows app logo, navigation groups, and group creation form.
 * Props:
 *   groups         — string[] of user-created group names
 *   activeGroup    — currently selected group name
 *   countForGroup  — fn(groupName) → number of tasks in that group
 *   onSelectGroup  — fn(groupName) called when a group is clicked
 *   onAddGroup     — fn(name) called when a new group is created
 */
export default function Sidebar({ groups, activeGroup, countForGroup, onSelectGroup, onAddGroup }) {
  const [showGroupForm, setShowGroupForm] = useState(false)

  // Built-in navigation items (always shown at top)
  const navItems = ['All Tasks', ...groups]

  return (
    <div className="h-full flex flex-col bg-white border-r border-slate-200 shadow-sm">

      {/* ── Logo / Brand ──────────────────────────────────────────────────── */}
      <div className="px-6 py-5 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-md flex-shrink-0">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p className="text-base font-bold text-slate-800 leading-tight">Taskflow</p>
            <p className="text-xs text-slate-400 font-medium">To-Do Manager</p>
          </div>
        </div>
      </div>

      {/* ── Group list ────────────────────────────────────────────────────── */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        <p className="px-3 pb-2 text-xs font-semibold text-slate-400 uppercase tracking-widest">
          My Lists
        </p>

        {navItems.map(group => {
          const isActive = activeGroup === group
          const count = countForGroup(group)
          const icon = GROUP_ICONS[group] || GROUP_ICONS.default

          return (
            <button
              key={group}
              onClick={() => onSelectGroup(group)}
              className={`
                w-full flex items-center justify-between gap-3
                px-3 py-2.5 rounded-lg text-sm font-medium
                transition-all duration-150
                ${isActive
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                }
              `}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <span className={`text-base flex-shrink-0 ${isActive ? 'opacity-100' : 'opacity-60'}`}>
                  {icon}
                </span>
                <span className="truncate">{group}</span>
              </span>

              {/* Task count badge */}
              {count > 0 && (
                <span className={`
                  text-xs font-semibold px-2 py-0.5 rounded-full flex-shrink-0
                  ${isActive ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-500'}
                `}>
                  {count}
                </span>
              )}
            </button>
          )
        })}
      </nav>

      {/* ── Create Group ──────────────────────────────────────────────────── */}
      <div className="px-3 pb-4 border-t border-slate-100 pt-3">
        {showGroupForm ? (
          <GroupForm
            onAdd={(name) => { onAddGroup(name); setShowGroupForm(false) }}
            onCancel={() => setShowGroupForm(false)}
          />
        ) : (
          <button
            onClick={() => setShowGroupForm(true)}
            className="
              w-full flex items-center gap-2 px-3 py-2.5 rounded-lg
              text-sm font-medium text-slate-500
              hover:bg-slate-50 hover:text-blue-600
              transition-colors duration-150
              border-2 border-dashed border-slate-200 hover:border-blue-300
            "
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Group
          </button>
        )}
      </div>
    </div>
  )
}

// Emoji icons for known groups; fallback for custom ones
const GROUP_ICONS = {
  'All Tasks': '📋',
  'Work':      '💼',
  'Study':     '📚',
  'Personal':  '🏠',
  'default':   '📁',
}
