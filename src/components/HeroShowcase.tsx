import { RotateCcw, Upload, Volume2, VolumeX } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChangeEvent,
  DragEvent,
  KeyboardEvent,
  MouseEvent,
  useEffect,
  useRef,
  useState,
} from 'react';
import { FILM_CHAPTERS } from '../data/studioData';
import {
  clearHomepageVideo,
  loadHomepageVideo,
  saveHomepageVideo,
} from '../utils/videoStorage';
import { STUDIO_EASE } from './MotionPrimitives';

interface HeroShowcaseProps {
  onNavigate: (sectionId: string) => void;
  introReady: boolean;
  isFounder: boolean;
}

const DEFAULT_DURATION_SECONDS = 105; // 01:45

function formatSeconds(sec: number): string {
  const safe = Number.isFinite(sec) ? Math.max(0, Math.floor(sec)) : 0;
  const m = String(Math.floor(safe / 60)).padStart(2, '0');
  const s = String(safe % 60).padStart(2, '0');
  return `${m}:${s}`;
}

export function HeroShowcase({ onNavigate, introReady, isFounder }: HeroShowcaseProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(34);
  const [totalDuration, setTotalDuration] = useState(DEFAULT_DURATION_SECONDS);
  const [activeChapterId, setActiveChapterId] = useState<string>('genesis');
  const [imageFailed, setImageFailed] = useState(false);

  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [videoFileName, setVideoFileName] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);

  // Load persisted homepage video from IndexedDB on mount
  useEffect(() => {
    let active = true;
    loadHomepageVideo().then((record) => {
      if (!active || !record) return;
      const url = URL.createObjectURL(record.blob);
      objectUrlRef.current = url;
      setVideoUrl(url);
      setVideoFileName(record.fileName);
      setElapsedSeconds(0);
    });

    return () => {
      active = false;
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
    };
  }, []);

  // Simulated timer when playing the default Studio Monograph preview (no custom video)
  useEffect(() => {
    if (videoUrl || !isPlaying) return;
    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        const next = prev >= DEFAULT_DURATION_SECONDS ? 0 : prev + 1;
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
  }, [isPlaying, videoUrl]);

  const processVideoFile = async (file: File) => {
    if (!isFounder) return;
    setUploadError(null);
    if (!file.type.startsWith('video/')) {
      setUploadError('Please select a valid video file (MP4, WebM, or MOV).');
      return;
    }

    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
    }

    const url = URL.createObjectURL(file);
    objectUrlRef.current = url;
    setVideoUrl(url);
    setVideoFileName(file.name);
    setElapsedSeconds(0);
    setIsPlaying(true);

    await saveHomepageVideo(file);

    window.requestAnimationFrame(() => {
      if (videoRef.current) {
        videoRef.current.play().catch(() => {
          setIsPlaying(false);
        });
      }
    });
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!isFounder) return;
    const file = e.target.files?.[0];
    if (file) {
      void processVideoFile(file);
    }
    e.target.value = '';
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    if (!isFounder) return;
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      void processVideoFile(file);
    }
  };

  const handleResetVideo = async () => {
    if (!isFounder) return;
    if (videoRef.current) {
      videoRef.current.pause();
    }
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
    setVideoUrl(null);
    setVideoFileName(null);
    setIsPlaying(false);
    setTotalDuration(DEFAULT_DURATION_SECONDS);
    setElapsedSeconds(34);
    setActiveChapterId('genesis');
    setUploadError(null);
    await clearHomepageVideo();
  };

  const togglePlay = () => {
    if (videoUrl && videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  const handleProgressScrub = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const targetSec = ratio * totalDuration;
    setElapsedSeconds(targetSec);
    if (videoUrl && videoRef.current) {
      videoRef.current.currentTime = targetSec;
    }
  };

  const handleProgressKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const delta = e.key === 'ArrowRight' ? 5 : -5;
    const targetSec = Math.max(0, Math.min(totalDuration, elapsedSeconds + delta));
    setElapsedSeconds(targetSec);
    if (videoUrl && videoRef.current) {
      videoRef.current.currentTime = targetSec;
    }
  };

  const handleSelectChapter = (chapterId: string, pct: number, defaultSec: number) => {
    setActiveChapterId(chapterId);
    if (videoUrl && videoRef.current && totalDuration > 0) {
      const target = Math.min(totalDuration, (pct / 100) * totalDuration * 0.9);
      videoRef.current.currentTime = target;
      setElapsedSeconds(target);
    } else {
      setElapsedSeconds(defaultSec);
    }
  };

  const progressPct =
    totalDuration > 0
      ? Math.min(100, Math.round((elapsedSeconds / totalDuration) * 100))
      : 0;
  const activeChapter =
    FILM_CHAPTERS.find((c) => c.id === activeChapterId) ?? FILM_CHAPTERS[0];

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

        {/* Founder-Only Hidden File Input */}
        {isFounder && (
          <input
            ref={fileInputRef}
            type="file"
            accept="video/mp4,video/webm,video/quicktime,video/*"
            onChange={handleFileChange}
            aria-label="Upload homepage showcase video"
            className="hidden"
          />
        )}

        {/* HERO VIDEO SHOWCASE FRAME */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.985 }}
          animate={
            introReady
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 24, scale: 0.985 }
          }
          transition={{ duration: 0.75, delay: 0.34, ease: STUDIO_EASE }}
          onDragOver={(e) => {
            if (!isFounder) return;
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => {
            if (!isFounder) return;
            setIsDragging(false);
          }}
          onDrop={handleDrop}
          className={`w-full max-w-[1240px] relative rounded-2xl overflow-hidden border transition-colors shadow-[0_28px_60px_-15px_rgba(26,28,27,0.18)] group ${
            isFounder && isDragging
              ? 'border-tertiary-fixed ring-2 ring-tertiary-fixed/60'
              : 'border-tertiary-fixed-dim/60'
          }`}
        >
          <div className="relative aspect-video w-full overflow-hidden bg-[#0b0d0c]">
            {videoUrl ? (
              <video
                ref={videoRef}
                src={videoUrl}
                muted={isMuted}
                playsInline
                onClick={togglePlay}
                onLoadedMetadata={(e) => {
                  const dur = e.currentTarget.duration;
                  if (Number.isFinite(dur) && dur > 0) {
                    setTotalDuration(dur);
                  }
                }}
                onTimeUpdate={(e) => {
                  const cur = e.currentTarget.currentTime;
                  setElapsedSeconds(cur);
                  if (totalDuration > 0) {
                    const pct = (cur / totalDuration) * 100;
                    if (pct <= 40) setActiveChapterId('genesis');
                    else if (pct <= 75) setActiveChapterId('academia');
                    else setActiveChapterId('ummah-global');
                  }
                }}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
                className="w-full h-full object-cover cursor-pointer"
              />
            ) : !imageFailed ? (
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
            <div
              className={`absolute inset-0 pointer-events-none transition-opacity duration-300 ${
                videoUrl && isPlaying
                  ? 'bg-gradient-to-t from-[#0b0d0c]/75 via-transparent to-[#0b0d0c]/20'
                  : 'bg-gradient-to-t from-[#0b0d0c]/88 via-[#0b0d0c]/30 to-[#0b0d0c]/15'
              }`}
            />

            {/* Top Frame Metadata & Founder-Only Upload Controls */}
            <div className="absolute top-4 sm:top-6 left-4 sm:left-8 right-4 sm:right-8 flex items-center justify-between gap-3 text-xs z-10">
              <span className="px-3 py-1.5 bg-[#faf9f7]/92 backdrop-blur-md rounded-md border border-[#e3e2e0]/80 text-[#1a1c1b] font-mono text-[11px] uppercase tracking-wider font-semibold shadow-sm pointer-events-none">
                {videoUrl ? 'Homepage Film Active' : 'Studio Monograph 01'}
              </span>

              <div className="flex items-center gap-2">
                {videoUrl && (
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                    className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-[#0b0d0c]/80 hover:bg-[#0b0d0c] backdrop-blur-md text-[#faf9f7] border border-white/20 transition-colors cursor-pointer"
                  >
                    {isMuted ? (
                      <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                )}

                {isFounder ? (
                  <>
                    {videoUrl && (
                      <button
                        type="button"
                        onClick={() => void handleResetVideo()}
                        aria-label="Reset to default studio film"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0b0d0c]/80 hover:bg-[#0b0d0c] backdrop-blur-md text-[#faf9f7] border border-white/20 font-mono text-[11px] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" aria-hidden="true" />
                        <span className="hidden sm:inline">Reset</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#0b0d0c]/85 hover:bg-secondary backdrop-blur-md text-[#faf9f7] border border-white/25 font-mono text-[11px] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
                    >
                      <Upload className="w-3.5 h-3.5 text-tertiary-fixed" aria-hidden="true" />
                      <span>{videoUrl ? 'Replace Video' : 'Upload Video'}</span>
                    </button>
                  </>
                ) : (
                  <span className="px-3 py-1.5 bg-[#0b0d0c]/75 backdrop-blur-md rounded-md text-[#faf9f7] border border-white/15 font-mono text-[11px] pointer-events-none">
                    4K DCI · Stereo Master
                  </span>
                )}
              </div>
            </div>

            {/* Founder-Only Drag-and-Drop Overlay Prompt */}
            {isFounder && isDragging && (
              <div className="absolute inset-0 z-20 bg-[#0b0d0c]/75 backdrop-blur-sm flex flex-col items-center justify-center pointer-events-none border-2 border-dashed border-tertiary-fixed rounded-2xl m-2">
                <Upload className="w-10 h-10 text-tertiary-fixed mb-3" aria-hidden="true" />
                <span className="font-display text-2xl text-[#faf9f7]">
                  Drop video to set as Homepage Film
                </span>
                <span className="font-mono text-xs text-[#c4c7c4] mt-1">
                  Supports MP4, WebM, and MOV
                </span>
              </div>
            )}

            {/* Central Play / Pause Trigger */}
            {!(videoUrl && isPlaying) && (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-4 pb-16 pointer-events-none">
                <motion.button
                  type="button"
                  aria-label={isPlaying ? 'Pause Purpose Film' : 'Play Purpose Film'}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ duration: 0.16, ease: STUDIO_EASE }}
                  onClick={togglePlay}
                  className="pointer-events-auto relative flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#faf9f7]/95 backdrop-blur-md text-[#1a1c1b] shadow-[0_20px_40px_rgba(0,0,0,0.35)] border border-tertiary-fixed-dim/70 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tertiary-fixed"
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
                    {videoUrl
                      ? `Resume Film (${formatSeconds(elapsedSeconds)} / ${formatSeconds(totalDuration)})`
                      : isPlaying
                        ? `Playing ${activeChapter.label} (${formatSeconds(elapsedSeconds)} / ${formatSeconds(totalDuration)})`
                        : 'Play Purpose Film (01:45)'}
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  {!videoUrl && isPlaying && (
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
            )}

            {/* Bottom Editorial Chapter & Playback Ribbon */}
            <div className="absolute bottom-0 inset-x-0 bg-[#0b0d0c]/88 backdrop-blur-md px-4 sm:px-8 py-3 sm:py-4 border-t border-white/15 flex flex-col gap-2 z-10">
              <div
                role="slider"
                aria-label="Film playback progress"
                aria-valuenow={progressPct}
                aria-valuemin={0}
                aria-valuemax={100}
                tabIndex={0}
                onClick={handleProgressScrub}
                onKeyDown={handleProgressKeyDown}
                className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden cursor-pointer group/bar"
              >
                <div
                  className="h-full bg-tertiary-fixed transition-all duration-150"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              <div className="flex items-center justify-between gap-4 text-[#faf9f7] pt-1">
                <div className="flex items-center gap-2.5 text-left min-w-0">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                    className="inline-flex items-center justify-center text-tertiary-fixed hover:text-white transition-colors shrink-0 cursor-pointer"
                  >
                    <span
                      className="material-symbols-outlined text-lg"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                      aria-hidden="true"
                    >
                      {isPlaying ? 'pause' : 'play_arrow'}
                    </span>
                  </button>
                  <span className="text-xs sm:text-sm font-medium tracking-tight truncate">
                    {videoFileName
                      ? `Homepage Film · ${videoFileName}`
                      : 'Why We Build — The Hijrah Studio Origin & Purpose Film'}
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
                        onClick={() =>
                          handleSelectChapter(
                            chapter.id,
                            chapter.pct,
                            chapter.timeSeconds
                          )
                        }
                        className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer hover:text-tertiary-fixed ${responsiveClass} ${
                          isCurrent ? 'text-tertiary-fixed font-medium' : ''
                        }`}
                      >
                        {chapter.label}
                      </button>
                    );
                  })}
                  <span className="text-[#c4c7c4] font-mono tabular-nums whitespace-nowrap">
                    {formatSeconds(elapsedSeconds)} / {formatSeconds(totalDuration)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {uploadError && (
          <p
            role="alert"
            className="mt-3 px-4 py-2 rounded-lg bg-error-container text-on-error-container text-xs font-medium"
          >
            {uploadError}
          </p>
        )}
      </div>
    </section>
  );
}
