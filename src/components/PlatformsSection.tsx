import { motion } from 'motion/react';
import { StudioPlatform } from '../types/studio';
import { AcademiaPortalPreview } from './AcademiaPortalPreview';
import { Reveal, STUDIO_EASE } from './MotionPrimitives';

interface PlatformsSectionProps {
  platform: StudioPlatform;
}

export function PlatformsSection({ platform }: PlatformsSectionProps) {
  return (
    <section
      id="platforms"
      className="w-full px-5 md:px-16 py-20 md:py-24"
    >
      <div className="max-w-[1440px] mx-auto flex flex-col gap-12">
        {/* Section Header */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-outline-variant/60 pb-6">
          <div className="flex flex-col max-w-2xl">
            <span className="font-mono text-xs uppercase text-secondary tracking-widest mb-2">
              01. Flagship Platform Profile
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-on-surface tracking-tight leading-tight">
              Deen Hijrah Academia
            </h2>
            <p className="text-base text-on-surface-variant mt-2 leading-relaxed">
              Our live flagship digital institution—engineered inside Hijrah Studio Labs
              with strict theological fidelity, live virtual halls, and global timezone
              intelligence.
            </p>
          </div>

          <a
            href={platform.url}
            rel="noopener noreferrer"
            target="_blank"
            className="inline-flex items-center gap-2 font-mono text-xs text-secondary hover:text-on-surface transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline self-start md:self-auto"
          >
            <span>{platform.displayUrl}</span>
            <span className="material-symbols-outlined text-sm" aria-hidden="true">
              arrow_outward
            </span>
          </a>
        </Reveal>

        {/* Featured Website Profile + Live Portal Split Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: STUDIO_EASE }}
          className="bg-surface-container-lowest rounded-2xl border border-outline-variant/70 overflow-hidden shadow-[0_20px_45px_rgba(0,0,0,0.08)] hover:border-cyan-700/60 transition-colors duration-300"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Website Profile & Metadata Panel */}
            <div className="lg:col-span-4 p-6 sm:p-10 flex flex-col justify-between bg-surface-container-lowest">
              <div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs mb-4">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-800 dark:text-cyan-300">
                    {platform.kicker}
                  </span>
                  <span aria-hidden="true" className="text-outline-variant">
                    ·
                  </span>
                  <a
                    href={platform.url}
                    rel="noopener noreferrer"
                    target="_blank"
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-cyan-900 dark:text-cyan-300 hover:text-cyan-700 dark:hover:text-cyan-200 transition-colors underline-offset-4 hover:underline"
                  >
                    <span>{platform.displayUrl}</span>
                    <span className="material-symbols-outlined text-xs" aria-hidden="true">
                      arrow_outward
                    </span>
                  </a>
                </div>

                <h3 className="font-display text-3xl text-on-surface tracking-tight mb-3">
                  {platform.name}
                </h3>
                <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed mb-6">
                  {platform.description}
                </p>

                {/* Website Profile Capabilities */}
                {platform.features && (
                  <div className="space-y-2.5 mb-6 p-4 bg-surface-container-low/70 rounded-xl border border-outline-variant/50">
                    {platform.features.map((feat) => (
                      <div
                        key={feat.title}
                        className="flex items-center gap-2.5 text-xs text-on-surface"
                      >
                        <span
                          className="material-symbols-outlined text-sm text-cyan-700 dark:text-cyan-400 shrink-0"
                          aria-hidden="true"
                        >
                          {feat.icon}
                        </span>
                        <span className="font-medium">{feat.title}</span>
                        <span className="text-on-surface-variant font-mono text-[10px] ml-auto text-right">
                          {feat.subtitle}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Website Institutional Profile Grid */}
                {platform.metadata && (
                  <div className="grid grid-cols-2 gap-3 py-4 border-t border-outline-variant/50 mb-6">
                    {platform.metadata.map((meta) => (
                      <div key={meta.label}>
                        <span className="font-mono text-[10px] text-on-surface-variant uppercase block">
                          {meta.label}
                        </span>
                        <span className="text-xs sm:text-sm text-on-surface font-semibold">
                          {meta.value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <motion.a
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.15, ease: STUDIO_EASE }}
                  href={platform.url}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#02181d] text-cyan-300 border border-cyan-500/40 rounded-full text-sm font-semibold hover:bg-cyan-950 transition-colors shadow-[0_4px_16px_rgba(6,182,212,0.15)] group/btn whitespace-nowrap"
                >
                  <span>Launch Live Platform</span>
                  <span
                    className="material-symbols-outlined text-base text-cyan-400 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform"
                    aria-hidden="true"
                  >
                    arrow_outward
                  </span>
                </motion.a>
                <span className="font-mono text-[11px] text-on-surface-variant text-center sm:text-left">
                  {platform.statusLabel}
                </span>
              </div>
            </div>

            {/* Right Showcase Viewport: Embedded Live Portal */}
            <AcademiaPortalPreview />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
