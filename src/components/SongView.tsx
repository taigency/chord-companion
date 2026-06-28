import { useState, useEffect, useRef, useCallback, type ReactNode } from 'react'
import type { Instrument, SongTemplate, SongSection } from '../types'
import {
  fetchLyrics,
  splitLyricsIntoSections,
  overlayChords,
  transposeChord,
  keyName,
} from '../utils/transpose'
import { getChord } from '../data/chords'
import LyricsDisplay from './LyricsDisplay'
import ChordDiagram from './ChordDiagram'
import ChordModal from './ChordModal'

interface Props {
  song: SongTemplate
  instrument: Instrument
}

type LoadState = 'idle' | 'loading' | 'done' | 'error'

export default function SongView({ song, instrument }: Props) {
  const [sections, setSections]     = useState<SongSection[]>(song.builtIn ?? [])
  const [loadState, setLoadState]   = useState<LoadState>(song.builtIn ? 'done' : 'idle')
  const [transpose, setTranspose]   = useState(0)
  const [fontSize, setFontSize]     = useState(17)
  const [scrolling, setScrolling]   = useState(false)
  const [scrollSpeed, setScrollSpeed] = useState(30)
  const [activeChord, setActiveChord] = useState<string | null>(null)
  const [manualEntry, setManualEntry] = useState(false)
  const [manualText, setManualText]   = useState('')
  const rafRef = useRef<number | null>(null)

  // Load lyrics when song changes (if no builtIn)
  useEffect(() => {
    if (song.builtIn) {
      setSections(song.builtIn)
      setLoadState('done')
      return
    }
    setSections([])
    setLoadState('loading')
    setManualEntry(false)

    let cancelled = false
    fetchLyrics(song.artist, song.title).then(raw => {
      if (cancelled) return
      if (!raw) { setLoadState('error'); return }

      const rawBlocks = splitLyricsIntoSections(raw)
      const built: SongSection[] = rawBlocks.map((lines, i) => {
        const template = song.sections[i % song.sections.length]
        const annotated = overlayChords(lines, template.progression)
        return { name: template.name, lines: annotated }
      })

      setSections(built)
      setLoadState('done')
    })

    return () => { cancelled = true }
  }, [song])

  // Reset transpose on song change
  useEffect(() => { setTranspose(0) }, [song.id])

  // Auto-scroll with rAF
  const startScroll = useCallback(() => {
    const tick = () => {
      window.scrollBy(0, scrollSpeed / 60)
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
  }, [scrollSpeed])

  const stopScroll = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
  }, [])

  useEffect(() => {
    if (scrolling) startScroll(); else stopScroll()
    return stopScroll
  }, [scrolling, startScroll, stopScroll])

  // Unique transposed chords for the diagram strip
  const allChords = Array.from(new Set(song.chords)).map(c => transposeChord(c, transpose))

  const currentKey = keyName(song.key, transpose)

  // Apply manual lyrics
  const applyManual = () => {
    const lines = manualText.split('\n')
    const built: SongSection[] = [{ name: 'Song', lines }]
    setSections(built)
    setLoadState('done')
    setManualEntry(false)
  }

  return (
    <div className="pt-14 pb-28">
      {/* Song meta */}
      <div className="px-4 py-3 border-b" style={{ borderColor: '#1e293b' }}>
        <div className="text-lg font-bold" style={{ color: '#f1f5f9' }}>{song.title}</div>
        <div className="text-sm" style={{ color: '#64748b' }}>
          {song.artist}
          {song.capo ? ` · Capo fret ${song.capo}` : ''}
          {` · Key: ${currentKey}`}
        </div>
      </div>

      {/* Controls row */}
      <div
        className="flex items-center gap-2 px-4 py-2.5 overflow-x-auto"
        style={{ borderBottom: '0.5px solid #1e293b' }}
      >
        {/* Transpose */}
        <div
          className="flex items-center gap-1 rounded-lg px-1.5 py-1 shrink-0"
          style={{ background: '#1a2030', border: '0.5px solid #334155' }}
        >
          <CtlBtn onClick={() => setTranspose(t => ((t - 1 + 12) % 12))}>−</CtlBtn>
          <span className="text-xs font-bold px-1 min-w-[56px] text-center" style={{ color: '#60a5fa' }}>
            {currentKey}
          </span>
          <CtlBtn onClick={() => setTranspose(t => (t + 1) % 12)}>+</CtlBtn>
        </div>

        {/* Font size */}
        <div
          className="flex items-center gap-1 rounded-lg px-1.5 py-1 shrink-0"
          style={{ background: '#1a2030', border: '0.5px solid #334155' }}
        >
          <CtlBtn onClick={() => setFontSize(s => Math.max(12, s - 1))}>A−</CtlBtn>
          <span className="text-xs px-1" style={{ color: '#94a3b8' }}>{fontSize}</span>
          <CtlBtn onClick={() => setFontSize(s => Math.min(26, s + 1))}>A+</CtlBtn>
        </div>

        {/* Auto-scroll */}
        <button
          onClick={() => setScrolling(s => !s)}
          className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold shrink-0"
          style={{
            background: scrolling ? '#1d4ed8' : '#1a2030',
            border: `0.5px solid ${scrolling ? '#3b82f6' : '#334155'}`,
            color: scrolling ? '#fff' : '#94a3b8',
          }}
        >
          {scrolling ? '⏸ Stop' : '▶ Scroll'}
        </button>

        {/* Scroll speed (only when scrolling) */}
        {scrolling && (
          <div className="flex items-center gap-1 shrink-0">
            <CtlBtn onClick={() => setScrollSpeed(s => Math.max(8, s - 8))}>−</CtlBtn>
            <span className="text-xs" style={{ color: '#64748b' }}>{scrollSpeed}</span>
            <CtlBtn onClick={() => setScrollSpeed(s => Math.min(100, s + 8))}>+</CtlBtn>
          </div>
        )}
      </div>

      {/* Lyrics area */}
      {loadState === 'loading' && (
        <div className="flex flex-col items-center justify-center py-16 gap-4">
          <div className="text-3xl animate-spin" style={{ animationDuration: '1.5s' }}>🎵</div>
          <p className="text-sm" style={{ color: '#64748b' }}>Loading lyrics…</p>
        </div>
      )}

      {loadState === 'error' && !manualEntry && (
        <div className="flex flex-col items-center justify-center py-12 px-8 gap-4 text-center">
          <div className="text-3xl">😕</div>
          <p className="text-sm font-medium" style={{ color: '#94a3b8' }}>
            Couldn't load lyrics for this song
          </p>
          <p className="text-xs" style={{ color: '#475569' }}>
            Paste your own chords + lyrics below using the [Chord] format
          </p>
          <button
            onClick={() => setManualEntry(true)}
            className="px-4 py-2 rounded-lg text-sm font-semibold"
            style={{ background: '#1d4ed8', color: '#fff' }}
          >
            Enter lyrics manually
          </button>
          {/* Chord progression reference */}
          <div className="w-full mt-4 rounded-xl p-4" style={{ background: '#111827', border: '0.5px solid #1e293b' }}>
            <p className="text-xs font-semibold mb-2" style={{ color: '#475569' }}>Chord progression</p>
            {song.sections.map((s, i) => (
              <div key={i} className="flex gap-2 text-xs mb-1">
                <span style={{ color: '#475569', minWidth: 80 }}>{s.name}:</span>
                <span style={{ color: '#93c5fd' }}>
                  {s.progression.map(c => transposeChord(c, transpose)).join(' · ')}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {manualEntry && (
        <div className="px-4 py-4">
          <p className="text-xs mb-2" style={{ color: '#64748b' }}>
            Format: [Am]When the [F]days are cold — paste each line
          </p>
          <textarea
            className="w-full rounded-xl p-3 text-sm font-mono outline-none"
            style={{
              background: '#111827',
              border: '0.5px solid #334155',
              color: '#e2e8f0',
              minHeight: 200,
              resize: 'vertical',
            }}
            value={manualText}
            onChange={e => setManualText(e.target.value)}
            placeholder={'[Am]When the [F]days are cold\n[C]And the [G]cards all fold'}
            spellCheck={false}
          />
          <div className="flex gap-2 mt-2">
            <button
              onClick={applyManual}
              disabled={!manualText.trim()}
              className="flex-1 py-2 rounded-lg text-sm font-semibold"
              style={{
                background: manualText.trim() ? '#1d4ed8' : '#1e2330',
                color: manualText.trim() ? '#fff' : '#475569',
              }}
            >
              Show song
            </button>
            <button
              onClick={() => { setManualEntry(false); setLoadState('error') }}
              className="px-4 py-2 rounded-lg text-sm"
              style={{ background: '#1e2330', color: '#64748b' }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {loadState === 'done' && sections.length > 0 && (
        <div className="mt-2">
          <LyricsDisplay
            sections={sections}
            transpose={transpose}
            fontSize={fontSize}
            onChordTap={setActiveChord}
          />
        </div>
      )}

      {/* Fixed chord diagram strip */}
      <div
        className="fixed bottom-0 left-0 right-0 z-30"
        style={{
          background: '#0d1117',
          borderTop: '0.5px solid #1e293b',
          paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        }}
      >
        <div className="flex gap-4 overflow-x-auto px-4 py-2.5 items-start">
          {allChords.map(chord => {
            const shape = getChord(chord, instrument)
            return shape ? (
              <button
                key={chord}
                onClick={() => setActiveChord(chord)}
                className="flex flex-col items-center shrink-0"
              >
                <ChordDiagram name={chord} shape={shape} instrument={instrument} size="sm" />
              </button>
            ) : (
              <div
                key={chord}
                className="shrink-0 flex flex-col items-center justify-center gap-1"
                style={{ width: 44, height: 70 }}
              >
                <span className="text-xs font-bold" style={{ color: '#60a5fa' }}>{chord}</span>
                <span className="text-xs" style={{ color: '#334155' }}>?</span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Chord modal */}
      {activeChord && (
        <ChordModal
          chordName={activeChord}
          instrument={instrument}
          onClose={() => setActiveChord(null)}
        />
      )}
    </div>
  )
}

function CtlBtn({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button
      onClick={onClick}
      className="w-7 h-7 flex items-center justify-center rounded text-xs font-bold"
      style={{ background: '#2a3245', color: '#e2e8f0' }}
    >
      {children}
    </button>
  )
}
