import { lazy, Suspense, useEffect, useState } from 'react';
import { HeroSection } from '../sections/HeroSection';
import { AboutSection } from '../sections/AboutSection';
import { FormationSection } from '../sections/FormationSection';
import { ExperienceSection } from '../sections/ExperienceSection';
import { ProjectsSection } from '../sections/ProjectsSection';
import { SkillsSection } from '../sections/SkillsSection';
import { AwardsSection } from '../sections/AwardsSection';
import { NotesSection } from '../sections/NotesSection';
import { ContactSection } from '../sections/ContactSection';
import { useActiveSection } from '../hooks/useActiveSection';
import { useHashScroll } from '../hooks/useHashScroll';
import { PortfolioOpening } from '../components/PortfolioOpening';
import { Reveal } from '../components/Reveal';
import type { ProjectCategory } from '../data/projects';
import { useLocation, useNavigate } from 'react-router-dom';

const Hero3D = lazy(() => import('../components/hero/Hero3D').then(({ Hero3D }) => ({ default: Hero3D })));

const SECTION_IDS = ['hero', 'a-propos', 'formation', 'experiences', 'projets', 'competences', 'distinctions', 'notes', 'contact'] as const;

const SECTION_PROGRESS: Record<string, number> = {
  hero: 0,
  'a-propos': 0.12,
  formation: 0.24,
  experiences: 0.36,
  projets: 0.5,
  competences: 0.64,
  distinctions: 0.78,
  notes: 0.9,
  contact: 1,
};

const OPENING_SESSION_KEY = 'portfolio-opening-seen';

function shouldShowOpening(search: string) {
  if (typeof window === 'undefined') return false;
  if (new URLSearchParams(search).get('intro') === '1') return true;

  try {
    return !window.location.hash && window.sessionStorage.getItem(OPENING_SESSION_KEY) !== '1';
  } catch {
    return false;
  }
}

/*
  Page d'accueil — assemble toutes les sections en une seule page.
  Toutes les sections prévues sont désormais construites.
*/
export function HomePage() {
  useHashScroll();
  const location = useLocation();
  const navigate = useNavigate();
  const [projectFilter, setProjectFilter] = useState<ProjectCategory | 'all'>('all');
  const [openingOpen, setOpeningOpen] = useState(() => shouldShowOpening(location.search));
  const activeSection = useActiveSection(SECTION_IDS) ?? 'hero';
  const progress = SECTION_PROGRESS[activeSection] ?? 0;

  useEffect(() => {
    if (new URLSearchParams(location.search).get('intro') !== '1') return;

    setOpeningOpen(true);
    navigate('/', { replace: true });
  }, [location.search, navigate]);

  useEffect(() => {
    if (!openingOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [openingOpen]);

  function closeOpening() {
    setOpeningOpen(false);
    try {
      window.sessionStorage.setItem(OPENING_SESSION_KEY, '1');
    } catch {
      // Session storage can be disabled by the browser.
    }
  }

  return (
    <div className="relative isolate">
      <div
        className="fixed inset-0 z-0 pointer-events-none transition-opacity duration-1000"
        style={{ opacity: activeSection === 'hero' ? 0.3 : 0.09 }}
        aria-hidden="true"
      >
        <Suspense fallback={null}>
          <Hero3D progress={progress} />
        </Suspense>
      </div>
      <div className="relative z-10">
        <HeroSection />
        <Reveal><AboutSection /></Reveal>
        <Reveal><FormationSection /></Reveal>
        <Reveal><ExperienceSection /></Reveal>
        <ProjectsSection activeFilter={projectFilter} onFilterChange={setProjectFilter} />
        <Reveal><SkillsSection /></Reveal>
        <Reveal><AwardsSection /></Reveal>
        <Reveal><NotesSection /></Reveal>
        <Reveal><ContactSection /></Reveal>
      </div>
      {openingOpen && <PortfolioOpening onEnter={closeOpening} />}
    </div>
  );
}
