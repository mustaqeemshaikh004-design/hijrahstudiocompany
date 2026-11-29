import { motion } from 'motion/react';
import { MANIFESTO_PILLARS } from '../data/studioData';
import { Reveal, StaggerGrid, StaggerItem, STUDIO_EASE } from './MotionPrimitives';

export function ManifestoSection() {
  return (
    <section
      id="philosophy"
      className="w-full bg-[#1a1c1b] dark:bg-[#0b0d0c] border-y border-transparent dark:border-outline-variant/60 text-[#f1f1ef] py-20 md:py-24 relative overflow-hidden"
    >
      {/* Subtle Geometric Background Motif Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.05] pointer-events-none flex items-center justify-center"
      >
        <svg
          className="animate-geo-ring"
          fill="none"
          height="800"
          stroke="currentColor"
          viewBox="0 0 100 100"
          width="800"
        >
          <polygon points="50 0, 100 50, 50 100, 0 50" strokeWidth="0.5" />
          <polygon points="50 15, 85 50, 50 85, 15 50" strokeWidth="0.5" />
          <circle cx="50" cy="50" r="35" strokeWidth="0.5" />
          <circle cx="50" cy="50" r="45" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="max-w-[1440px] mx-auto px-5 md:px-16 relative z-10 flex flex-col items-center text-center">
        <Reveal>
          <span className="font-mono text-[11px] uppercase text-tertiary-fixed tracking-[0.2em] mb-4 inline-block">
            The Hijrah Studio Manifesto
          </span>

          <blockquote className="font-display text-3xl sm:text-4xl md:text-5xl max-w-4xl text-[#faf9f7] leading-tight tracking-tight mb-14 text-balance">
            &ldquo;Every platform we launch is built on three pillars: authentic grounding,
            zero-noise design, and global accessibility.&rdquo;
          </blockquote>
        </Reveal>

        {/* Three Principle Pillars */}
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl text-left">
          {MANIFESTO_PILLARS.map((pillar) => (
            <StaggerItem key={pillar.index} className="flex">
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2, ease: STUDIO_EASE }}
                className="w-full p-6 rounded-xl bg-[#272a28]/80 dark:bg-[#151817]/90 border border-white/12 backdrop-blur-sm flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-[11px] uppercase text-tertiary-fixed block mb-2 font-semibold">
                    {pillar.index}
                  </span>
                  <h3 className="font-display text-2xl text-[#faf9f7] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#d6d8d4] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
                <span
                  className="material-symbols-outlined text-[#d6d8d4] text-xl mt-6 self-end"
                  aria-hidden="true"
                >
                  {pillar.icon}
                </span>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
