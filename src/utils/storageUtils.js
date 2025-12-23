const PREF_KEY = 'relocation_prefs'
const COMP_KEY = 'relocation_completion'

export function loadPrefs() {
  try {
    const raw = localStorage.getItem(PREF_KEY)
    return raw ? JSON.parse(raw) : null
  } catch (e) {
    return null
  }
}
export function savePrefs(prefs) {
  try {
    localStorage.setItem(PREF_KEY, JSON.stringify(prefs))
  } catch (e) {}
}

export function loadCompletion() {
  try {
    const raw = localStorage.getItem(COMP_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch (e) { return {} }
}
export function saveCompletion(comp) {
  try {
    localStorage.setItem(COMP_KEY, JSON.stringify(comp))
  } catch (e) {}
}
