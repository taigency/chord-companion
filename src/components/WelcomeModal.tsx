import { useState } from 'react'

interface Props {
  existingName?: string
  onSave: (name: string) => void
  onCancel?: () => void
}

export default function WelcomeModal({ existingName, onSave, onCancel }: Props) {
  const [name, setName] = useState(existingName ?? '')
  const isEdit = !!existingName

  const submit = () => {
    const trimmed = name.trim()
    if (trimmed) onSave(trimmed)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-6"
      style={{ background: 'rgba(0,0,0,0.85)' }}
    >
      <div
        className="w-full max-w-sm rounded-2xl p-6"
        style={{ background: '#131824', border: '0.5px solid #334155' }}
      >
        {/* Logo */}
        <div className="text-center mb-5">
          <div className="text-4xl mb-2">🎸</div>
          <h1 className="text-xl font-bold" style={{ color: '#f1f5f9' }}>
            {isEdit ? 'Change your name' : 'Welcome to ChordCompanion'}
          </h1>
          {!isEdit && (
            <p className="text-sm mt-1" style={{ color: '#64748b' }}>
              Learn guitar & ukulele chords — one song at a time
            </p>
          )}
        </div>

        {/* Name input */}
        <div className="mb-4">
          <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: '#475569' }}>
            Your name
          </label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && submit()}
            placeholder="Enter your first name…"
            autoFocus
            maxLength={30}
            className="w-full rounded-xl px-4 py-3 text-base outline-none"
            style={{
              background: '#1e2a3a',
              border: '0.5px solid #334155',
              color: '#f1f5f9',
            }}
          />
          <p className="text-xs mt-2" style={{ color: '#475569' }}>
            Your history and favorites are saved per name on this device.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex gap-2">
          <button
            onClick={submit}
            disabled={!name.trim()}
            className="flex-1 py-3 rounded-xl font-semibold text-sm"
            style={{
              background: name.trim() ? '#1d4ed8' : '#1e2330',
              color: name.trim() ? '#fff' : '#475569',
            }}
          >
            {isEdit ? 'Save name' : 'Start playing 🎵'}
          </button>
          {isEdit && onCancel && (
            <button
              onClick={onCancel}
              className="px-4 py-3 rounded-xl text-sm"
              style={{ background: '#1e2330', color: '#64748b' }}
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
