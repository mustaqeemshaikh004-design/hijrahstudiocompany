import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { FELLOWSHIP_TRACKS } from '../data/studioData';
import { Reveal, StaggerGrid, StaggerItem, STUDIO_EASE } from './MotionPrimitives';

export function ProgramsSection() {
  const [expandedTrackId, setExpandedTrackId] = useState<string | null>(null);

  const toggleTrack = (id: string) => {
    setExpandedTrackId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="programs"
      className="w-full bg-surface-container-low/85 border-t border-outline-variant/60 py-20 md:py-24"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-16">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="font-mono text-xs uppercase text-secondary tracking-widest block mb-2">
              02. Studio Initiatives
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-on-surface tracking-tight">
              Programs &amp; Community
            </h2>
          </div>
          <p className="text-sm text-on-surface-variant max-w-md leading-relaxed">
            Beyond individual platforms, Hijrah Studio runs fellowships, opens open-source
            design kits, and hosts global research symposiums.
          </p>
        </Reveal>

        {/* Architectural Numbered Tracks */}
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {FELLOWSHIP_TRACKS.map((track) => {
            const isExpanded = expandedTrackId === track.id;
            return (
              <StaggerItem key={track.id} className="flex">
                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2, ease: STUDIO_EASE }}
                  className="flex flex-col justify-between w-full bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/60 hover:border-outline transition-colors duration-300 shadow-sm"
                >
                  <div>
                    <div className="flex items-baseline justify-between border-b border-outline-variant/50 pb-3 mb-6">
                      <span className="font-mono text-xs font-semibold uppercase text-on-tertiary-container">
                        {track.trackLabel}
                      </span>
                      <span className="font-mono text-[11px] text-on-surface-variant uppercase">
                        {track.cycleLabel}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl text-on-surface mb-3">
                      {track.title}
                    </h3>

                    <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
                      {track.description}
                    </p>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.22, ease: STUDIO_EASE }}
                          className="mb-6 p-4 rounded-xl bg-surface-container-low border border-outline-variant/50 text-xs space-y-2"
                        >
                          <div className="flex justify-between gap-2 font-mono text-[11px]">
                            <span className="text-on-surface-variant">Cadence:</span>
                            <span className="text-on-surface font-medium">
                              {track.details.duration}
                            </span>
                          </div>
                          <div className="flex justify-between gap-2 font-mono text-[11px]">
                            <span className="text-on-surface-variant">Format:</span>
                            <span className="text-on-surface font-medium text-right">
                              {track.details.format}
                            </span>
                          </div>
                          <ul className="pt-2 border-t border-outline-variant/40 space-y-1 text-on-surface-variant list-disc list-inside">
                            {track.details.deliverables.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="pt-4 border-t border-outline-variant/40 flex items-center justify-between text-on-surface">
                    <button
                      type="button"
                      onClick={() => toggleTrack(track.id)}
                      aria-expanded={isExpanded}
                      className="font-mono text-[11px] text-secondary font-medium hover:text-primary transition-colors cursor-pointer"
                    >
                      {isExpanded ? 'Hide Track Brief ↑' : `${track.footerLabel} · View Brief →`}
                    </button>
                    <span
                      className="material-symbols-outlined text-base text-on-surface-variant"
                      aria-hidden="true"
                    >
                      {track.icon}
                    </span>
                  </div>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
