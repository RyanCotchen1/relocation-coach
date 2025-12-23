import React from 'react'
import useRelocationPlan from './hooks/useRelocationPlan'
import OnboardingForm from './components/OnboardingForm'
import DashboardLayout from './components/DashboardLayout'
import './App.css'

export default function App() {
  const { userPrefs, setUserPrefs, plan } = useRelocationPlan()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <header className="mb-6">
          <h1 className="text-2xl font-semibold">Relocation Coach — Transition Planner</h1>
          <p className="text-sm text-gray-600 dark:text-gray-300">Personalized checklist, timeline, and local resources for your move.</p>
        </header>

        {!userPrefs ? (
          <OnboardingForm onComplete={setUserPrefs} />
        ) : (
          <DashboardLayout plan={plan} userPrefs={userPrefs} setUserPrefs={setUserPrefs} />
        )}
      </div>
    </div>
  )
}
