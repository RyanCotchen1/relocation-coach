import { parseISO, addDays, format } from 'date-fns'

export function buildTimeline(tasks = [], moveDateStr) {
  if (!moveDateStr) return []
  let moveDate
  try {
    moveDate = parseISO(moveDateStr)
  } catch (e) {
    return []
  }

  const withDates = tasks.map((t) => {
    const days = typeof t.timeline === 'number' ? t.timeline : 0
    const due = addDays(moveDate, days)
    return { ...t, dueDate: format(due, 'yyyy-MM-dd') }
  })

  return withDates.sort((a, b) => (a.dueDate < b.dueDate ? -1 : a.dueDate > b.dueDate ? 1 : 0))
}
