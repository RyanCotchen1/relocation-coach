import { useEffect, useState } from 'react'
import { loadPrefs, savePrefs, loadCompletion, saveCompletion } from '../utils/storageUtils'
import baseTasks from '../data/baseTasks.json'
import preferenceTasks from '../data/preferenceTasks.json'
import denver from '../data/cities/denver.json'
import { buildTimeline } from '../utils/timelineUtils'

export default function useRelocationPlan() {
  const [userPrefs, setUserPrefsState] = useState(null)
  const [checklist, setChecklist] = useState([])
  const [timeline, setTimeline] = useState([])
  const [resources, setResources] = useState([])
  const [completion, setCompletion] = useState({})

  // init from storage
  useEffect(() => {
    const p = loadPrefs()
    const c = loadCompletion()
    if (p) setUserPrefsState(p)
    if (c) setCompletion(c)
  }, [])

  useEffect(() => {
    if (!userPrefs) return

    // filter preference tasks
    const filteredPref = preferenceTasks.tasks.filter((t) => {
      if (!t.condition) return true
      if (t.condition === 'hasCar') return !!userPrefs.hasCar
      if (t.condition === 'pets') return !!userPrefs.pets
      if (t.condition === 'remoteWorker') return !!userPrefs.remoteWorker
      return true
    })

    const cityModule = (userPrefs.city && userPrefs.city.toLowerCase().includes('denver')) ? denver : denver

    const merged = [
      ...baseTasks.tasks,
      ...filteredPref,
      ...(cityModule.utilityTasks || []),
      ...(cityModule.dmvTasks || []),
      ...(cityModule.localTasks || []),
    ]

    setChecklist(merged)
    setResources(cityModule.resources || [])

    const tl = buildTimeline(merged, userPrefs.moveDate)
    setTimeline(tl)

    savePrefs(userPrefs)
  }, [userPrefs])

  useEffect(() => {
    saveCompletion(completion)
  }, [completion])

  function setUserPrefs(prefs) {
    setUserPrefsState(prefs)
  }

  function updateCompletion(taskId, isDone) {
    setCompletion((prev) => {
      const next = { ...prev, [taskId]: !!isDone }
      return next
    })
  }

  const plan = {
    checklist,
    timeline,
    resources,
    completion,
    updateCompletion,
  }

  return { userPrefs, setUserPrefs, plan }
}
