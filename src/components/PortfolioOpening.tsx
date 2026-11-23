import { lazy, Suspense, useEffect, useRef, type MouseEvent } from 'react';
import { ArrowDown } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import './portfolio-opening.css';

const Hero3D = lazy(() => import('./hero/Hero3D').then(({ Hero3D }) => ({ default: Hero3D })));

interface PortfolioOpeningProps {
  onEnter: () => void;
}

export function PortfolioOpening({ onEnter }: PortfolioOpeningProps) {
  const { t } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    dialog.showModal();

    function handleEnter(event: KeyboardEvent) {
      if (event.key === 'Enter') onEnter();
    }

    window.addEventListener('keydown', handleEnter);
    return () => window.removeEventListener('keydown', handleEnter);
  }, [onEnter]);

  function handleBackdrop(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) onEnter();
  }

  return (
    <dialog
      ref={dialogRef}
      className="portfolio-opening"
      aria-label={t.intro.name}
      onCancel={(event) => {
        event.preventDefault();
        onEnter();
      }}
      onClick={handleBackdrop}
    >
      <div className="portfolio-opening__neural" aria-hidden="true">
        <Suspense fallback={null}>
          <Hero3D progress={0} />
        </Suspense>
      </div>

      <div className="portfolio-opening__grain" aria-hidden="true" />

      <div className="portfolio-opening__content">
        <p className="portfolio-opening__eyebrow">{t.intro.eyebrow}</p>
        <div className="portfolio-opening__identity">
          <h1 className="portfolio-opening__name" aria-label={t.intro.name}>
            <span>{t.intro.name.split(' ')[0]}</span>
            <span>{t.intro.name.split(' ').slice(1).join(' ')}</span>
          </h1>
          <figure className="portfolio-opening__portrait">
            <img
              src="/photos/photo_3.jpg"
              alt={t.hero.portraitAlt}
              fetchPriority="high"
            />
          </figure>
        </div>
        <p className="portfolio-opening__role">{t.intro.role}</p>

        <button type="button" className="portfolio-opening__enter" onClick={onEnter}>
          <span>{t.intro.enter}</span>
          <ArrowDown size={16} aria-hidden="true" />
        </button>
      </div>

      <span className="portfolio-opening__monogram" aria-hidden="true">VA</span>
      <span className="portfolio-opening__hint" aria-hidden="true">Entrée</span>
    </dialog>
  );
}
