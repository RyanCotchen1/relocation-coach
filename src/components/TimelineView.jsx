import React from 'react'

function formatDate(d) {
  return d
}

export default function TimelineView({ plan }) {
  return (
    <div className="space-y-2">
      {plan.timeline.map((t) => (
        <div key={t.id} className="bg-white dark:bg-gray-800 p-3 rounded shadow flex justify-between">
          <div>
            <div className="text-sm text-gray-500">{t.dueDate}</div>
            <div className="font-medium">{t.label}</div>
            <div className="text-xs text-gray-500">{t.category}</div>
          </div>
          <div className="flex items-center">
            <input type="checkbox" checked={!!plan.completion[t.id]} onChange={(e) => plan.updateCompletion(t.id, e.target.checked)} className="mr-2" />
          </div>
        </div>
      ))}
    </div>
  )
}
