import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { FILM_CHAPTERS } from '../data/studioData';
import { STUDIO_EASE } from './MotionPrimitives';

interface HeroShowcaseProps {
  onNavigate: (sectionId: string) => void;
  introReady: boolean;
}

const TOTAL_SECONDS = 105; // 01:45

function formatSeconds(sec: number): string {
  const clamped = Math.max(0, Math.min(TOTAL_SECONDS, Math.floor(sec)));
  const m = String(Math.floor(clamped / 60)).padStart(2, '0');
  const s = String(clamped % 60).padStart(2, '0');
  return `${m}:${s}`;
}

export function HeroShowcase({ onNavigate, introReady }: HeroShowcaseProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(34);
  const [activeChapterId, setActiveChapterId] = useState<string>('genesis');
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        const next = prev >= TOTAL_SECONDS ? 0 : prev + 1;
        if (next <= 45) {
          setActiveChapterId('genesis');
        } else if (next <= 80) {
          setActiveChapterId('academia');
        } else {
          setActiveChapterId('ummah-global');
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isPlaying]);

  const progressPct = Math.round((elapsedSeconds / TOTAL_SECONDS) * 100);
  const activeChapter =
    FILM_CHAPTERS.find((c) => c.id === activeChapterId) ?? FILM_CHAPTERS[0];

  const handleSelectChapter = (chapterId: string, timeSeconds: number) => {
    setActiveChapterId(chapterId);
    setElapsedSeconds(timeSeconds);
  };

  return (
    <section
      id="top"
      className="w-full relative px-5 md:px-16 pt-10 pb-20 md:pb-24 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto flex flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.55, delay: 0.05, ease: STUDIO_EASE }}
          className="font-mono text-[11px] font-medium text-secondary uppercase tracking-[0.16em] mb-6"
        >
          Architectural Venture Labs · Digital Infrastructure for the Modern Ummah
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.65, delay: 0.12, ease: STUDIO_EASE }}
          className="font-display text-[2.5rem] sm:text-[3.5rem] lg:text-[4.5rem] max-w-4xl text-on-surface tracking-tight leading-[1.08] mb-5 text-balance"
        >
          Purposeful platforms for knowledge, journey, and clarity.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.6, delay: 0.2, ease: STUDIO_EASE }}
          className="text-base sm:text-lg text-on-surface-variant max-w-2xl font-normal leading-relaxed mb-10"
        >
          Hijrah Studio designs, builds, and scales independent digital institutions—bridging
          timeless Islamic scholarship with modern web architecture.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.55, delay: 0.28, ease: STUDIO_EASE }}
          className="flex flex-wrap items-center justify-center gap-4 mb-16"
        >
          <motion.a
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.15, ease: STUDIO_EASE }}
            href="#platforms"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('platforms');
            }}
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-primary text-on-primary rounded-full text-sm font-medium hover:bg-secondary transition-colors shadow-[0_12px_24px_-8px_rgba(0,0,0,0.18)] whitespace-nowrap shrink-0"
          >
            <span>Explore Our Platforms</span>
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              arrow_forward
            </span>
          </motion.a>

          <motion.a
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.15, ease: STUDIO_EASE }}
            href="#philosophy"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('philosophy');
            }}
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-surface-container-lowest text-on-surface rounded-full text-sm font-medium border border-outline-variant/80 hover:bg-surface-container transition-colors shadow-sm whitespace-nowrap shrink-0"
          >
            <span>Read Our Manifesto</span>
            <span
              className="material-symbols-outlined text-base text-on-surface-variant"
              aria-hidden="true"
            >
              menu_book
            </span>
          </motion.a>
        </motion.div>

        {/* HERO VIDEO SHOWCASE FRAME */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.985 }}
          animate={
            introReady
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 24, scale: 0.985 }
          }
          transition={{ duration: 0.75, delay: 0.34, ease: STUDIO_EASE }}
          className="w-full max-w-[1240px] relative rounded-2xl overflow-hidden border border-tertiary-fixed-dim/60 shadow-[0_28px_60px_-15px_rgba(26,28,27,0.16)] group"
        >
          <div className="relative aspect-video w-full overflow-hidden bg-primary-container">
            {!imageFailed ? (
              <img
                src="/src/assets/images/hero_islamic_arches_1795960952978.jpg"
                alt="Hijrah Studio Purpose Film — Modern travertine Islamic arches and courtyard water reflection"
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className={`w-full h-full object-cover transition-transform duration-1000 ease-out ${
                  isPlaying ? 'scale-[1.03]' : 'group-hover:scale-[1.02]'
                }`}
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#1a1c1b] via-[#261a00] to-[#374b3d] flex items-center justify-center">
                <span className="font-display text-2xl text-tertiary-fixed">
                  Hijrah Studio Monograph 01
                </span>
              </div>
            )}

            {/* Measured Contrast Scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d0c]/88 via-[#0b0d0c]/30 to-[#0b0d0c]/15 pointer-events-none" />

            {/* Top Frame Metadata Strip */}
            <div className="absolute top-4 sm:top-6 left-4 sm:left-8 right-4 sm:right-8 flex items-center justify-between pointer-events-none text-xs">
              <span className="px-3 py-1 bg-[#faf9f7]/92 backdrop-blur-md rounded-md border border-[#e3e2e0]/80 text-[#1a1c1b] font-mono text-[11px] uppercase tracking-wider font-semibold shadow-sm">
                Studio Monograph 01
              </span>
              <span className="px-3 py-1 bg-[#0b0d0c]/75 backdrop-blur-md rounded-md text-[#faf9f7] border border-white/15 font-mono text-[11px]">
                4K DCI · Stereo Master
              </span>
            </div>

            {/* Central Play / Pause Trigger & Live Narration Caption */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-4 pb-16">
              <motion.button
                type="button"
                aria-label={isPlaying ? 'Pause Purpose Film' : 'Play Purpose Film'}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                transition={{ duration: 0.16, ease: STUDIO_EASE }}
                onClick={() => setIsPlaying((prev) => !prev)}
                className="relative flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#faf9f7]/95 backdrop-blur-md text-[#1a1c1b] shadow-[0_20px_40px_rgba(0,0,0,0.35)] border border-tertiary-fixed-dim/70 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tertiary-fixed"
              >
                <span
                  className="material-symbols-outlined text-3xl sm:text-4xl text-[#1a1c1b] transition-colors"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  {isPlaying ? 'pause' : 'play_arrow'}
                </span>
              </motion.button>

              <div className="mt-4 px-4 py-1.5 bg-[#0b0d0c]/75 backdrop-blur-sm rounded-full border border-white/15">
                <span className="font-mono text-[11px] text-[#faf9f7] uppercase tracking-widest">
                  {isPlaying
                    ? `Playing ${activeChapter.label} (${formatSeconds(elapsedSeconds)} / 01:45)`
                    : 'Play Purpose Film (01:45)'}
                </span>
              </div>

              <AnimatePresence mode="wait">
                {isPlaying && (
                  <motion.p
                    key={activeChapter.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25, ease: STUDIO_EASE }}
                    className="mt-3 max-w-xl px-4 py-2 rounded-lg bg-[#0b0d0c]/82 backdrop-blur-md text-xs sm:text-sm text-[#faf9f7] border border-white/15"
                  >
                    {activeChapter.caption}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Editorial Chapter Ribbon */}
            <div className="absolute bottom-0 inset-x-0 bg-[#0b0d0c]/88 backdrop-blur-md px-4 sm:px-8 py-3 sm:py-4 border-t border-white/15 flex flex-col gap-2">
              <div
                role="progressbar"
                aria-valuenow={progressPct}
                aria-valuemin={0}
                aria-valuemax={100}
                className="w-full h-[2px] bg-white/20 rounded-full overflow-hidden"
              >
                <div
                  className="h-full bg-tertiary-fixed transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              <div className="flex items-center justify-between gap-4 text-[#faf9f7] pt-1">
                <div className="flex items-center gap-2 text-left min-w-0">
                  <span
                    className="material-symbols-outlined text-tertiary-fixed text-sm hidden sm:inline shrink-0"
                    aria-hidden="true"
                  >
                    movie
                  </span>
                  <span className="text-xs sm:text-sm font-medium tracking-tight truncate">
                    Why We Build — The Hijrah Studio Origin &amp; Purpose Film
                  </span>
                </div>

                <div className="flex items-center gap-4 sm:gap-6 font-mono text-[11px] text-[#e9e8e6] shrink-0">
                  {FILM_CHAPTERS.map((chapter, index) => {
                    const isCurrent = chapter.id === activeChapterId;
                    const responsiveClass =
                      index === 1
                        ? 'hidden sm:inline'
                        : index === 2
                          ? 'hidden md:inline'
                          : '';
                    return (
                      <button
                        key={chapter.id}
                        type="button"
                        onClick={() => handleSelectChapter(chapter.id, chapter.timeSeconds)}
                        className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer hover:text-tertiary-fixed ${responsiveClass} ${
                          isCurrent ? 'text-tertiary-fixed font-medium' : ''
                        }`}
                      >
                        {chapter.label}
                      </button>
                    );
                  })}
                  <span className="text-[#c4c7c4] font-mono tabular-nums whitespace-nowrap">
                    {formatSeconds(elapsedSeconds)} / 01:45
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
