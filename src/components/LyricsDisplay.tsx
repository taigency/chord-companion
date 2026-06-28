import type { SongSection } from '../types'
import { parseLyricsLine, transposeChord } from '../utils/transpose'

interface Props {
  sections: SongSection[]
  transpose: number
  fontSize: number
  onChordTap: (chord: string) => void
}

export default function LyricsDisplay({ sections, transpose, fontSize, onChordTap }: Props) {
  return (
    <div className="pb-24">
      {sections.map((section, si) => (
        <div key={si} className="mb-6 px-4">
          <span className="section-chip">{section.name}</span>
          <div className="lyrics-block" style={{ fontSize }}>
            {section.lines.map((line, li) => (
              <LyricLine key={li} line={line} transpose={transpose} onChordTap={onChordTap} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function LyricLine({
  line,
  transpose,
  onChordTap,
}: {
  line: string
  transpose: number
  onChordTap: (chord: string) => void
}) {
  const tokens = parseLyricsLine(line)
  const hasChords = tokens.some(t => t.chord)

  return (
    <div className="lyric-line" style={{ paddingTop: hasChords ? '1.6em' : '0.1em' }}>
      {tokens.map((token, i) => {
        const displayChord = token.chord ? transposeChord(token.chord, transpose) : undefined
        return (
          <span key={i} className="chord-token">
            {displayChord && (
              <span
                className="chord-label"
                role="button"
                tabIndex={0}
                onClick={() => onChordTap(displayChord)}
                onKeyDown={e => e.key === 'Enter' && onChordTap(displayChord)}
              >
                {displayChord}
              </span>
            )}
            {token.text || (displayChord ? '  ' : '')}
          </span>
        )
      })}
    </div>
  )
}
