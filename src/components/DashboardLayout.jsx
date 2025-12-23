import React, { useState } from 'react'
import NavBar from './NavBar'
import ChecklistView from './ChecklistView'
import TimelineView from './TimelineView'
import ResourcesView from './ResourcesView'
import ExportView from './ExportView'
import ProgressSummary from './ProgressSummary'

export default function DashboardLayout({ plan, userPrefs, setUserPrefs }) {
  const [tab, setTab] = useState('Checklist')

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <NavBar active={tab} onChange={setTab} />
        <ProgressSummary completion={plan.completion} checklist={plan.checklist} />
      </div>

      <div>
        {tab === 'Checklist' && <ChecklistView plan={plan} />}
        {tab === 'Timeline' && <TimelineView plan={plan} />}
        {tab === 'Resources' && <ResourcesView resources={plan.resources} />}
        {tab === 'Export' && <ExportView plan={plan} userPrefs={userPrefs} />}
      </div>

      <div className="mt-6 text-sm text-gray-500">
        <button className="underline" onClick={() => setUserPrefs(null)}>Reset onboarding</button>
      </div>
    </div>
  )
}
