import type { SongTemplate, SongSection } from '../types'

// Original demo content — not a reproduction of any copyrighted song
const DEMO_BUILT_IN: SongSection[] = [
  {
    name: 'Verse',
    lines: [
      "[Am]Open the [F]songbook, let's [C]start to [G]play",
      '[Am]Four simple [F]chords to [C]light your [G]way',
      '[Am]Fingers on [F]frets, your [C]first steps [G]today',
      "[Am]ChordCompanion [F]shows you the [C]way[G]",
    ],
  },
  {
    name: 'Chorus',
    lines: [
      '[C]Strum and [G]sing, let the [Am]music [F]ring',
      '[C]Every [G]chord a [Am]new begin[F]ning',
      '[C]Guitar or [G]uke, it\'s the [Am]same old [F]thing',
      '[C]Play the song, just [G]keep [Am]strumming[F]',
    ],
  },
  {
    name: 'Bridge',
    lines: [
      '[F]Am — [C]F — [G]C — [Am]G',
      '[F]Four chords, that\'s [C]all you [G]need to [Am]know',
      '[F]Keep on [C]practicing [G]and you will [Am]grow',
    ],
  },
]

export const SONGS: SongTemplate[] = [
  {
    id: 'demo-four-chords',
    title: 'Four Chord Song (Demo)',
    artist: 'ChordCompanion',
    key: 'Am',
    difficulty: 'beginner',
    chords: ['Am', 'F', 'C', 'G'],
    sections: [
      { name: 'Verse',  progression: ['Am', 'F', 'C', 'G'], bars: 8 },
      { name: 'Chorus', progression: ['C', 'G', 'Am', 'F'], bars: 8 },
      { name: 'Bridge', progression: ['F', 'C', 'G', 'Am'], bars: 4 },
    ],
    tags: ['demo', 'beginner'],
    color: '#7c3aed',
    builtIn: DEMO_BUILT_IN,
  },
  {
    id: 'demons-imagine-dragons',
    title: 'Demons',
    artist: 'Imagine Dragons',
    key: 'Am',
    difficulty: 'beginner',
    chords: ['Am', 'F', 'C', 'G'],
    sections: [
      { name: 'Verse',       progression: ['Am', 'F', 'C', 'G'], bars: 8 },
      { name: 'Pre-Chorus',  progression: ['Am', 'F', 'C', 'G'], bars: 4 },
      { name: 'Chorus',      progression: ['C', 'G', 'Am', 'F'], bars: 8 },
      { name: 'Verse 2',     progression: ['Am', 'F', 'C', 'G'], bars: 8 },
      { name: 'Bridge',      progression: ['Am', 'F', 'C', 'G'], bars: 8 },
      { name: 'Chorus (out)', progression: ['C', 'G', 'Am', 'F'], bars: 8 },
    ],
    tags: ['rock', 'pop', 'beginner'],
    color: '#dc2626',
  },
  {
    id: 'let-her-go-passenger',
    title: 'Let Her Go',
    artist: 'Passenger',
    key: 'G',
    capo: 2,
    difficulty: 'beginner',
    chords: ['G', 'D', 'Em', 'C'],
    sections: [
      { name: 'Verse',   progression: ['G', 'D', 'Em', 'C'], bars: 8 },
      { name: 'Chorus',  progression: ['G', 'D', 'Em', 'C'], bars: 8 },
      { name: 'Outro',   progression: ['G', 'D', 'Em', 'C'], bars: 4 },
    ],
    tags: ['folk', 'pop', 'beginner'],
    color: '#d97706',
  },
  {
    id: 'country-roads-denver',
    title: 'Take Me Home, Country Roads',
    artist: 'John Denver',
    key: 'G',
    difficulty: 'beginner',
    chords: ['G', 'D', 'Em', 'C'],
    sections: [
      { name: 'Verse',   progression: ['G', 'D', 'Em', 'C', 'G'], bars: 8 },
      { name: 'Chorus',  progression: ['G', 'D', 'C', 'G'], bars: 8 },
      { name: 'Bridge',  progression: ['Em', 'D', 'G', 'C', 'G', 'D'], bars: 4 },
    ],
    tags: ['country', 'folk', 'beginner'],
    color: '#16a34a',
  },
  {
    id: 'stand-by-me-ben-e-king',
    title: 'Stand By Me',
    artist: 'Ben E. King',
    key: 'G',
    difficulty: 'beginner',
    chords: ['G', 'Em', 'C', 'D'],
    sections: [
      { name: 'Verse',   progression: ['G', 'Em', 'C', 'D', 'G'], bars: 8 },
      { name: 'Chorus',  progression: ['G', 'Em', 'C', 'D'], bars: 8 },
    ],
    tags: ['soul', 'classic', 'beginner'],
    color: '#0891b2',
  },
  {
    id: 'knockin-heaven-door-dylan',
    title: "Knockin' on Heaven's Door",
    artist: 'Bob Dylan',
    key: 'G',
    difficulty: 'beginner',
    chords: ['G', 'D', 'Am', 'C'],
    sections: [
      { name: 'Verse',  progression: ['G', 'D', 'Am', 'G', 'D', 'C'], bars: 8 },
      { name: 'Chorus', progression: ['G', 'D', 'Am', 'G', 'D', 'C'], bars: 8 },
    ],
    tags: ['rock', 'folk', 'beginner'],
    color: '#9333ea',
  },
  {
    id: 'brown-eyed-girl-van-morrison',
    title: 'Brown Eyed Girl',
    artist: 'Van Morrison',
    key: 'G',
    difficulty: 'beginner',
    chords: ['G', 'C', 'D', 'Em'],
    sections: [
      { name: 'Verse',   progression: ['G', 'C', 'G', 'D'], bars: 8 },
      { name: 'Chorus',  progression: ['C', 'D', 'G', 'Em', 'C', 'D', 'G'], bars: 8 },
    ],
    tags: ['rock', 'classic', 'beginner'],
    color: '#b45309',
  },
  {
    id: 'wonderwall-oasis',
    title: 'Wonderwall',
    artist: 'Oasis',
    key: 'Am',
    capo: 2,
    difficulty: 'intermediate',
    chords: ['Em7', 'G', 'Dsus4', 'A7sus4', 'Cadd9'],
    sections: [
      { name: 'Verse',      progression: ['Em7', 'G', 'Dsus4', 'A7sus4'], bars: 8 },
      { name: 'Pre-Chorus', progression: ['Cadd9', 'Em7', 'G', 'Em7'], bars: 4 },
      { name: 'Chorus',     progression: ['Cadd9', 'Em7', 'G', 'Dsus4', 'Cadd9'], bars: 8 },
    ],
    tags: ['rock', 'britpop', 'intermediate'],
    color: '#475569',
  },
]

export function searchSongs(query: string): SongTemplate[] {
  const q = query.toLowerCase().trim()
  if (!q) return SONGS
  return SONGS.filter(
    s =>
      s.title.toLowerCase().includes(q) ||
      s.artist.toLowerCase().includes(q) ||
      s.tags.some(t => t.includes(q)),
  )
}
