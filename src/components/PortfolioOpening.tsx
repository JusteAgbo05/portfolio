import { lazy, Suspense, useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { Play } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { NameSignature } from './NameSignature';
import './portfolio-opening.css';

const Hero3D = lazy(() => import('./hero/Hero3D').then(({ Hero3D }) => ({ default: Hero3D })));
const PHOTOS = ['/photos/photo_1.jpg', '/photos/photo_2.jpg', '/photos/photo_3.jpg'];
const LETTER_STAGGER_MS = 55;
const NAME_START_DELAY_MS = 180;

interface PortfolioOpeningProps {
  onEnter: () => void;
}

export function PortfolioOpening({ onEnter }: PortfolioOpeningProps) {
  const { t } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [hoveredPhoto, setHoveredPhoto] = useState<number | null>(null);
  const [focusedPhoto, setFocusedPhoto] = useState<number | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    dialog.showModal();

    function handleEnter(event: KeyboardEvent) {
      if (event.key !== 'Enter') return;
      const target = event.target;
      if (target instanceof HTMLElement && target.closest('button, a, input, select, textarea')) return;
      closeOpening();
    }

    window.addEventListener('keydown', handleEnter);
    return () => window.removeEventListener('keydown', handleEnter);
  }, [onEnter]);

  useEffect(() => () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
  }, []);

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setReducedMotion(motionPreference.matches);

    motionPreference.addEventListener('change', updatePreference);
    return () => motionPreference.removeEventListener('change', updatePreference);
  }, []);

  function closeOpening(withMusic = false) {
    if (isClosing) return;

    if (withMusic) {
      window.dispatchEvent(new Event('portfolio:music-play'));
    }

    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(onEnter, reducedMotion ? 80 : 780);
  }

  function handleBackdrop(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) closeOpening();
  }

  return (
    <dialog
      ref={dialogRef}
      className="portfolio-opening"
      aria-label={t.intro.name}
      onCancel={(event) => {
        event.preventDefault();
        closeOpening();
      }}
      onClick={handleBackdrop}
      data-closing={isClosing ? 'true' : 'false'}
    >
      <div className="portfolio-opening__door portfolio-opening__door--left" aria-hidden="true" />
      <div className="portfolio-opening__door portfolio-opening__door--right" aria-hidden="true" />
      <div className="portfolio-opening__neural" aria-hidden="true">
        {!reducedMotion && (
          <Suspense fallback={null}>
            <Hero3D progress={0} />
          </Suspense>
        )}
      </div>

      <div className="portfolio-opening__grain" aria-hidden="true" />

      <div className="portfolio-opening__content">
        <p className="portfolio-opening__eyebrow">{t.intro.eyebrow}</p>
        <div className="portfolio-opening__identity">
          <h1 className="portfolio-opening__name">
            <span className="portfolio-opening__sr-only">{t.intro.name}</span>
            <span className="portfolio-opening__name-line" aria-hidden="true">
              {Array.from(t.intro.name.split(' ')[0]).map((letter, index) => (
                <span
                  key={`${letter}-${index}`}
                  className="portfolio-opening__letter"
                  style={{ '--letter-delay': `${NAME_START_DELAY_MS + index * LETTER_STAGGER_MS}ms` } as CSSProperties}
                >
                  {letter}
                </span>
              ))}
            </span>
            <span className="portfolio-opening__name-line portfolio-opening__name-line--accent" aria-hidden="true">
              {Array.from(t.intro.name.split(' ').slice(1).join(' ')).map((letter, index) => (
                <span
                  key={`${letter}-${index}`}
                  className="portfolio-opening__letter"
                  style={{ '--letter-delay': `${NAME_START_DELAY_MS + (t.intro.name.split(' ')[0].length + index) * LETTER_STAGGER_MS}ms` } as CSSProperties}
                >
                  {letter}
                </span>
              ))}
            </span>
          </h1>
          <div className="portfolio-opening__gallery" role="group" aria-label={t.intro.photosLabel}>
            {PHOTOS.map((photo, index) => (
              <button
                key={photo}
                type="button"
                className={[
                  'portfolio-opening__frame',
                  `portfolio-opening__frame--${index + 1}`,
                  hoveredPhoto === index || focusedPhoto === index || selectedPhoto === index
                    ? 'portfolio-opening__frame--active'
                    : '',
                ].filter(Boolean).join(' ')}
                aria-label={`${t.intro.selectPhoto} ${index + 1}`}
                aria-pressed={selectedPhoto === index}
                onMouseEnter={() => setHoveredPhoto(index)}
                onMouseLeave={() => setHoveredPhoto(null)}
                onFocus={() => setFocusedPhoto(index)}
                onBlur={() => setFocusedPhoto(null)}
                onClick={() => setSelectedPhoto(index)}
              >
                <img
                  src={photo}
                  alt={t.intro.photoAlt}
                  fetchPriority={index === 0 ? 'high' : undefined}
                />
                <span className="portfolio-opening__frame-caption">{`0${index + 1} / ${PHOTOS.length}`}</span>
              </button>
            ))}
          </div>
        </div>
        <p className="portfolio-opening__role">{t.intro.role}</p>

        <div className="portfolio-opening__actions">
          <button type="button" className="portfolio-opening__enter" onClick={() => closeOpening(true)}>
            <Play size={14} aria-hidden="true" />
            <span>{t.intro.enterWithMusic}</span>
          </button>
          <button type="button" className="portfolio-opening__enter portfolio-opening__enter--quiet" onClick={() => closeOpening()}>
            <span>{t.intro.enterWithoutMusic}</span>
          </button>
        </div>
      </div>

      <NameSignature className="portfolio-opening__monogram" />
      <span className="portfolio-opening__hint" aria-hidden="true">{t.intro.keyboardHint}</span>
    </dialog>
  );
}
