import { AnimatePresence, motion } from 'motion/react';
import { useEffect } from 'react';
import { StudioLogoMark } from './StudioLogoMark';

interface LogoPreloaderProps {
  visible: boolean;
  onComplete: () => void;
}

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

const ORBIT_TRIANGLES = [
  { x: -130, y: -70, rotate: -18, delay: 0.35, color: '#e2c382', size: 12 },
  { x: 135, y: -62, rotate: 24, delay: 0.42, color: '#7a9982', size: 10 },
  { x: -115, y: 76, rotate: 42, delay: 0.48, color: '#7a9982', size: 11 },
  { x: 122, y: 72, rotate: -32, delay: 0.54, color: '#e2c382', size: 13 },
];

export function LogoPreloader({ visible, onComplete }: LogoPreloaderProps) {
  useEffect(() => {
    if (!visible) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete();
      return;
    }

    const timer = window.setTimeout(() => {
      onComplete();
    }, 1750);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        onComplete();
      }
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="hijrah-logo-preloader"
          role="status"
          aria-label="Loading Hijrah Studio"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.45, delay: 0.2, ease: EASE_OUT_EXPO },
          }}
          onClick={onComplete}
          className="fixed inset-0 z-[100] flex items-center justify-center px-6 cursor-pointer select-none overflow-hidden"
        >
          {/* Architectural Split Curtain Halves */}
          <motion.div
            aria-hidden="true"
            initial={{ y: 0 }}
            exit={{
              y: '-100%',
              transition: { duration: 0.65, ease: EASE_OUT_EXPO },
            }}
            className="absolute inset-x-0 top-0 h-1/2 bg-[#141615] border-b border-[#B89B5E]/20"
          />
          <motion.div
            aria-hidden="true"
            initial={{ y: 0 }}
            exit={{
              y: '100%',
              transition: { duration: 0.65, ease: EASE_OUT_EXPO },
            }}
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[#141615] border-t border-[#B89B5E]/20"
          />

          {/* Ambient Geometric Halo Ring */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.78, rotate: -24 }}
            animate={{ opacity: 0.14, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 1.15 }}
            transition={{ duration: 1.35, ease: EASE_OUT_EXPO }}
            className="absolute w-[460px] h-[460px] pointer-events-none text-[#e2c382]"
          >
            <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="0.55">
              <circle cx="100" cy="100" r="94" strokeDasharray="2 5" />
              <circle cx="100" cy="100" r="72" strokeOpacity="0.5" />
              <rect x="44" y="44" width="112" height="112" />
              <rect
                x="44"
                y="44"
                width="112"
                height="112"
                transform="rotate(45 100 100)"
              />
            </svg>
          </motion.div>

          {/* Center Emblem + Lockup */}
          <motion.div
            initial={{ opacity: 1, scale: 1 }}
            exit={{
              opacity: 0,
              scale: 1.08,
              transition: { duration: 0.35, ease: EASE_OUT_EXPO },
            }}
            className="relative z-10 flex flex-col items-center text-center"
          >
            {/* Orbital Micro Triangles */}
            {ORBIT_TRIANGLES.map((tri, idx) => (
              <motion.div
                key={idx}
                aria-hidden="true"
                initial={{ opacity: 0, x: 0, y: 0, scale: 0.4, rotate: 0 }}
                animate={{
                  opacity: 0.75,
                  x: tri.x,
                  y: tri.y,
                  scale: 1,
                  rotate: tri.rotate,
                }}
                transition={{ duration: 0.9, delay: tri.delay, ease: EASE_OUT_EXPO }}
                className="absolute top-12 pointer-events-none"
                style={{ color: tri.color }}
              >
                <svg
                  width={tri.size}
                  height={tri.size}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <polygon points="12,3 22,20 2,20" strokeLinejoin="round" />
                </svg>
              </motion.div>
            ))}

            {/* Animated Logo Mark Drawing */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
              className="mb-6"
            >
              <StudioLogoMark size={104} animated darkSurface />
            </motion.div>

            {/* Wordmark Reveal */}
            <motion.span
              initial={{ opacity: 0, y: 12, letterSpacing: '0.32em' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '0.18em' }}
              transition={{ duration: 0.7, delay: 0.48, ease: EASE_OUT_EXPO }}
              className="font-display text-2xl sm:text-4xl uppercase text-[#faf9f7] font-medium"
            >
              Hijrah Studio
            </motion.span>

            <motion.span
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.68, ease: EASE_OUT_EXPO }}
              className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#e2c382] mt-2.5"
            >
              Architectural Venture Labs
            </motion.span>

            {/* Center-Expanding Brass Hairline Progress */}
            <div className="w-52 h-[1.5px] bg-white/15 rounded-full overflow-hidden mt-7">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.45, ease: EASE_OUT_EXPO }}
                style={{ transformOrigin: 'center' }}
                className="w-full h-full bg-gradient-to-r from-[#4e6354] via-[#e2c382] to-[#4e6354]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
