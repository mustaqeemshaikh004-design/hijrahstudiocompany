import { Lock, Moon, ShieldCheck, Sun } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { StudioPlatform } from '../types/studio';
import { StudioLogoMark } from './StudioLogoMark';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  platform: StudioPlatform;
  theme: 'light' | 'dark';
  onSetTheme: (theme: 'light' | 'dark') => void;
  isFounder: boolean;
  onOpenFounderAuth: () => void;
  onLockFounder: () => void;
}

export function Footer({
  onNavigate,
  platform,
  theme,
  onSetTheme,
  isFounder,
  onOpenFounderAuth,
  onLockFounder,
}: FooterProps) {
  const [footerEmail, setFooterEmail] = useState('');
  const [footerSubscribed, setFooterSubscribed] = useState(false);

  const handleFooterSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!footerEmail.trim()) return;
    setFooterSubscribed(true);
    setFooterEmail('');
  };

  return (
    <footer className="relative z-10 w-full bg-surface-container-lowest border-t border-outline-variant/60 py-20 transition-colors duration-200">
      <div className="max-w-[1440px] mx-auto px-5 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-14">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-4">
              <StudioLogoMark size={34} className="text-on-surface" />
              <div className="flex flex-col">
                <span className="font-display text-2xl uppercase text-on-surface leading-none">
                  Hijrah Studio
                </span>
                <span className="font-mono text-[11px] text-on-surface-variant tracking-wider uppercase mt-1">
                  Architectural Venture Labs
                </span>
              </div>
            </div>
            <p className="text-sm text-on-surface-variant max-w-sm leading-relaxed mb-6">
              Pioneering high-craft venture systems, technological platforms, and publishing
              architectures anchored in Islamic ethos and rigorous modernism.
            </p>
            <span className="font-mono text-[11px] text-on-surface-variant block mb-5">
              Active Studio Operations · Global Remote
            </span>

            <div className="flex flex-wrap items-center gap-3">
              {/* User-Facing Light / Dark Theme Toggle */}
              <div className="inline-flex items-center gap-1 p-1 rounded-full bg-surface-container-low border border-outline-variant/70">
                <button
                  type="button"
                  aria-pressed={theme === 'light'}
                  aria-label="Switch to light theme"
                  onClick={() => onSetTheme('light')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    theme === 'light'
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Light</span>
                </button>
                <button
                  type="button"
                  aria-pressed={theme === 'dark'}
                  aria-label="Switch to dark theme"
                  onClick={() => onSetTheme('dark')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    theme === 'dark'
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Dark</span>
                </button>
              </div>

              {/* Discreet Founder-Only Access Control */}
              {isFounder ? (
                <button
                  type="button"
                  onClick={onLockFounder}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-secondary-container text-on-secondary-container border border-outline-variant/60 text-xs font-medium hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Founder Mode · Lock</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onOpenFounderAuth}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-surface-container-low text-on-surface-variant hover:text-on-surface border border-outline-variant/70 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Founder Access</span>
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs uppercase text-on-surface mb-4 tracking-wider font-medium">
              Architecture
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li>
                <a
                  href="#platforms"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('platforms');
                  }}
                  className="text-on-surface-variant hover:text-on-surface transition-colors"
                >
                  Flagship Profile
                </a>
              </li>
              <li>
                <a
                  href="#programs"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('programs');
                  }}
                  className="text-on-surface-variant hover:text-on-surface transition-colors"
                >
                  Venture Fellowships
                </a>
              </li>
              <li>
                <a
                  href="#philosophy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('philosophy');
                  }}
                  className="text-on-surface-variant hover:text-on-surface transition-colors"
                >
                  Design Ethos
                </a>
              </li>
              <li>
                <a
                  href="#journal"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('journal');
                  }}
                  className="text-on-surface-variant hover:text-on-surface transition-colors"
                >
                  Studio Monographs
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs uppercase text-on-surface mb-4 tracking-wider font-medium">
              Studio
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li>
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about');
                  }}
                  className="text-on-surface-variant hover:text-on-surface transition-colors"
                >
                  About Hijrah
                </a>
              </li>
              <li>
                <a
                  href="#journal"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('journal');
                  }}
                  className="text-on-surface-variant hover:text-on-surface transition-colors"
                >
                  Research Press
                </a>
              </li>
              <li>
                <a
                  href="https://github.com"
                  rel="noopener noreferrer"
                  target="_blank"
                  className="text-on-surface-variant hover:text-on-surface transition-colors"
                >
                  Open Source
                </a>
              </li>
              <li>
                <a
                  href="mailto:inquiries@hijrahlabs.com"
                  className="text-on-surface-variant hover:text-on-surface transition-colors"
                >
                  Direct Dispatch
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-6">
            <div>
              <h3 className="font-mono text-xs uppercase text-on-surface mb-2 tracking-wider font-medium">
                Flagship Gateway
              </h3>
              <div className="flex flex-col gap-2 mt-2">
                <a
                  href={platform.url}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="group flex items-center justify-between p-3 rounded-lg bg-surface hover:bg-surface-container transition-all border border-outline-variant/40"
                >
                  <div className="flex flex-col min-w-0">
                    <span className="text-sm text-on-surface font-medium truncate">
                      {platform.name}
                    </span>
                    <span className="font-mono text-[11px] text-on-surface-variant truncate">
                      {platform.displayUrl}
                    </span>
                  </div>
                  <span
                    className="material-symbols-outlined text-on-surface-variant group-hover:text-on-surface text-base shrink-0"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase text-on-surface mb-1 tracking-wider font-medium">
                Dispatches
              </h3>
              <p className="text-sm text-on-surface-variant mb-3">
                Periodic monographs on Islamic design, tooling, and theology.
              </p>
              <form onSubmit={handleFooterSubscribe} className="flex items-center gap-2">
                <input
                  type="email"
                  value={footerEmail}
                  onChange={(e) => setFooterEmail(e.target.value)}
                  placeholder="architect@institution.edu"
                  aria-label="Footer dispatch email"
                  required
                  className="flex-1 bg-surface-container-low border border-outline-variant/60 px-3 py-2 text-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-primary rounded-lg"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary text-on-primary text-sm rounded-lg hover:bg-secondary transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Subscribe
                </button>
              </form>
              {footerSubscribed && (
                <p role="status" className="font-mono text-[11px] text-secondary mt-1.5">
                  ✓ Subscribed to Studio Dispatches.
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-outline-variant/40 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-mono text-[11px] text-on-surface-variant">
            © 2026 Hijrah Studio · Hijrah Venture Labs. All intellectual assets reserved.
          </span>
          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px] text-on-surface-variant">
              Crafted with Architectural Precision
            </span>
            <span className="font-mono text-[11px] text-on-surface-variant">
              Kinship · Integrity · Ihsan
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
