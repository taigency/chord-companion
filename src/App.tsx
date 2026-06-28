import { useState, useEffect } from 'react'
import type { Instrument, View, SongTemplate, HistoryEntry } from './types'
import Header from './components/Header'
import HomePage from './components/HomePage'
import SongView from './components/SongView'
import WelcomeModal from './components/WelcomeModal'

function loadLS<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key)
    return v ? (JSON.parse(v) as T) : fallback
  } catch {
    return fallback
  }
}

function saveLS(key: string, value: unknown) {
  try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* ignore */ }
}

export default function App() {
  const [userName, setUserName]   = useState<string>(() => loadLS<string>('cc-user-name', ''))
  const [editingName, setEditingName] = useState(false)
  const [view, setView]           = useState<View>('home')
  const [currentSong, setSong]    = useState<SongTemplate | null>(null)
  const [instrument, setInstrument] = useState<Instrument>(
    () => loadLS<Instrument>('cc-instrument', 'guitar'),
  )

  // Per-user storage keys
  const histKey  = userName ? `cc-${userName}-history`   : 'cc-history'
  const favKey   = userName ? `cc-${userName}-favorites` : 'cc-favorites'

  const [history, setHistory]     = useState<HistoryEntry[]>(() => loadLS(histKey, []))
  const [favorites, setFavorites] = useState<string[]>(() => loadLS(favKey, []))

  // Reload user-specific data when name changes
  useEffect(() => {
    setHistory(loadLS(histKey, []))
    setFavorites(loadLS(favKey, []))
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userName])

  useEffect(() => saveLS('cc-instrument', instrument), [instrument])
  useEffect(() => saveLS('cc-user-name',  userName),   [userName])
  useEffect(() => { if (userName) saveLS(histKey, history) },   [histKey, history, userName])
  useEffect(() => { if (userName) saveLS(favKey, favorites) },  [favKey, favorites, userName])

  const saveName = (name: string) => {
    setUserName(name)
    setEditingName(false)
  }

  const openSong = (song: SongTemplate) => {
    setSong(song)
    setView('song')
    window.scrollTo(0, 0)
    setHistory(prev => {
      const entry: HistoryEntry = {
        id: song.id, title: song.title, artist: song.artist, timestamp: Date.now(),
      }
      return [entry, ...prev.filter(e => e.id !== song.id)].slice(0, 30)
    })
  }

  const goHome = () => { setView('home'); setSong(null); window.scrollTo(0, 0) }

  const toggleFavorite = (id: string) =>
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [id, ...prev])

  const toggleInstrument = () =>
    setInstrument(i => (i === 'guitar' ? 'ukulele' : 'guitar'))

  // Show welcome modal if no name set yet
  if (!userName) {
    return <WelcomeModal onSave={saveName} />
  }

  return (
    <div className="min-h-dvh" style={{ background: '#0d1117' }}>
      <Header
        view={view}
        songTitle={currentSong ? `${currentSong.title} · ${currentSong.artist}` : undefined}
        instrument={instrument}
        userName={userName}
        onBack={goHome}
        onToggleInstrument={toggleInstrument}
        onEditName={() => setEditingName(true)}
      />

      {view === 'home' && (
        <HomePage
          history={history}
          favorites={favorites}
          onSelectSong={openSong}
          onToggleFavorite={toggleFavorite}
        />
      )}

      {view === 'song' && currentSong && (
        <SongView
          key={currentSong.id}
          song={currentSong}
          instrument={instrument}
        />
      )}

      {/* Edit name modal */}
      {editingName && (
        <WelcomeModal
          existingName={userName}
          onSave={saveName}
          onCancel={() => setEditingName(false)}
        />
      )}
    </div>
  )
}
