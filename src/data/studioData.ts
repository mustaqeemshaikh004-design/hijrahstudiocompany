import { FilmChapter, FellowshipTrack, StudioPlatform } from '../types/studio';

export const FILM_CHAPTERS: FilmChapter[] = [
  {
    id: 'genesis',
    label: '01. Genesis',
    pct: 32,
    timeSeconds: 34,
    timestampLabel: '00:34',
    caption:
      'Chapter I — From scattered digital fragments to calm, enduring sanctuaries for sacred knowledge.',
  },
  {
    id: 'academia',
    label: '02. Academia',
    pct: 65,
    timeSeconds: 68,
    timestampLabel: '01:08',
    caption:
      'Chapter II — Classical sanad transmission paired with timezone-aware live virtual halls.',
  },
  {
    id: 'ummah-global',
    label: '03. Ummah Global',
    pct: 100,
    timeSeconds: 105,
    timestampLabel: '01:45',
    caption:
      'Chapter III — Sovereign, waqf-aligned infrastructure serving seekers across 40+ countries.',
  },
];

export const IMPACT_METRICS = [
  {
    value: '100%',
    label: 'Sovereign & Independent',
    description:
      'No predatory capital; built solely on sustainable waqf and mission alignments.',
  },
  {
    value: '01',
    label: 'Flagship Live Platform',
    description:
      'Deen Hijrah Academia — our live sanctuary for classical Islamic scholarship.',
  },
  {
    value: '40+',
    label: 'Countries Reached',
    description:
      'Global seekers and scholars across the UK, USA, Gulf, East Asia, and Africa.',
  },
  {
    value: '∞ Ihsan',
    label: 'Classical Rigor · Modern',
    description:
      'Executing web interfaces that mirror centuries of intellectual craftsmanship.',
  },
];

export const INITIAL_PLATFORMS: StudioPlatform[] = [
  {
    id: 'deen-hijrah-academia',
    name: 'Deen Hijrah Academia',
    url: 'https://deenhijrahacademiaglobal.vercel.app',
    displayUrl: 'deenhijrahacademiaglobal.vercel.app',
    category: 'education',
    kicker: 'Live Flagship Profile · Academia',
    description:
      'A sanctuary of classical Islamic scholarship engineered with immersive real-time classrooms, automated Zoom lecture archives, and global timezone intelligence.',
    statusLabel: 'Production Live · Term Cohorts',
    isFeatured: true,
    features: [
      {
        icon: 'schedule',
        title: '100% Auto-Clocked',
        subtitle: 'Local Timezone Display',
      },
      {
        icon: 'play_circle',
        title: 'Orientation Free',
        subtitle: 'Private Cohorts Gated',
      },
      {
        icon: 'cloud_sync',
        title: 'Zoom Cloud Sync',
        subtitle: 'Protected MP4 Archive',
      },
      {
        icon: 'shield',
        title: 'Moderated Sanctuary',
        subtitle: 'Adab-First Decorum',
      },
    ],
    metadata: [
      { label: 'Founding Director', value: 'Mustaqeem Shaikh' },
      { label: 'Faculty Pedagogy', value: 'Classical Sanad & Term Cohorts' },
      { label: 'Active Portal', value: 'Free Orientation Open' },
      { label: 'Sanad Transmission', value: 'Verified Transcripts' },
    ],
  },
];

export const FELLOWSHIP_TRACKS: FellowshipTrack[] = [
  {
    id: 'track-01',
    trackLabel: 'Track 01',
    cycleLabel: 'Bi-Annual Cycles',
    title: 'Fellowships & Cohorts',
    description:
      'Guided online study tracks, peer critique groups, and mentorship circles hosted through Deen Hijrah Academia. Designed especially for serious seekers and working professionals seeking structured grounding in sacred sciences.',
    footerLabel: 'Mentorship Track',
    icon: 'groups',
    details: {
      duration: '12 Weeks per Term',
      format: 'Live Seminar + Moderated Reading Circles',
      deliverables: [
        'Weekly classical text commentary sessions',
        'Verified completion transcript & cohort mentorship',
        'Direct orientation access via Deen Hijrah Academia',
      ],
    },
  },
  {
    id: 'track-02',
    trackLabel: 'Track 02',
    cycleLabel: 'Public Utility',
    title: 'Open Source & Design',
    description:
      'Freely distributed web design templates, accessible UI components, Arabic typography styles, and architectural boilerplates designed to raise the bar for Muslim educators, institutions, and independent creators globally.',
    footerLabel: 'Public Repositories',
    icon: 'terminal',
    details: {
      duration: 'Continuous Releases',
      format: 'MIT / Open-Source Design Kits',
      deliverables: [
        'Bilingual RTL/LTR Tailwind typography tokens',
        'Zero-noise educational portal starter architectures',
        'Accessible classroom & audio lecture player components',
      ],
    },
  },
  {
    id: 'track-03',
    trackLabel: 'Track 03',
    cycleLabel: 'Press & Prints',
    title: 'Research & Publications',
    description:
      'Annual printed monographs, visual research essays, and symposiums investigating faith, algorithmic ethics, machine intelligence, and civilizational renewal in the post-industrial era.',
    footerLabel: 'Monograph Volume 01',
    icon: 'history_edu',
    details: {
      duration: 'Quarterly Dispatches & Annual Print',
      format: 'Digital Long-Form & Archival Print',
      deliverables: [
        'Monograph essays on Islamic aesthetics & software craft',
        'Symposium transcripts with visiting scholars',
        'Open bibliography & curated primary source indices',
      ],
    },
  },
];

export const MANIFESTO_PILLARS = [
  {
    index: '01. Intentional Craft',
    title: 'Rejecting Vanity Noise',
    description:
      'We reject dark patterns, algorithmic outrage loops, and ephemeral metrics. Every screen is engineered for deep focus, calm contemplation, and intentional study.',
    icon: 'tune',
  },
  {
    index: '02. Open Sanctuary',
    title: 'Unencumbered Access',
    description:
      'Foundational sacred knowledge and essential moral utilities must remain unburdened by coercive subscriptions, artificial paywalls, or restrictive silos.',
    icon: 'door_open',
  },
  {
    index: '03. Built to Endure',
    title: 'Archival Permanence',
    description:
      'We architect digital institutions intended to outlast rapid web trends. Clean semantic standards, minimal dependencies, and rigorous typographic permanence.',
    icon: 'account_balance',
  },
];
