const STORAGE_KEY = 'quizKnownItems'

function getStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

function saveStorage(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch (e) {
    console.warn('Nie udało się zapisać postępów', e)
  }
}

export function getKnownIds(categoryId, subcategoryKey) {
  const data = getStorage()
  const key = `${categoryId}_${subcategoryKey}`
  return new Set(data[key] || [])
}

export function toggleKnown(categoryId, subcategoryKey, itemId) {
  const data = getStorage()
  const key = `${categoryId}_${subcategoryKey}`
  const current = new Set(data[key] || [])
  if (current.has(itemId)) {
    current.delete(itemId)
  } else {
    current.add(itemId)
  }
  data[key] = Array.from(current)
  saveStorage(data)
}
