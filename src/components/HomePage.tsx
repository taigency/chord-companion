import { useState } from 'react'
import type { SongTemplate, HistoryEntry } from '../types'
import { searchSongs } from '../data/songs'

interface Props {
  history: HistoryEntry[]
  favorites: string[]
  onSelectSong: (song: SongTemplate) => void
  onToggleFavorite: (id: string) => void
}

const DIFFICULTY_COLOR: Record<string, string> = {
  beginner:     '#16a34a',
  intermediate: '#d97706',
  advanced:     '#dc2626',
}

export default function HomePage({ history, favorites, onSelectSong, onToggleFavorite }: Props) {
  const [query, setQuery] = useState('')
  const results = searchSongs(query)

  const recent = history.slice(0, 5)

  return (
    <div className="pt-14 pb-6">
      {/* Search bar */}
      <div className="px-4 py-3">
        <div
          className="flex items-center gap-2 rounded-xl px-4 py-2.5"
          style={{ background: '#1a1f2e', border: '0.5px solid #334155' }}
        >
          <span style={{ color: '#475569', fontSize: 16 }}>🔍</span>
          <input
            type="text"
            placeholder="Search songs or artists…"
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="flex-1 bg-transparent outline-none text-sm"
            style={{ color: '#e2e8f0' }}
            aria-label="Search songs"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              style={{ color: '#64748b', fontSize: 14 }}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Recent history (only when not searching) */}
      {!query && recent.length > 0 && (
        <section className="px-4 mb-4">
          <h2 className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: '#475569' }}>
            Recently played
          </h2>
          <div
            className="rounded-xl overflow-hidden"
            style={{ border: '0.5px solid #1e293b' }}
          >
            {recent.map((entry, i) => (
              <button
                key={entry.id + entry.timestamp}
                onClick={() => {
                  const found = searchSongs('').find(s => s.id === entry.id)
                  if (found) onSelectSong(found)
                }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-left"
                style={{
                  background: i % 2 === 0 ? '#111827' : '#0f1523',
                  borderBottom: i < recent.length - 1 ? '0.5px solid #1e293b' : 'none',
                }}
              >
                <span className="text-lg shrink-0">🎵</span>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate" style={{ color: '#e2e8f0' }}>
                    {entry.title}
                  </div>
                  <div className="text-xs truncate" style={{ color: '#64748b' }}>
                    {entry.artist}
                  </div>
                </div>
                <span className="text-xs shrink-0" style={{ color: '#475569' }}>
                  {timeAgo(entry.timestamp)}
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Song list */}
      <section className="px-4">
        <h2 className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#475569' }}>
          {query ? `Results for "${query}"` : 'All songs'}
        </h2>

        {results.length === 0 ? (
          <div className="text-center py-12" style={{ color: '#475569' }}>
            <div className="text-3xl mb-3">🎵</div>
            <div className="text-sm">No songs found</div>
            <div className="text-xs mt-1">Try a different search term</div>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {results.map(song => (
              <SongCard
                key={song.id}
                song={song}
                isFavorite={favorites.includes(song.id)}
                onSelect={() => onSelectSong(song)}
                onToggleFavorite={() => onToggleFavorite(song.id)}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

function SongCard({
  song,
  isFavorite,
  onSelect,
  onToggleFavorite,
}: {
  song: SongTemplate
  isFavorite: boolean
  onSelect: () => void
  onToggleFavorite: () => void
}) {
  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{
        background: '#111827',
        border: '0.5px solid #1e293b',
        borderLeft: `3px solid ${song.color}`,
      }}
    >
      <button
        className="w-full text-left px-4 pt-3 pb-2"
        onClick={onSelect}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="font-semibold text-sm leading-tight" style={{ color: '#f1f5f9' }}>
              {song.title}
            </div>
            <div className="text-xs mt-0.5" style={{ color: '#64748b' }}>
              {song.artist}
              {song.capo ? ` · Capo ${song.capo}` : ''}
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span
              className="text-xs font-semibold px-2 py-0.5 rounded-full"
              style={{
                background: DIFFICULTY_COLOR[song.difficulty] + '22',
                color: DIFFICULTY_COLOR[song.difficulty],
              }}
            >
              {song.difficulty}
            </span>
            <button
              onClick={e => { e.stopPropagation(); onToggleFavorite() }}
              className="text-base"
              aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              {isFavorite ? '❤️' : '♡'}
            </button>
          </div>
        </div>
        {/* Chord pills */}
        <div className="flex gap-1.5 mt-2 flex-wrap">
          {song.chords.map(c => (
            <span
              key={c}
              className="text-xs font-bold px-1.5 py-0.5 rounded"
              style={{
                background: '#0f2d4a',
                border: '0.5px solid #1d4ed8',
                color: '#93c5fd',
              }}
            >
              {c}
            </span>
          ))}
        </div>
      </button>
    </div>
  )
}

function timeAgo(ts: number): string {
  const diff = Date.now() - ts
  if (diff < 60000) return 'just now'
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`
  return `${Math.floor(diff / 86400000)}d ago`
}
