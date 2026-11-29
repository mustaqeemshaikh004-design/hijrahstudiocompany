export type PlatformCategory = 'all' | 'education' | 'media' | 'tools';

export interface PlatformFeature {
  icon: string;
  title: string;
  subtitle: string;
}

export interface PlatformMeta {
  label: string;
  value: string;
}

export interface StudioPlatform {
  id: string;
  name: string;
  url: string;
  displayUrl: string;
  category: Exclude<PlatformCategory, 'all'>;
  kicker: string;
  description: string;
  statusLabel: string;
  isFeatured?: boolean;
  features?: PlatformFeature[];
  metadata?: PlatformMeta[];
}

export interface FilmChapter {
  id: string;
  label: string;
  pct: number;
  timeSeconds: number;
  timestampLabel: string;
  caption: string;
}

export interface FellowshipTrack {
  id: string;
  trackLabel: string;
  cycleLabel: string;
  title: string;
  description: string;
  footerLabel: string;
  icon: string;
  details: {
    duration: string;
    format: string;
    deliverables: string[];
  };
}
