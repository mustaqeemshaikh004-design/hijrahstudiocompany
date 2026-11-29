import { useState } from 'react';

type PortalTab =
  | 'Home'
  | 'Courses'
  | 'Pre-Register'
  | 'Faculty'
  | 'Articles'
  | 'Counseling'
  | 'About'
  | 'Contact';

type LevelFilter = 'All Levels' | 'Beginner' | 'Intermediate' | 'Advanced';

const PORTAL_TABS: PortalTab[] = [
  'Home',
  'Courses',
  'Pre-Register',
  'Faculty',
  'Articles',
  'Counseling',
  'About',
  'Contact',
];

const LEVEL_FILTERS: LevelFilter[] = [
  'All Levels',
  'Beginner',
  'Intermediate',
  'Advanced',
];

const SAMPLE_COHORTS = [
  {
    code: 'NAH-101',
    title: 'Foundations of Classical Nahw (Al-Ajurrumiyyah)',
    level: 'Beginner' as const,
    schedule: 'Saturdays · Auto-Clocked UTC/Local',
    seats: 'Orientation Open',
  },
  {
    code: 'FIQ-204',
    title: 'Usul al-Fiqh & Legal Maxims (Al-Waraqat)',
    level: 'Intermediate' as const,
    schedule: 'Tuesdays · Live Zoom + MP4 Archive',
    seats: 'Term Cohort',
  },
  {
    code: 'HAD-310',
    title: 'Mustalah al-Hadith & Sanad Methodology',
    level: 'Advanced' as const,
    schedule: 'Thursdays · Directed by Mustaqeem Shaikh',
    seats: 'Sanad Track',
  },
];

