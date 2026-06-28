const SHARP_NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
const FLAT_NOTES  = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B']

function noteIndex(note: string): number {
  const i = SHARP_NOTES.indexOf(note)
  return i !== -1 ? i : FLAT_NOTES.indexOf(note)
}

export function transposeChord(chord: string, semitones: number): string {
  if (!chord || semitones === 0) return chord
  const rootMatch = chord.match(/^[A-G][#b]?/)
  if (!rootMatch) return chord
  const root = rootMatch[0]
  const modifier = chord.slice(root.length)
  const idx = noteIndex(root)
  if (idx === -1) return chord
  const newIdx = ((idx + semitones) % 12 + 12) % 12
  const newRoot = semitones >= 0 ? SHARP_NOTES[newIdx] : FLAT_NOTES[newIdx]
  return newRoot + modifier
}

export function transposeProgression(chords: string[], semitones: number): string[] {
  return chords.map(c => transposeChord(c, semitones))
}

export function keyName(originalKey: string, semitones: number): string {
  return transposeChord(originalKey, semitones)
}

// Parse "[Am]word word [F]more" into tokens
export interface ChordToken {
  chord?: string
  text: string
}

export function parseLyricsLine(line: string): ChordToken[] {
  const tokens: ChordToken[] = []
  const parts = line.split(/(\[[^\]]+\])/)
  let pendingChord: string | undefined

  for (const part of parts) {
    if (part.startsWith('[') && part.endsWith(']')) {
      pendingChord = part.slice(1, -1)
    } else {
      tokens.push({ chord: pendingChord, text: part })
      pendingChord = undefined
    }
  }
  if (pendingChord !== undefined) {
    tokens.push({ chord: pendingChord, text: '' })
  }
  return tokens
}

// Overlay a chord progression evenly over lyric lines
export function overlayChords(lyricLines: string[], progression: string[]): string[] {
  if (!lyricLines.length || !progression.length) return lyricLines

  const totalLines = lyricLines.length
  const totalChords = progression.length
  const result: string[] = []
  let chordIdx = 0

  lyricLines.forEach((line, lineIdx) => {
    const words = line.trim().split(/\s+/).filter(Boolean)
    if (!words.length) { result.push(line); return }

    // How many chords belong on this line (distributed evenly)
    const chordStart = Math.floor((lineIdx / totalLines) * totalChords)
    const chordEnd   = Math.floor(((lineIdx + 1) / totalLines) * totalChords)
    const chordsHere = Math.max(0, chordEnd - chordStart)

    if (chordsHere === 0) { result.push(line); return }

    // Word positions to insert chords at
    const positions = Array.from({ length: chordsHere }, (_, i) =>
      Math.floor((i / chordsHere) * words.length)
    )

    let annotated = ''
    for (let w = 0; w < words.length; w++) {
      const posIdx = positions.indexOf(w)
      if (posIdx !== -1 && chordIdx < totalChords) {
        annotated += `[${progression[chordIdx++]}]`
      }
      annotated += words[w] + ' '
    }
    result.push(annotated.trim())
  })

  return result
}

// Fetch lyrics from lyrics.ovh API
export async function fetchLyrics(artist: string, title: string): Promise<string | null> {
  try {
    const url = `/lyrics-api/v1/${encodeURIComponent(artist)}/${encodeURIComponent(title)}`
    const res = await fetch(url, { signal: AbortSignal.timeout(8000) })
    if (!res.ok) return null
    const data = await res.json() as { lyrics?: string; error?: string }
    if (data.error || !data.lyrics) return null
    return data.lyrics.trim()
  } catch {
    return null
  }
}

// Split raw lyrics into sections (separated by blank lines)
export function splitLyricsIntoSections(raw: string): string[][] {
  return raw
    .split(/\n\s*\n/)
    .map(block =>
      block
        .split('\n')
        .map(l => l.trim())
        .filter(Boolean)
    )
    .filter(b => b.length > 0)
}
