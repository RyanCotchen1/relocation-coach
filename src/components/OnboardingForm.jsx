import React, { useState } from 'react'

export default function OnboardingForm({ onComplete }) {
  const [city, setCity] = useState('Denver, CO')
  const [moveDate, setMoveDate] = useState('')
  const [hasCar, setHasCar] = useState(false)
  const [renting, setRenting] = useState(false)
  const [pets, setPets] = useState(false)
  const [remoteWorker, setRemoteWorker] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    if (!city || !moveDate) return alert('Please provide a city and move date')
    onComplete({ city, moveDate, hasCar, renting, pets, remoteWorker })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white dark:bg-gray-800 p-6 rounded shadow">
      <div>
        <label className="block text-sm font-medium">Destination city</label>
        <input value={city} onChange={(e) => setCity(e.target.value)} className="mt-1 block w-full p-2 border rounded bg-gray-50 dark:bg-gray-900" />
      </div>

      <div>
        <label className="block text-sm font-medium">Move date</label>
        <input type="date" value={moveDate} onChange={(e) => setMoveDate(e.target.value)} className="mt-1 block w-full p-2 border rounded bg-gray-50 dark:bg-gray-900" />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <label className="inline-flex items-center">
          <input type="checkbox" checked={hasCar} onChange={(e) => setHasCar(e.target.checked)} className="mr-2" /> Has car
        </label>
        <label className="inline-flex items-center">
          <input type="checkbox" checked={renting} onChange={(e) => setRenting(e.target.checked)} className="mr-2" /> Renting
        </label>
        <label className="inline-flex items-center">
          <input type="checkbox" checked={pets} onChange={(e) => setPets(e.target.checked)} className="mr-2" /> Pets
        </label>
        <label className="inline-flex items-center">
          <input type="checkbox" checked={remoteWorker} onChange={(e) => setRemoteWorker(e.target.checked)} className="mr-2" /> Remote worker
        </label>
      </div>

      <div className="flex justify-end">
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Create plan</button>
      </div>
    </form>
  )
}