export function AcademiaPortalPreview() {
  const [activeTab, setActiveTab] = useState<PortalTab>('Home');
  const [searchQuery, setSearchQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('All Levels');
  const [noticeOpen, setNoticeOpen] = useState(false);
  const [studentActionBanner, setStudentActionBanner] = useState<string | null>(null);

  const filteredCohorts = SAMPLE_COHORTS.filter((cohort) => {
    const matchesLevel =
      levelFilter === 'All Levels' || cohort.level === levelFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      cohort.title.toLowerCase().includes(q) ||
      cohort.code.toLowerCase().includes(q) ||
      cohort.level.toLowerCase().includes(q);
    return matchesLevel && matchesSearch;
  });

  return (
    <div className="lg:col-span-8 bg-[#020b0e] p-3 sm:p-5 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-outline-variant/60">
      <div className="w-full rounded-xl overflow-hidden shadow-2xl border border-cyan-900/40 bg-[#030712] text-slate-100 flex flex-col">
        {/* Browser Chrome Bar */}
        <div className="px-4 py-2.5 bg-[#02141a] border-b border-cyan-900/40 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#f87171] inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#fbbf24] inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#34d399] inline-block" />
          </div>

          <div className="flex items-center gap-2 px-3 py-1 bg-[#03090c] rounded-md border border-cyan-900/40 text-cyan-300 max-w-xs sm:max-w-md truncate">
            <span className="material-symbols-outlined text-xs text-cyan-400" aria-hidden="true">
              lock
            </span>
            <span className="truncate font-mono text-[11px]">
              https://deenhijrahacademiaglobal.vercel.app
            </span>
          </div>

          <span className="font-mono text-[10px] text-cyan-400 uppercase font-semibold hidden sm:inline whitespace-nowrap">
            Live Portal
          </span>
        </div>

        {/* Scrollable Interactive Live Portal Frame */}
        <div className="relative w-full max-h-[620px] overflow-y-auto bg-[#030712] text-slate-200">
          {/* Embedded Portal Navigation Bar */}
          <div className="sticky top-0 z-20 w-full bg-[#02181d]/95 backdrop-blur-md border-b border-cyan-900/40 px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 shrink-0">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-400/20 to-teal-500/20 border border-cyan-400/50 flex items-center justify-center text-cyan-300 shadow-[0_0_10px_rgba(6,182,212,0.3)]">
                <span className="material-symbols-outlined text-sm" aria-hidden="true">
                  stars
                </span>
              </div>
              <span className="font-semibold text-sm tracking-tight text-white whitespace-nowrap">
                Deen Hijrah Academia
              </span>
            </div>

            <nav
              aria-label="Embedded Academia portal preview navigation"
              className="hidden xl:flex items-center gap-4 text-xs text-slate-300 font-medium"
            >
              {PORTAL_TABS.map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab);
                      setStudentActionBanner(null);
                    }}
                    className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors cursor-pointer ${
                      isActive
                        ? 'text-cyan-400 font-semibold border-b border-cyan-400'
                        : 'hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setStudentActionBanner(
                    'Student sign-in is hosted on the live production portal at deenhijrahacademiaglobal.vercel.app.'
                  )
                }
                className="text-xs text-slate-300 hover:text-white font-medium px-2 py-1 whitespace-nowrap cursor-pointer"
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() =>
                  setStudentActionBanner(
                    'Orientation enrollment and student account creation open directly in the live portal.'
                  )
                }
                className="px-3 py-1 bg-cyan-400 hover:bg-cyan-300 text-slate-950 rounded-md font-semibold text-xs transition-colors shadow-[0_0_12px_rgba(6,182,212,0.4)] whitespace-nowrap cursor-pointer"
              >
                Get Started
              </button>
            </div>
          </div>

          {/* Interactive Feedback Strip if user interacts with embedded CTA */}
          {studentActionBanner && (
            <div className="px-5 py-2.5 bg-cyan-950/90 border-b border-cyan-500/40 flex items-center justify-between gap-3 text-xs text-cyan-200">
              <span>{studentActionBanner}</span>
              <div className="flex items-center gap-3 shrink-0">
                <a
                  href="https://deenhijrahacademiaglobal.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-300 underline font-semibold whitespace-nowrap"
                >
                  Open Live Site
                </a>
                <button
                  type="button"
                  onClick={() => setStudentActionBanner(null)}
                  className="text-slate-400 hover:text-white cursor-pointer"
                  aria-label="Dismiss notice"
                >
                  ✕
                </button>
              </div>
            </div>
          )}

          {/* Hero Section Inside Embedded Portal */}
          <div className="relative p-5 sm:p-8 overflow-hidden bg-gradient-to-b from-[#02181d] via-[#041217] to-[#030712] border-b border-cyan-950/60">
            <svg
              aria-hidden="true"
              className="absolute right-0 top-0 w-80 h-80 text-cyan-500 opacity-[0.06] pointer-events-none"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 200 200"
            >
              <path
                d="M100 20 C140 60 160 100 160 160 L40 160 C40 100 60 60 100 20 Z"
                strokeWidth="1.5"
              />
              <circle cx="100" cy="90" r="40" strokeWidth="1" />
              <circle cx="100" cy="90" r="60" strokeDasharray="2 4" />
            </svg>

            <p className="text-xs font-medium text-cyan-400 mb-3">
              Live Online Classes · Free Orientation Open
            </p>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight max-w-2xl mb-3">
              Pursue Sacred Knowledge with Rigor &amp; Elegance
            </h3>

            <p className="text-xs sm:text-sm text-slate-300 max-w-xl font-normal leading-relaxed mb-6">
              A sanctuary of classical Islamic scholarship engineered with immersive
              real-time classrooms, automated Zoom lecture archives, and global timezone
              intelligence.
            </p>

            {/* Action Buttons Inside Embedded Portal */}
            <div className="flex flex-wrap items-center gap-2.5 mb-7">
              <button
                type="button"
                onClick={() => setActiveTab('Courses')}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 rounded-lg text-xs font-bold shadow-[0_0_15px_rgba(6,182,212,0.35)] hover:brightness-105 transition cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-sm" aria-hidden="true">
                  menu_book
                </span>
                <span>View Courses ({SAMPLE_COHORTS.length}) →</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setStudentActionBanner(
                    'Create your student profile on the live Deen Hijrah Academia portal to reserve orientation seating.'
                  )
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#082029]/80 border border-cyan-800/50 text-slate-200 hover:border-cyan-500/60 rounded-lg text-xs font-medium transition cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-sm text-cyan-400" aria-hidden="true">
                  person_add
                </span>
                <span>Create Student Account</span>
              </button>

              <button
                type="button"
                onClick={() => setNoticeOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-2 bg-transparent text-slate-300 hover:text-cyan-300 rounded-lg text-xs font-medium transition cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-sm text-cyan-400" aria-hidden="true">
                  push_pin
                </span>
                <span>Notice Pin Board</span>
              </button>
            </div>

            {noticeOpen && (
              <div className="mb-6 p-3.5 rounded-lg bg-[#041d24] border border-cyan-500/40 text-xs text-slate-200">
                <div className="font-semibold text-cyan-300 mb-1">
                  Dean&apos;s Notice Board · Term Orientation
                </div>
                <p className="text-slate-300 leading-relaxed">
                  Public orientation lectures are open ahead of the upcoming term cohorts.
                  All class schedules automatically adjust to your browser timezone.
                </p>
              </div>
            )}

            {/* 4 Core Feature Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
              <div className="p-2.5 rounded-lg bg-[#041d24]/90 border border-cyan-800/40 flex items-center gap-2.5">
                <span className="material-symbols-outlined text-base text-cyan-400" aria-hidden="true">
                  schedule
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="text-[11px] font-bold text-white leading-tight truncate">
                    100% Auto-Clocked
                  </span>
                  <span className="text-[10px] text-slate-400 truncate">
                    Local timezone display
                  </span>
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-[#041d24]/90 border border-cyan-800/40 flex items-center gap-2.5">
                <span className="material-symbols-outlined text-base text-cyan-400" aria-hidden="true">
                  play_circle
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="text-[11px] font-bold text-white leading-tight truncate">
                    Orientation Free
                  </span>
                  <span className="text-[10px] text-slate-400 truncate">
                    Private cohort lectures gated
                  </span>
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-[#041d24]/90 border border-cyan-800/40 flex items-center gap-2.5">
                <span className="material-symbols-outlined text-base text-cyan-400" aria-hidden="true">
                  cloud_sync
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="text-[11px] font-bold text-white leading-tight truncate">
                    Zoom Cloud Sync
                  </span>
                  <span className="text-[10px] text-slate-400 truncate">
                    Protected MP4 archive
                  </span>
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-[#041d24]/90 border border-cyan-800/40 flex items-center gap-2.5">
                <span className="material-symbols-outlined text-base text-cyan-400" aria-hidden="true">
                  shield
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="text-[11px] font-bold text-white leading-tight truncate">
                    Moderated Sanctuary
                  </span>
                  <span className="text-[10px] text-slate-400 truncate">
                    Adab-first community feed
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Academic Curriculum & Search Section */}
          <div className="p-5 sm:p-7 bg-[#030712] border-b border-cyan-950/60">
            <div className="flex flex-col gap-1 mb-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 font-mono">
                Academic Curriculum · {activeTab}
              </span>
              <h4 className="text-xl font-bold text-white tracking-tight">
                Courses Open for Enrollment
              </h4>
              <p className="text-xs text-slate-400 max-w-xl">
                Live interactive cohorts directed by Mustaqeem Shaikh, with free orientation
                lectures and protected cohort archives.
              </p>
            </div>

            {/* Search & Filter Bar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 mb-5">
              <div className="flex-1 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#071922] border border-cyan-900/50 text-xs text-slate-200">
                <span className="material-symbols-outlined text-sm text-cyan-400" aria-hidden="true">
                  search
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search subjects, codes, or keywords..."
                  aria-label="Search Academia courses"
                  className="w-full bg-transparent text-[11px] text-slate-100 placeholder:text-slate-400 focus:outline-none"
                />
                <span className="ml-auto text-[10px] font-mono text-slate-400 tabular-nums whitespace-nowrap">
                  {filteredCohorts.length} of {SAMPLE_COHORTS.length} Cohorts
                </span>
              </div>

              <div className="flex items-center gap-1 text-[10px] overflow-x-auto py-1">
                {LEVEL_FILTERS.map((level) => {
                  const isActive = levelFilter === level;
                  return (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setLevelFilter(level)}
                      className={`px-2.5 py-1 rounded-md font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-cyan-950 text-cyan-300 border border-cyan-700/60'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {level}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Cohort List / Academic Slate Card */}
            {activeTab === 'Courses' || searchQuery || levelFilter !== 'All Levels' ? (
              filteredCohorts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                  {filteredCohorts.map((cohort) => (
                    <div
                      key={cohort.code}
                      className="p-4 rounded-xl bg-[#071922]/90 border border-cyan-800/40 flex flex-col justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center justify-between text-[10px] font-mono text-cyan-400 mb-1.5">
                          <span>{cohort.code}</span>
                          <span>{cohort.level}</span>
                        </div>
                        <h5 className="text-xs font-bold text-white leading-snug mb-1.5">
                          {cohort.title}
                        </h5>
                        <p className="text-[11px] text-slate-400">{cohort.schedule}</p>
                      </div>
                      <a
                        href="https://deenhijrahacademiaglobal.vercel.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] font-semibold text-cyan-300 hover:text-cyan-200 inline-flex items-center gap-1"
                      >
                        <span>{cohort.seats}</span>
                        <span aria-hidden="true">→</span>
                      </a>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-xl bg-[#071922]/70 border border-cyan-900/50 p-5 text-center text-xs text-slate-300 mb-4">
                  No cohorts match &ldquo;{searchQuery}&rdquo; under {levelFilter}.
                </div>
              )
            ) : null}

            {/* Academic Slate Ready Card */}
            <div className="rounded-xl bg-gradient-to-b from-[#08222a] to-[#04141a] border border-cyan-500/30 p-6 flex flex-col items-center text-center shadow-[0_4px_25px_rgba(6,182,212,0.15)] relative overflow-hidden">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center text-cyan-300 mb-3 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                  auto_stories
                </span>
              </div>
              <span className="font-mono text-[10px] tracking-widest uppercase text-cyan-400 font-bold mb-1">
                Academic Slate Ready
              </span>
              <h5 className="text-lg font-bold text-white mb-2">
                Upcoming Cohorts Opening Soon
              </h5>
              <p className="text-xs text-slate-300 max-w-md leading-relaxed mb-4">
                Founding Director Mustaqeem Shaikh is preparing upcoming term cohorts with
                public orientation previews and free enrollment access. Create your student
                account today to stay ready.
              </p>
              <div className="flex items-center gap-2">
                <a
                  href="https://deenhijrahacademiaglobal.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs rounded-md shadow-sm transition-colors whitespace-nowrap"
                >
                  Create Student Account
                </a>
                <a
                  href="https://deenhijrahacademiaglobal.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-cyan-900 text-slate-200 text-xs rounded-md font-medium transition-colors whitespace-nowrap"
                >
                  Sign In
                </a>
              </div>
            </div>
          </div>

          {/* Direct Verification Footer Strip */}
          <div className="p-4 bg-[#020d12] flex flex-wrap items-center justify-between gap-2 border-t border-cyan-900/40 text-xs">
            <span className="font-mono text-[11px] text-slate-300">
              Direct portal preview · https://deenhijrahacademiaglobal.vercel.app
            </span>
            <a
              href="https://deenhijrahacademiaglobal.vercel.app"
              rel="noopener noreferrer"
              target="_blank"
              className="inline-flex items-center gap-1 text-cyan-400 hover:text-cyan-300 font-semibold font-mono text-[11px] whitespace-nowrap"
            >
              <span>Open Live Production Site</span>
              <span className="material-symbols-outlined text-xs" aria-hidden="true">
                open_in_new
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
