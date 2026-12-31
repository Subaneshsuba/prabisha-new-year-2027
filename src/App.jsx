import { useEffect, useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { siteConfig } from './config/siteConfig';
import { useExperience } from './context/ExperienceContext';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import ProgressIndicator from './components/ProgressIndicator';
import ParticleBackground from './components/ParticleBackground';
import MusicPlayer from './components/MusicPlayer';
import Welcome from './pages/Welcome';
import Countdown from './pages/Countdown';
import Celebration from './pages/Celebration';
import SpecialMessage from './pages/SpecialMessage';
import SpecialThings from './pages/SpecialThings';
import Wishes from './pages/Wishes';
import PromisePage from './pages/Promise';
import Finale from './pages/Finale';

function ChapterGuard({ stepIndex, children }) {
  const { unlockedStep } = useExperience();
  if (stepIndex > unlockedStep) {
    const allowedPath = siteConfig.chapters[unlockedStep]?.path || '/';
    return <Navigate to={allowedPath} replace />;
  }
  return children;
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export default function App() {
  const location = useLocation();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = siteConfig.brand.siteTitle;
    const timer = window.setTimeout(() => setLoading(false), 1550);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="app-shell">
      <LoadingScreen visible={loading} />
      <ScrollToTop />
      <ParticleBackground density={54} />
      <Navbar />
      <ProgressIndicator />

      <main className="app-main">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Welcome />} />
            <Route
              path="/countdown"
              element={
                <ChapterGuard stepIndex={1}>
                  <Countdown />
                </ChapterGuard>
              }
            />
            <Route
              path="/celebration"
              element={
                <ChapterGuard stepIndex={2}>
                  <Celebration />
                </ChapterGuard>
              }
            />
            <Route
              path="/message"
              element={
                <ChapterGuard stepIndex={3}>
                  <SpecialMessage />
                </ChapterGuard>
              }
            />
            <Route
              path="/special"
              element={
                <ChapterGuard stepIndex={4}>
                  <SpecialThings />
                </ChapterGuard>
              }
            />
            <Route
              path="/wishes"
              element={
                <ChapterGuard stepIndex={5}>
                  <Wishes />
                </ChapterGuard>
              }
            />
            <Route
              path="/promise"
              element={
                <ChapterGuard stepIndex={6}>
                  <PromisePage />
                </ChapterGuard>
              }
            />
            <Route
              path="/finale"
              element={
                <ChapterGuard stepIndex={7}>
                  <Finale />
                </ChapterGuard>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </main>

      <MusicPlayer />
    </div>
  );
}
