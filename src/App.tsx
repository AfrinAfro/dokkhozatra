import { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import HeroEditorial from './components/HeroEditorial';
import ImpactStatsSection from './components/ImpactStatsSection';
import VisionBentoSection from './components/VisionBentoSection';
import LeadershipSection from './components/LeadershipSection';
import FeaturesEditorial from './components/FeaturesEditorial';
import CoursesInitiativesSection from './components/CoursesInitiativesSection';
import MomentsMarqueeSection from './components/MomentsMarqueeSection';
import TestimonialsSection from './components/TestimonialsSection';
import BengaliCtaSection from './components/BengaliCtaSection';
import FooterEditorial from './components/FooterEditorial';
import ApplyPage from './components/ApplyPage';

function isApplyPath() {
  return window.location.pathname.replace(/\/+$/, '') === '/apply';
}

export default function App() {
  const [route, setRoute] = useState<'home' | 'apply'>(() => (isApplyPath() ? 'apply' : 'home'));
  const [highlightedCourseId, setHighlightedCourseId] = useState<string | null>(null);

  useEffect(() => {
    const onPop = () => setRoute(isApplyPath() ? 'apply' : 'home');
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigateApply = useCallback(() => {
    if (!isApplyPath()) {
      window.history.pushState({}, '', '/apply');
    }
    setRoute('apply');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateHome = useCallback((hash?: string) => {
    if (isApplyPath()) {
      window.history.pushState({}, '', '/');
      setRoute('home');
      setTimeout(() => {
        if (hash) {
          document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
      return;
    }

    if (hash) {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  if (route === 'apply') {
    return <ApplyPage onBackHome={() => navigateHome('#home')} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5FC] text-[#211536]">
      <Navbar onNavigateApply={navigateApply} onNavigateHome={navigateHome} />
      <main className="flex-1">
        <HeroEditorial onStartLearning={navigateApply} />
        <ImpactStatsSection />
        <VisionBentoSection />
        <LeadershipSection />
        <FeaturesEditorial onStartLearning={navigateApply} />
        <CoursesInitiativesSection
          onApply={navigateApply}
          highlightedCourseId={highlightedCourseId}
        />
        <MomentsMarqueeSection />
        <TestimonialsSection />
        <BengaliCtaSection
          onStartJourney={navigateApply}
          onSelectCourse={(id) => setHighlightedCourseId(id)}
        />
      </main>
      <FooterEditorial onNavigateApply={navigateApply} onNavigateHome={navigateHome} />
    </div>
  );
}
