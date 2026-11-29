import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { StudioLogoMark } from './StudioLogoMark';

interface LogoPreloaderProps {
  visible: boolean;
  onComplete: () => void;
}

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
const WORDMARK_LETTERS = 'HIJRAH STUDIO'.split('');

const ORBIT_TRIANGLES = [
  { x: -135, y: -74, rotate: -18, delay: 1.0, color: '#e2c382', size: 12 },
  { x: 140, y: -64, rotate: 24, delay: 1.25, color: '#7a9982', size: 10 },
  { x: -120, y: 78, rotate: 42, delay: 1.5, color: '#7a9982', size: 11 },
  { x: 128, y: 74, rotate: -32, delay: 1.75, color: '#e2c382', size: 13 },
];

export function LogoPreloader({ visible, onComplete }: LogoPreloaderProps) {
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (!visible) {
      document.documentElement.style.overflow = '';
      return;
    }

    completedRef.current = false;
    document.documentElement.style.overflow = 'hidden';

    const finishOnce = () => {
      if (completedRef.current) return;
      completedRef.current = true;
      onCompleteRef.current();
    };

    let minAnimDone = false;
    let fontsDone = false;

    const tryComplete = () => {
      if (minAnimDone && fontsDone) {
        finishOnce();
      }
    };

    // Wait a full 5.0 seconds so the logo draws, writes "HIJRAH STUDIO" letter-by-letter,
    // and rests in its fully loaded state before the website loads and reveals
    const minTimer = window.setTimeout(() => {
      minAnimDone = true;
      tryComplete();
    }, 5000);

    const safetyTimer = window.setTimeout(() => {
      fontsDone = true;
      tryComplete();
    }, 5200);

    if ('fonts' in document && document.fonts?.ready) {
      document.fonts.ready
        .then(() => {
          fontsDone = true;
          tryComplete();
        })
        .catch(() => {
          fontsDone = true;
          tryComplete();
        });
    } else {
      fontsDone = true;
    }

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        finishOnce();
      }
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(safetyTimer);
      window.removeEventListener('keydown', handleKey);
      document.documentElement.style.overflow = '';
    };
  }, [visible]);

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
            transition: { duration: 0.5, delay: 0.3, ease: EASE_OUT_EXPO },
          }}
          className={`fixed inset-0 z-[100] flex items-center justify-center px-6 select-none overflow-hidden ${
            visible ? 'cursor-wait' : 'pointer-events-none'
          }`}
        >
          {/* Architectural Split Curtain Halves */}
          <motion.div
            aria-hidden="true"
            initial={{ y: 0 }}
            exit={{
              y: '-100%',
              transition: { duration: 0.75, ease: EASE_OUT_EXPO },
            }}
            className="absolute inset-x-0 top-0 h-1/2 bg-[#141615] border-b border-[#B89B5E]/20"
          />
          <motion.div
            aria-hidden="true"
            initial={{ y: 0 }}
            exit={{
              y: '100%',
              transition: { duration: 0.75, ease: EASE_OUT_EXPO },
            }}
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[#141615] border-t border-[#B89B5E]/20"
          />

          {/* Ambient Geometric Halo Ring */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.75, rotate: -30 }}
            animate={{ opacity: 0.16, scale: 1, rotate: 0 }}
            exit={{
              opacity: 0,
              scale: 1.12,
              transition: { duration: 0.45, ease: EASE_OUT_EXPO },
            }}
            transition={{ duration: 3.4, ease: EASE_OUT_EXPO }}
            className="absolute w-[480px] h-[480px] pointer-events-none text-[#e2c382]"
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
              scale: 1.06,
              transition: { duration: 0.4, ease: EASE_OUT_EXPO },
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
                  opacity: 0.8,
                  x: tri.x,
                  y: tri.y,
                  scale: 1,
                  rotate: tri.rotate,
                }}
                transition={{ duration: 1.4, delay: tri.delay, ease: EASE_OUT_EXPO }}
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

            {/* Animated Logo Mark Drawing (0.0s - 2.8s) */}
            <motion.div
              initial={{ scale: 0.82, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.1, ease: EASE_OUT_EXPO }}
              className="mb-7"
            >
              <StudioLogoMark size={112} animated darkSurface />
            </motion.div>

            {/* Letter-by-Letter 'HIJRAH STUDIO' Reveal (1.7s - 3.6s) */}
            <div
              aria-label="Hijrah Studio"
              className="font-display text-2xl sm:text-4xl uppercase text-[#faf9f7] font-medium flex items-center justify-center tracking-[0.16em]"
            >
              {WORDMARK_LETTERS.map((char, index) => (
                <motion.span
                  key={`${char}-${index}`}
                  initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{
                    duration: 0.55,
                    delay: 1.7 + index * 0.11,
                    ease: EASE_OUT_EXPO,
                  }}
                  className={char === ' ' ? 'w-3 sm:w-4 inline-block' : 'inline-block'}
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </div>

            {/* Subtitle Reveal (3.25s - 4.0s) */}
            <motion.span
              initial={{ opacity: 0, y: 8, letterSpacing: '0.36em' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '0.26em' }}
              transition={{ duration: 0.9, delay: 3.25, ease: EASE_OUT_EXPO }}
              className="font-mono text-[11px] uppercase text-[#e2c382] mt-3"
            >
              Architectural Venture Labs
            </motion.span>

            {/* Smooth Linear Brass Hairline Progress (spans 4.7s) */}
            <div className="w-56 h-[1.5px] bg-white/15 rounded-full overflow-hidden mt-7">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 4.7, ease: 'linear' }}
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
