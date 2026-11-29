import { MotionConfig } from 'motion/react';
import { useCallback, useEffect, useState } from 'react';
import { CareersSection } from './components/CareersSection';
import { DispatchesSection } from './components/DispatchesSection';
import { Footer } from './components/Footer';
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
const FLAGSHIP_PLATFORM = INITIAL_PLATFORMS[0];

export default function App() {
  const [preloaderVisible, setPreloaderVisible] = useState(true);
  const [activeSection, setActiveSection] = useState<string>('platforms');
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

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderVisible(false);
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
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
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-surface text-on-surface relative transition-colors duration-200">
        <LogoPreloader
          visible={preloaderVisible}
          onComplete={handlePreloaderComplete}
        />

        <GeometricCanvas />

        <Header activeSection={activeSection} onNavigate={handleNavigate} />

        <main className="relative z-10 w-full pt-20 bg-transparent min-h-[calc(100vh-80px)]">
          <div className="flex flex-col w-full">
            <HeroShowcase
              onNavigate={handleNavigate}
              introReady={!preloaderVisible}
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
        />
      </div>
    </MotionConfig>
  );
}
