import React from 'react'

export default function ResourcesView({ resources = [] }) {
  return (
    <div className="space-y-4">
      <section className="bg-white dark:bg-gray-800 p-4 rounded shadow">
        <h3 className="font-semibold">City resources</h3>
        <ul className="mt-2 space-y-2">
          {resources.map((r, i) => (
            <li key={i}>
              <a href={r.url} target="_blank" rel="noreferrer" className="text-blue-600">{r.label}</a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
