import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { useState } from 'react';
import { STUDIO_EASE } from './MotionPrimitives';
import { StudioLogoMark } from './StudioLogoMark';

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'platforms', label: 'Platforms' },
  { id: 'programs', label: 'Programs' },
  { id: 'philosophy', label: 'Philosophy' },
  { id: 'journal', label: 'Journal' },
  { id: 'about', label: 'About' },
];

export function Header({ activeSection, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/90 backdrop-blur-md shadow-[0_1px_8px_rgba(0,0,0,0.06)] border-b border-outline-variant/40">
      <div className="h-20 max-w-[1440px] mx-auto px-5 md:px-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Lockup with Geometric Logo Mark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('top');
          }}
          className="group inline-flex items-center gap-3 font-display text-2xl font-medium uppercase tracking-tight text-on-surface hover:text-secondary transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <span className="transition-transform duration-300 group-hover:rotate-45">
            <StudioLogoMark size={28} />
          </span>
          <span>Hijrah Studio</span>
        </a>

        {/* Zone 2: Single-line Nav Links with animated layoutId underline */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1.5 text-sm whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
                  isActive
                    ? 'text-primary font-medium'
                    : 'text-on-surface-variant hover:text-on-surface font-normal'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="header-nav-underline"
                    transition={{ duration: 0.28, ease: STUDIO_EASE }}
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-primary rounded-full"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action & Mobile Drawer Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.15, ease: STUDIO_EASE }}
            onClick={() => handleNavClick('platforms')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-primary text-on-primary rounded-full text-sm font-medium hover:bg-secondary transition-colors shadow-[0_1px_8px_rgba(0,0,0,0.08)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Explore Platforms →
          </motion.button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-outline-variant/60 text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress, transformOrigin: 'left' }}
        className="h-[1.5px] w-full bg-gradient-to-r from-[#B89B5E] via-secondary to-primary"
      />

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: STUDIO_EASE }}
            className="lg:hidden bg-surface-container-lowest border-t border-outline-variant/50 px-5 py-4 shadow-lg"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.id);
                    }}
                    className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-surface-container text-primary'
                        : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <button
                type="button"
                onClick={() => handleNavClick('platforms')}
                className="mt-2 w-full px-4 py-2.5 bg-primary text-on-primary rounded-full text-sm font-medium hover:bg-secondary transition-colors cursor-pointer"
              >
                Explore Platforms →
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
