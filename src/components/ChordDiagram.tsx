import type { ChordShape } from '../types'
import { GUITAR_STRING_NAMES, UKULELE_STRING_NAMES } from '../data/chords'

interface Props {
  name: string
  shape: ChordShape
  instrument: 'guitar' | 'ukulele'
  size?: 'sm' | 'md' | 'lg'
}

export default function ChordDiagram({ name, shape, instrument, size = 'md' }: Props) {
  const isGuitar = instrument === 'guitar'
  const numStrings = isGuitar ? 6 : 4
  const stringNames = isGuitar ? GUITAR_STRING_NAMES : UKULELE_STRING_NAMES

  // Dimensions
  const W = size === 'sm' ? 68 : size === 'lg' ? 130 : 100
  const H = size === 'sm' ? 90 : size === 'lg' ? 160 : 125
  const padSide = size === 'sm' ? 10 : size === 'lg' ? 18 : 14
  const padTop  = size === 'sm' ? 28 : size === 'lg' ? 44 : 36
  const padBot  = size === 'sm' ? 8  : size === 'lg' ? 14 : 10
  const nameY   = size === 'sm' ? 10 : size === 'lg' ? 16 : 13
  const markerY = size === 'sm' ? 21 : size === 'lg' ? 32 : 27
  const dotR    = size === 'sm' ? 5  : size === 'lg' ? 8  : 6.5
  const nutH    = size === 'sm' ? 3  : size === 'lg' ? 5  : 4
  const fontSize = size === 'sm' ? 9 : size === 'lg' ? 14 : 11

  const gridW = W - padSide * 2
  const gridH = H - padTop - padBot
  const numFrets = 4
  const stringSpacing = gridW / (numStrings - 1)
  const fretSpacing   = gridH / numFrets

  const stringX = (i: number) => padSide + i * stringSpacing
  const fretY   = (f: number) => padTop + f * fretSpacing   // f=0 is nut line

  const startFret = shape.startFret ?? 1
  const showNut   = startFret === 1

  // Determine visible fret range
  const displayOffset = startFret > 1 ? startFret - 1 : 0

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      width={W}
      height={H}
      aria-label={`${name} chord diagram`}
    >
      {/* Chord name */}
      <text
        x={W / 2}
        y={nameY}
        textAnchor="middle"
        fontSize={fontSize + 1}
        fontWeight="700"
        fill="#93c5fd"
        fontFamily="system-ui, sans-serif"
      >
        {name}
      </text>

      {/* Fret number label if higher position */}
      {!showNut && (
        <text
          x={padSide - 4}
          y={padTop + fretSpacing * 0.6}
          textAnchor="end"
          fontSize={fontSize - 2}
          fill="#94a3b8"
          fontFamily="system-ui, sans-serif"
        >
          {startFret}fr
        </text>
      )}

      {/* Nut (thick bar) or top fret line */}
      <rect
        x={padSide}
        y={padTop}
        width={gridW}
        height={showNut ? nutH : 1}
        rx={showNut ? 1 : 0}
        fill={showNut ? '#e2e8f0' : '#475569'}
      />

      {/* Fret lines */}
      {Array.from({ length: numFrets }, (_, i) => (
        <line
          key={i}
          x1={padSide}
          y1={fretY(i + 1)}
          x2={padSide + gridW}
          y2={fretY(i + 1)}
          stroke="#334155"
          strokeWidth={0.8}
        />
      ))}

      {/* String lines */}
      {Array.from({ length: numStrings }, (_, i) => (
        <line
          key={i}
          x1={stringX(i)}
          y1={padTop}
          x2={stringX(i)}
          y2={padTop + gridH}
          stroke="#475569"
          strokeWidth={isGuitar ? (0.5 + (5 - i) * 0.15) : 0.8}
        />
      ))}

      {/* Barre indicator */}
      {shape.barre && (() => {
        const b = shape.barre
        const barreFret = b.fret - displayOffset
        if (barreFret < 1 || barreFret > numFrets) return null
        const y = fretY(barreFret - 1) + fretSpacing / 2
        const x1 = stringX(b.from)
        const x2 = stringX(b.to)
        return (
          <rect
            x={x1 - dotR}
            y={y - dotR}
            width={x2 - x1 + dotR * 2}
            height={dotR * 2}
            rx={dotR}
            fill="#3b82f6"
            opacity={0.85}
          />
        )
      })()}

      {/* Muted / Open / Fret dots */}
      {shape.frets.map((fret, i) => {
        const x = stringX(i)
        if (fret === -1) {
          // Muted
          return (
            <text
              key={i}
              x={x}
              y={markerY}
              textAnchor="middle"
              fontSize={fontSize}
              fill="#64748b"
              fontFamily="system-ui, sans-serif"
            >
              ×
            </text>
          )
        }
        if (fret === 0) {
          // Open
          return (
            <circle
              key={i}
              cx={x}
              cy={markerY - 2}
              r={dotR - 2}
              fill="none"
              stroke="#60a5fa"
              strokeWidth={1.2}
            />
          )
        }
        // Pressed fret
        const effectiveFret = fret - displayOffset
        if (effectiveFret < 1 || effectiveFret > numFrets) return null
        const y = fretY(effectiveFret - 1) + fretSpacing / 2

        // Skip if covered by barre
        if (shape.barre) {
          const b = shape.barre
          const barreFret = b.fret - displayOffset
          if (barreFret === effectiveFret && i >= b.from && i <= b.to) return null
        }

        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={dotR}
            fill="#3b82f6"
          />
        )
      })}

      {/* String name labels */}
      {stringNames.map((s, i) => (
        <text
          key={i}
          x={stringX(i)}
          y={H - 2}
          textAnchor="middle"
          fontSize={fontSize - 2}
          fill="#475569"
          fontFamily="system-ui, sans-serif"
        >
          {s}
        </text>
      ))}
    </svg>
  )
}

// Determine minimum fret to show (for compact display)
export function getDisplayStartFret(shape: ChordShape): number {
  const pressed = shape.frets.filter(f => f > 0)
  if (!pressed.length) return 1
  return Math.min(...pressed)
}
