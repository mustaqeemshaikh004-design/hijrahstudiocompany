import { MotionConfig } from 'motion/react';
import { useCallback, useEffect, useState } from 'react';
import { CareersSection } from './components/CareersSection';
import { DispatchesSection } from './components/DispatchesSection';
import { Footer } from './components/Footer';
import { FounderAuthModal } from './components/FounderAuthModal';
import { GeometricCanvas } from './components/GeometricCanvas';
import { Header } from './components/Header';
import { HeroShowcase } from './components/HeroShowcase';
import { ImpactStrip } from './components/ImpactStrip';
import { LogoPreloader } from './components/LogoPreloader';
import { ManifestoSection } from './components/ManifestoSection';
import { PlatformsSection } from './components/PlatformsSection';
import { ProgramsSection } from './components/ProgramsSection';
import { INITIAL_PLATFORMS } from './data/studioData';

const THEME_STORAGE_KEY = 'hijrah_studio_theme';
const FOUNDER_TOKEN_KEY = 'hijrah_founder_token';
const FLAGSHIP_PLATFORM = INITIAL_PLATFORMS[0];

export default function App() {
  const [preloaderVisible, setPreloaderVisible] = useState(true);
  const [siteLoaded, setSiteLoaded] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('platforms');
  const [isFounder, setIsFounder] = useState(false);
  const [founderAuthOpen, setFounderAuthOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage write errors
    }
  }, [theme]);

  // Verify existing founder session token against server endpoint
  useEffect(() => {
    let active = true;
    const token = window.sessionStorage.getItem(FOUNDER_TOKEN_KEY);
    if (!token) return;

    fetch('/api/founder/session', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data: { authorized?: boolean }) => {
        if (!active) return;
        if (data.authorized) {
          setIsFounder(true);
        } else {
          window.sessionStorage.removeItem(FOUNDER_TOKEN_KEY);
          setIsFounder(false);
        }
      })
      .catch(() => {
        // Keep locked on verification failure
      });

    return () => {
      active = false;
    };
  }, []);

  const handleFounderAuthenticated = (token: string) => {
    try {
      window.sessionStorage.setItem(FOUNDER_TOKEN_KEY, token);
    } catch {
      // Ignore sessionStorage errors
    }
    setIsFounder(true);
  };

  const handleLockFounder = () => {
    try {
      window.sessionStorage.removeItem(FOUNDER_TOKEN_KEY);
    } catch {
      // Ignore sessionStorage errors
    }
    setIsFounder(false);
  };

  // Mount the website only after the logo reveal completes
  const handlePreloaderComplete = useCallback(() => {
    setSiteLoaded(true);
    window.requestAnimationFrame(() => {
      setPreloaderVisible(false);
    });
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    if (!siteLoaded) return;

    const sectionIds = ['platforms', 'programs', 'about', 'philosophy', 'journal'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px' }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [siteLoaded]);

  return (
    <div className="min-h-screen bg-surface text-on-surface relative transition-colors duration-200">
      <LogoPreloader
        visible={preloaderVisible}
        onComplete={handlePreloaderComplete}
      />

      {siteLoaded && (
        <MotionConfig reducedMotion="user">
          <GeometricCanvas />

          <Header activeSection={activeSection} onNavigate={handleNavigate} />

          <main className="relative z-10 w-full pt-20 bg-transparent min-h-[calc(100vh-80px)]">
            <div className="flex flex-col w-full">
              <HeroShowcase
                onNavigate={handleNavigate}
                introReady={!preloaderVisible}
                isFounder={isFounder}
              />
              <ImpactStrip />
              <PlatformsSection platform={FLAGSHIP_PLATFORM} />
              <ProgramsSection />
              <CareersSection />
              <ManifestoSection />
              <DispatchesSection platform={FLAGSHIP_PLATFORM} />
            </div>
          </main>

          <Footer
            onNavigate={handleNavigate}
            platform={FLAGSHIP_PLATFORM}
            theme={theme}
            onSetTheme={setTheme}
            isFounder={isFounder}
            onOpenFounderAuth={() => setFounderAuthOpen(true)}
            onLockFounder={handleLockFounder}
          />

          <FounderAuthModal
            isOpen={founderAuthOpen}
            onClose={() => setFounderAuthOpen(false)}
            onAuthenticated={handleFounderAuthenticated}
          />
        </MotionConfig>
      )}
    </div>
  );
}
