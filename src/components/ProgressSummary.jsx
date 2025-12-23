import React from 'react'

export default function ProgressSummary({ completion = {}, checklist = [] }) {
  const total = checklist.length
  const done = checklist.filter((t) => completion[t.id]).length
  return (
    <div className="text-sm text-gray-600 dark:text-gray-300">
      Progress: <strong>{done}</strong> / {total}
    </div>
  )
}
