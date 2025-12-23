import React from 'react'

export default function ExportView({ plan, userPrefs }) {
  return (
    <div>
      <div className="mb-4">
        <button onClick={() => window.print()} className="px-3 py-1 bg-blue-600 text-white rounded">Print / Export</button>
      </div>

      <section className="bg-white dark:bg-gray-800 p-4 rounded shadow mb-4">
        <h3 className="font-semibold">User preferences</h3>
        <pre className="mt-2 text-xs">{JSON.stringify(userPrefs, null, 2)}</pre>
      </section>

      <section className="bg-white dark:bg-gray-800 p-4 rounded shadow mb-4">
        <h3 className="font-semibold">Checklist</h3>
        <ul className="mt-2">
          {plan.checklist.map((t) => (
            <li key={t.id} className="flex justify-between py-1 border-b">
              <div>{t.label} <span className="text-xs text-gray-500">({t.category})</span></div>
              <div>{plan.completion[t.id] ? 'Done' : 'Todo'}</div>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-white dark:bg-gray-800 p-4 rounded shadow mb-4">
        <h3 className="font-semibold">Timeline</h3>
        <ul className="mt-2">
          {plan.timeline.map((t) => (
            <li key={t.id} className="py-1 border-b">
              <div className="flex justify-between">
                <div>{t.dueDate} — {t.label}</div>
                <div className="text-sm text-gray-500">{plan.completion[t.id] ? 'Done' : 'Todo'}</div>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
