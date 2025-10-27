// lib/savedStore.js
export const SAVED_KEY = 'savedProperties'

const safeRead = () => {
  if (typeof window === 'undefined') return []
  try { return JSON.parse(localStorage.getItem(SAVED_KEY) || '[]') } catch { return [] }
}

const safeWrite = (list) => {
  if (typeof window === 'undefined') return
  localStorage.setItem(SAVED_KEY, JSON.stringify(list))
  window.dispatchEvent(new Event('saved:changed'))
}

export const getSaved = () => safeRead()

export const isSaved = (id) => safeRead().some(p => p.id === id)

export const saveProperty = (property) => {
  const list = safeRead()
  if (!list.some(p => p.id === property.id)) {
    list.push(property)
    safeWrite(list)
  }
}

export const removeProperty = (id) => {
  const list = safeRead().filter(p => p.id !== id)
  safeWrite(list)
}

export const toggleProperty = (property) => {
  if (isSaved(property.id)) removeProperty(property.id)
  else saveProperty(property)
}

// Optional: hook for live list in any component/page
import { useEffect, useState } from 'react'
export function useSavedList() {
  const [list, setList] = useState(safeRead())
  useEffect(() => {
    const update = () => setList(safeRead())
    update()
    window.addEventListener('saved:changed', update)
    window.addEventListener('storage', (e) => { if (e.key === SAVED_KEY) update() })
    return () => {
      window.removeEventListener('saved:changed', update)
      window.removeEventListener('storage', (e) => { if (e.key === SAVED_KEY) update() })
    }
  }, [])
  return list
}
