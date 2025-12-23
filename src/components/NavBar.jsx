import React from 'react'

export default function NavBar({ active, onChange }) {
  const tabs = ['Checklist', 'Timeline', 'Resources', 'Export']
  return (
    <nav className="flex space-x-2 mb-4">
      {tabs.map((t) => (
        <button key={t} onClick={() => onChange(t)} className={`px-3 py-1 rounded ${active === t ? 'bg-blue-600 text-white' : 'bg-white dark:bg-gray-800'}`}>
          {t}
        </button>
      ))}
    </nav>
  )
}
