import type { ChordShape } from '../types'

// Guitar: strings indexed 0-5 as E A D G B e (low to high)
// Ukulele: strings indexed 0-3 as G C E A (standard GCEA)
// Values: -1=muted, 0=open, 1+=fret number

interface ChordEntry {
  guitar: ChordShape
  ukulele: ChordShape
}

export const CHORD_LIBRARY: Record<string, ChordEntry> = {
  C: {
    guitar:  { frets: [-1, 3, 2, 0, 1, 0] },
    ukulele: { frets: [0, 0, 0, 3] },
  },
  G: {
    guitar:  { frets: [3, 2, 0, 0, 0, 3] },
    ukulele: { frets: [0, 2, 3, 2] },
  },
  D: {
    guitar:  { frets: [-1, -1, 0, 2, 3, 2] },
    ukulele: { frets: [2, 2, 2, 0] },
  },
  A: {
    guitar:  { frets: [-1, 0, 2, 2, 2, 0] },
    ukulele: { frets: [2, 1, 0, 0] },
  },
  E: {
    guitar:  { frets: [0, 2, 2, 1, 0, 0] },
    ukulele: { frets: [4, 4, 4, 2] },
  },
  Am: {
    guitar:  { frets: [-1, 0, 2, 2, 1, 0] },
    ukulele: { frets: [2, 0, 0, 0] },
  },
  Em: {
    guitar:  { frets: [0, 2, 2, 0, 0, 0] },
    ukulele: { frets: [0, 4, 3, 2] },
  },
  Dm: {
    guitar:  { frets: [-1, -1, 0, 2, 3, 1] },
    ukulele: { frets: [2, 2, 1, 0] },
  },
  F: {
    guitar:  { frets: [1, 1, 2, 3, 3, 1], barre: { fret: 1, from: 0, to: 5 } },
    ukulele: { frets: [2, 0, 1, 0] },
  },
  Bm: {
    guitar:  { frets: [-1, 2, 4, 4, 3, 2], barre: { fret: 2, from: 1, to: 5 } },
    ukulele: { frets: [4, 2, 2, 2], barre: { fret: 2, from: 1, to: 3 } },
  },
  B7: {
    guitar:  { frets: [-1, 2, 1, 2, 0, 2] },
    ukulele: { frets: [2, 3, 2, 2] },
  },
  G7: {
    guitar:  { frets: [3, 2, 0, 0, 0, 1] },
    ukulele: { frets: [0, 2, 1, 2] },
  },
  C7: {
    guitar:  { frets: [-1, 3, 2, 3, 1, 0] },
    ukulele: { frets: [0, 0, 0, 1] },
  },
  D7: {
    guitar:  { frets: [-1, -1, 0, 2, 1, 2] },
    ukulele: { frets: [2, 2, 2, 3] },
  },
  A7: {
    guitar:  { frets: [-1, 0, 2, 0, 2, 0] },
    ukulele: { frets: [0, 1, 0, 0] },
  },
  E7: {
    guitar:  { frets: [0, 2, 0, 1, 0, 0] },
    ukulele: { frets: [1, 2, 0, 2] },
  },
  Fmaj7: {
    guitar:  { frets: [-1, -1, 3, 2, 1, 0] },
    ukulele: { frets: [2, 4, 1, 0] },
  },
  Cadd9: {
    guitar:  { frets: [-1, 3, 2, 0, 3, 3] },
    ukulele: { frets: [0, 2, 0, 3] },
  },
  Dsus2: {
    guitar:  { frets: [-1, -1, 0, 2, 3, 0] },
    ukulele: { frets: [2, 2, 0, 0] },
  },
  Dsus4: {
    guitar:  { frets: [-1, -1, 0, 2, 3, 3] },
    ukulele: { frets: [0, 2, 3, 0] },
  },
}

export function getChord(name: string, instrument: 'guitar' | 'ukulele'): ChordShape | null {
  const root = name.match(/^[A-G][#b]?/)?.[0] ?? ''
  const suffix = name.slice(root.length)

  if (CHORD_LIBRARY[name]) return CHORD_LIBRARY[name][instrument]

  // Try common enharmonic aliases
  const aliases: Record<string, string> = {
    'Db': 'C#', 'Eb': 'D#', 'Gb': 'F#', 'Ab': 'G#', 'Bb': 'A#',
    'C#': 'Db', 'D#': 'Eb', 'F#': 'Gb', 'G#': 'Ab', 'A#': 'Bb',
  }
  const aliasRoot = aliases[root]
  if (aliasRoot) {
    const aliasName = aliasRoot + suffix
    if (CHORD_LIBRARY[aliasName]) return CHORD_LIBRARY[aliasName][instrument]
  }

  // Try without modifier (fallback to major)
  if (suffix && CHORD_LIBRARY[root]) return CHORD_LIBRARY[root][instrument]

  return null
}

export const GUITAR_STRING_NAMES = ['E', 'A', 'D', 'G', 'B', 'e']
export const UKULELE_STRING_NAMES = ['G', 'C', 'E', 'A']
