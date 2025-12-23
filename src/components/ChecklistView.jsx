import React from 'react'

export default function ChecklistView({ plan }) {
  const grouped = plan.checklist.reduce((acc, t) => {
    (acc[t.category] = acc[t.category] || []).push(t)
    return acc
  }, {})

  return (
    <div className="space-y-4">
      {Object.keys(grouped).map((cat) => (
        <section key={cat} className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <h3 className="font-semibold">{cat}</h3>
          <ul className="mt-2 space-y-2">
            {grouped[cat].map((task) => (
              <li key={task.id} className="flex items-start">
                <input type="checkbox" checked={!!plan.completion[task.id]} onChange={(e) => plan.updateCompletion(task.id, e.target.checked)} className="mr-3 mt-1" />
                <div>
                  <div className="flex items-center space-x-2">
                    <span>{task.label}</span>
                    {task.url && (
                      <a href={task.url} target="_blank" rel="noreferrer" className="text-sm text-blue-600 ml-2">(link)</a>
                    )}
                  </div>
                  {task.notes && <div className="text-sm text-gray-500">{task.notes}</div>}
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
