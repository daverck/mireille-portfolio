export type PoemTheme = 'brume' | 'resilience' | 'mots' | 'voix';

export interface Poem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  theme: PoemTheme;
  themeLabel: string;
  excerpt: string;
  sourceNote: string;
  stanzas: string[][];
  soundCloudUrl?: string;
  rcfEpisodeId?: string;
  videoUrl?: string;
}

export interface RcfEpisode {
  id: string;
  title: string;
  date: string;
  duration: string;
  introSec?: number;
  outroSec?: number;
  url: string;
  embedUrl: string;
  transcript: string;
}

export interface TimedSegment {
  label: string;
  shortLabel?: string;
  timeLabel: string;
  startSec: number;
  endSec: number;
  text: string;
}

export interface SoundCloudTrack {
  title: string;
  duration: string;
  year: string;
  url: string;
  transcript?: string;
  intro?: string;
  segments?: TimedSegment[];
}

export interface RadioPanikShow {
  title: string;
  duration: string;
  year: string;
  url: string;
  intro: string;
  segments: TimedSegment[];
}

export interface UpcomingEvent {
  id: string;
  badge: string;
  dateLabel: string;
  startIso: string;
  endIso: string;
  title: string;
  subtitle?: string;
  summary: string;
  highlight?: string;
  place: string;
  contactEmail?: string;
  url?: string;
  urlLabel?: string;
}
