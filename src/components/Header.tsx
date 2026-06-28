import type { Instrument, View } from '../types'

interface Props {
  view: View
  songTitle?: string
  instrument: Instrument
  userName: string
  onBack: () => void
  onToggleInstrument: () => void
  onEditName: () => void
}

export default function Header({
  view, songTitle, instrument, userName, onBack, onToggleInstrument, onEditName,
}: Props) {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 flex items-center gap-2 px-3 py-2"
      style={{ background: '#0d1117', borderBottom: '0.5px solid #1e293b', minHeight: 52 }}
    >
      {view === 'song' ? (
        <button
          onClick={onBack}
          className="flex items-center justify-center rounded-lg mr-1 shrink-0"
          style={{ width: 36, height: 36, background: '#1e2330', color: '#60a5fa' }}
          aria-label="Back"
        >
          ←
        </button>
      ) : (
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="text-lg">🎸</span>
          <span className="font-bold text-sm" style={{ color: '#f1f5f9' }}>ChordCompanion</span>
        </div>
      )}

      {/* Center — song title or user greeting */}
      <div className="flex-1 min-w-0">
        {view === 'song' && songTitle ? (
          <span className="block font-semibold truncate text-sm" style={{ color: '#e2e8f0' }}>
            {songTitle}
          </span>
        ) : (
          <button
            onClick={onEditName}
            className="flex items-center gap-1 rounded-lg px-2 py-1 text-left"
            style={{ background: 'transparent' }}
            title="Tap to change name"
          >
            <span className="text-xs" style={{ color: '#475569' }}>👤</span>
            <span className="text-sm font-semibold truncate max-w-[120px]" style={{ color: '#94a3b8' }}>
              {userName}
            </span>
            <span className="text-xs" style={{ color: '#334155' }}>✏️</span>
          </button>
        )}
      </div>

      {/* Instrument toggle */}
      <button
        onClick={onToggleInstrument}
        className="flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold shrink-0"
        style={{
          background: '#1a2744',
          border: '0.5px solid #3b82f6',
          color: '#60a5fa',
          minWidth: 72,
        }}
        aria-label={`Switch to ${instrument === 'guitar' ? 'ukulele' : 'guitar'}`}
      >
        <span>{instrument === 'guitar' ? '🎸' : '🪗'}</span>
        {instrument === 'guitar' ? 'Guitar' : 'Ukulele'}
      </button>
    </header>
  )
}
