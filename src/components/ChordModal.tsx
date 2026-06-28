import { useEffect } from 'react'
import type { Instrument } from '../types'
import { getChord } from '../data/chords'
import ChordDiagram from './ChordDiagram'

interface Props {
  chordName: string
  instrument: Instrument
  onClose: () => void
}

export default function ChordModal({ chordName, instrument, onClose }: Props) {
  const shape = getChord(chordName, instrument)
  const otherInstrument: Instrument = instrument === 'guitar' ? 'ukulele' : 'guitar'
  const otherShape = getChord(chordName, otherInstrument)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-end"
      style={{ background: 'rgba(0,0,0,0.7)' }}
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div
        className="w-full rounded-t-2xl"
        style={{ background: '#151c2c', borderTop: '0.5px solid #334155' }}
      >
        {/* Handle bar */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 rounded-full" style={{ background: '#334155' }} />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-5 pb-3 pt-1">
          <span className="text-xl font-bold" style={{ color: '#93c5fd' }}>{chordName}</span>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full text-sm"
            style={{ background: '#1e2a3a', color: '#94a3b8' }}
          >
            ✕
          </button>
        </div>

        {/* Diagrams */}
        <div className="flex justify-around items-start px-4 pb-6 pt-2">
          {/* Current instrument */}
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#60a5fa' }}>
              {instrument}
            </span>
            {shape ? (
              <ChordDiagram name={chordName} shape={shape} instrument={instrument} size="lg" />
            ) : (
              <div className="text-center py-8 text-sm" style={{ color: '#64748b' }}>
                Diagram not available
              </div>
            )}
          </div>

          {/* Divider */}
          <div className="w-px self-stretch mx-2" style={{ background: '#1e293b' }} />

          {/* Other instrument (comparison) */}
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#94a3b8' }}>
              {otherInstrument}
            </span>
            {otherShape ? (
              <ChordDiagram name={chordName} shape={otherShape} instrument={otherInstrument} size="lg" />
            ) : (
              <div className="text-center py-8 text-sm" style={{ color: '#64748b' }}>
                Diagram not available
              </div>
            )}
          </div>
        </div>

        {/* Tip */}
        <div className="px-5 pb-5">
          <p className="text-xs text-center" style={{ color: '#475569' }}>
            Tap anywhere outside to close
          </p>
        </div>
      </div>
    </div>
  )
}
