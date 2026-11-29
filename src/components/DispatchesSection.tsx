import { AnimatePresence, motion } from 'motion/react';
import { FormEvent, useState } from 'react';
import { StudioPlatform } from '../types/studio';
import { Reveal, STUDIO_EASE } from './MotionPrimitives';

interface DispatchesSectionProps {
  platform: StudioPlatform;
}

export function DispatchesSection({ platform }: DispatchesSectionProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section id="journal" className="w-full px-5 md:px-16 py-20 md:py-24">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Newsletter Dispatch */}
          <Reveal className="lg:col-span-6 flex flex-col">
            <span className="font-mono text-xs uppercase text-secondary tracking-widest mb-2">
              Stay Informed · Studio Dispatches
            </span>
            <h2 className="font-display text-3xl md:text-4xl text-on-surface tracking-tight mb-3 text-balance">
              Receive updates on new cohorts and studio releases.
            </h2>
            <p className="text-base text-on-surface-variant mb-8 max-w-lg leading-relaxed">
              Curated dispatches sent quarterly on upcoming Deen Hijrah Academia cohorts,
              open source codebases, and studio publications.
            </p>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-2 max-w-md w-full mb-2"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="scholar@institution.edu"
                aria-label="Email address for quarterly dispatches"
                required
                className="flex-1 px-4 py-3 bg-surface-container-lowest border border-outline-variant/70 rounded-full text-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-primary shadow-sm"
              />
              <motion.button
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.15, ease: STUDIO_EASE }}
                type="submit"
                className="px-6 py-3 bg-primary text-on-primary rounded-full text-sm font-medium hover:bg-secondary transition-colors whitespace-nowrap shadow-sm cursor-pointer shrink-0"
              >
                Subscribe →
              </motion.button>
            </form>

            <AnimatePresence>
              {subscribed && (
                <motion.div
                  role="status"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: STUDIO_EASE }}
                  className="text-secondary font-mono text-xs mt-2"
                >
                  ✓ Subscribed. You will receive our next quarterly release brief.
                </motion.div>
              )}
            </AnimatePresence>

            <span className="font-mono text-[11px] text-on-surface-variant mt-2">
              No spam. Strict privacy. Opt out at any moment with one click.
            </span>
          </Reveal>

          {/* Right: Active Website Profile Gateway Card */}
          <Reveal
            delay={0.1}
            className="lg:col-span-6 bg-surface-container/90 p-6 sm:p-8 rounded-2xl border border-outline-variant/70 shadow-sm"
          >
            <div className="flex items-center justify-between mb-4 border-b border-outline-variant/50 pb-3">
              <span className="font-mono text-[11px] text-on-surface-variant uppercase tracking-wider">
                Verified Flagship Profile
              </span>
              <span className="font-mono text-[11px] text-secondary font-medium">
                Live Production Portal
              </span>
            </div>

            <a
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-5 bg-surface-container-lowest rounded-xl border border-outline-variant/50 hover:border-secondary transition-all hover:translate-x-1"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-lg bg-secondary-container flex items-center justify-center text-on-secondary-container shrink-0">
                  <span className="material-symbols-outlined text-xl" aria-hidden="true">
                    school
                  </span>
                </div>
                <div className="flex flex-col min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-base font-semibold text-on-surface truncate">
                      {platform.name}
                    </span>
                    <span className="font-mono text-[10px] uppercase text-secondary font-semibold">
                      · Live Node
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-on-surface-variant truncate">
                    {platform.displayUrl}
                  </span>
                </div>
              </div>
              <span
                className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors shrink-0"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </a>

            <div className="mt-4 grid grid-cols-2 gap-3 p-4 rounded-xl bg-surface-container-lowest/70 border border-outline-variant/40 text-xs">
              <div>
                <span className="font-mono text-[10px] uppercase text-on-surface-variant block">
                  Founding Director
                </span>
                <span className="font-semibold text-on-surface">Mustaqeem Shaikh</span>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase text-on-surface-variant block">
                  Enrollment Status
                </span>
                <span className="font-semibold text-on-surface">Free Orientation Open</span>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between text-on-surface-variant pt-3 border-t border-outline-variant/40">
              <span className="font-mono text-[11px]">Secured under TLS 1.3 · Edge Cached</span>
              <span className="font-mono text-[11px]">Global Architecture</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
