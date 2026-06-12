/**
 * SearchBar component
 * Controlled input that triggers real-time search filtering.
 * Props:
 *   value    — current search string (controlled)
 *   onChange — fn(string) called on every keystroke
 */
export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative">
      {/* Search icon */}
      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
        </svg>
      </span>

      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="Search tasks…"
        className="
          w-full pl-10 pr-10 py-2.5 text-sm rounded-xl
          bg-white border border-slate-200
          focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent
          shadow-sm placeholder:text-slate-400
          transition-shadow
        "
      />

      {/* Clear button — only shown when there's a query */}
      {value && (
        <button
          onClick={() => onChange('')}
          className="
            absolute right-3 top-1/2 -translate-y-1/2
            text-slate-400 hover:text-slate-600 transition-colors
          "
          aria-label="Clear search"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  )
}
