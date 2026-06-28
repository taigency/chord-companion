export type Instrument = 'guitar' | 'ukulele'
export type Difficulty = 'beginner' | 'intermediate' | 'advanced'
export type View = 'home' | 'song'

export interface ChordShape {
  frets: number[]        // per string: -1=muted, 0=open, 1+=fret
  startFret?: number     // if not starting at fret 1
  barre?: { fret: number; from: number; to: number }
}

export interface SongSection {
  name: string
  lines: string[]        // "[Am]word word [F]word" format
}

export interface SongTemplate {
  id: string
  title: string
  artist: string
  key: string
  capo?: number
  difficulty: Difficulty
  chords: string[]       // unique chords used in the song
  sections: {
    name: string
    progression: string[]  // chord progression for this section
    bars: number
  }[]
  tags: string[]
  color: string
  builtIn?: SongSection[] // pre-loaded sections (original content only)
}

export interface HistoryEntry {
  id: string
  title: string
  artist: string
  timestamp: number
}
