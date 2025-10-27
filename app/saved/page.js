// app/saved/page.js
'use client'
import Header from '@/components/Header'
import PropertyCard from '@/components/PropertyCard'
import { useSavedList, removeProperty, SAVED_KEY } from '@/lib/savedStore'
import '@/styles/saved-page.css'

export default function SavedPage() {
  const saved = useSavedList()

  const clearAll = () => {
    if (typeof window === 'undefined') return
    localStorage.removeItem(SAVED_KEY)
    window.dispatchEvent(new Event('saved:changed'))
  }

  return (
    <div className="saved-page">
      <Header />

      <div className="saved-wrap">
        <div className="saved-head">
          <h1>Saved properties ({saved.length})</h1>
          {saved.length > 0 && (
            <button className="saved-clear" onClick={clearAll}>Clear all</button>
          )}
        </div>

        {saved.length === 0 ? (
          <div className="saved-empty">
            <div className="emoji">💾</div>
            <h3>No saved properties</h3>
            <p>Tap the heart on any property to save it here</p>
          </div>
        ) : (
          <div className="saved-grid">
            {saved.map((p) => (
              <div key={p.id} className="saved-item">
                <PropertyCard property={p} />
                <button className="saved-remove" onClick={() => removeProperty(p.id)}>
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
