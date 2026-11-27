import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { LogoIntro } from './components/LogoIntro';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { HubCardsSection, HubRoute } from './components/HubCardsSection';
import { PresentationsSection } from './components/PresentationsSection';
import { ResourcesSection } from './components/ResourcesSection';
import { TasksPage } from './components/TasksPage';
import { ProjectsPage } from './components/ProjectsPage';
import { Footer } from './components/Footer';
import { DEFAULT_PRESENTATIONS } from './data/presentations';

const INTRO_SESSION_KEY = 'cbe_devs_intro_seen';

function parseHashRoute(): HubRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash === 'ppt') return 'ppt';
  if (hash === 'resources') return 'resources';
  if (hash === 'tasks') return 'tasks';
  if (hash === 'projects') return 'projects';
  return 'home';
}

export function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    try {
      return !sessionStorage.getItem(INTRO_SESSION_KEY);
    } catch {
      return true;
    }
  });
  const [currentRoute, setCurrentRoute] = useState<HubRoute>(parseHashRoute);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentRoute(parseHashRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((route: HubRoute, anchor?: string) => {
    const targetHash = route === 'home' ? '#/' : `#/${route}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setCurrentRoute(route);

    if (route === 'home' && anchor && anchor !== 'top') {
      setTimeout(() => {
        document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' });
      }, 90);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 480);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goHome = useCallback(() => navigate('home', 'top'), [navigate]);

  return (
    <div className="site-shell">
      {showIntro && (
        <LogoIntro onComplete={handleIntroComplete} />
      )}

      <Navbar currentRoute={currentRoute} onNavigate={navigate} />

      <AnimatePresence mode="wait">
        {currentRoute === 'ppt' && (
          <motion.main
            key="ppt-page"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
          >
            <PresentationsSection
              decks={DEFAULT_PRESENTATIONS}
              onBackHome={goHome}
            />
          </motion.main>
        )}

        {currentRoute === 'resources' && (
          <motion.main
            key="resources-page"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
          >
            <ResourcesSection onBackHome={goHome} />
          </motion.main>
        )}

        {currentRoute === 'tasks' && (
          <motion.main
            key="tasks-page"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
          >
            <TasksPage onBackHome={goHome} />
          </motion.main>
        )}

        {currentRoute === 'projects' && (
          <motion.main
            key="projects-page"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
          >
            <ProjectsPage onBackHome={goHome} />
          </motion.main>
        )}

        {currentRoute === 'home' && (
          <motion.main
            key="home-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <HeroSection onNavigate={navigate} />
            <AboutSection />
            <HubCardsSection onNavigate={navigate} />
          </motion.main>
        )}
      </AnimatePresence>

      <Footer />

      {/* Back-to-Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.2 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 z-20 w-12 h-12 border-[1.5px] border-[#1e1b4b] bg-[#5b21b6] text-[#ffffff] flex items-center justify-center shadow-[4px_4px_0_#1e1b4b] hover:-translate-y-1 transition-transform cursor-pointer"
            aria-label="Back to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
