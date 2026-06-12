/**
 * StatsCard component
 * Displays Total, Completed, and Pending task counts.
 * Props:
 *   stats — { total, completed, pending }
 */
export default function StatsCard({ stats }) {
  const cards = [
    {
      label: 'Total Tasks',
      value: stats.total,

      color: 'from-blue-50 to-blue-100',
      textColor: 'text-blue-700',
      numColor: 'text-blue-800',
      borderColor: 'border-blue-100',
    },
    {
      label: 'Completed',
      value: stats.completed,

      color: 'from-green-50 to-green-100',
      textColor: 'text-green-700',
      numColor: 'text-green-800',
      borderColor: 'border-green-100',
    },
    {
      label: 'Pending',
      value: stats.pending,
      color: 'from-orange-50 to-orange-100',
      textColor: 'text-orange-700',
      numColor: 'text-orange-800',
      borderColor: 'border-orange-100',
    },
  ]

  // Progress bar width (avoid division-by-zero)
  const completionPct = stats.total > 0
    ? Math.round((stats.completed / stats.total) * 100)
    : 0

  return (
    <div className="space-y-3">
      {/* Stat tiles */}
      <div className="grid grid-cols-3 gap-3">
        {cards.map(card => (
          <div
            key={card.label}
            className={`
              bg-gradient-to-br ${card.color} rounded-xl p-4
              border ${card.borderColor}
              text-center
            `}
          >
            <p className="text-2xl mb-1">{card.icon}</p>
            <p className={`text-2xl font-bold ${card.numColor}`}>{card.value}</p>
            <p className={`text-xs font-medium ${card.textColor} mt-0.5`}>{card.label}</p>
          </div>
        ))}
      </div>

      {/* Completion progress bar */}
      {stats.total > 0 && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm px-4 py-3 flex items-center gap-3">
          <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-400 to-green-400 rounded-full transition-all duration-500"
              style={{ width: `${completionPct}%` }}
            />
          </div>
          <span className="text-xs font-semibold text-slate-500 tabular-nums w-10 text-right">
            {completionPct}%
          </span>
        </div>
      )}
    </div>
  )
}
