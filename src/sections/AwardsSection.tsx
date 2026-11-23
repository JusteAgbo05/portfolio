import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { awards, type Award } from '../data/awards';
import { useLanguage } from '../i18n/LanguageContext';
import { CertificateCard } from '../components/CertificateCard';
import { CertificateLightbox } from '../components/CertificateLightbox';
import './awards-carousel.css';

export function AwardsSection() {
  const { t, lang } = useLanguage();
  const [selected, setSelected] = useState<Award | null>(null);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 }
    );
    observer.observe(carousel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener('change', updatePreference);
    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    if (paused || hovered || focused || !inView || reducedMotion || selected) return;

    const timer = window.setInterval(() => {
      const carousel = carouselRef.current;
      const track = carousel?.firstElementChild;
      const firstCard = track?.firstElementChild;
      if (!carousel || !(track instanceof HTMLElement) || !(firstCard instanceof HTMLElement)) return;

      const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
      const step = firstCard.getBoundingClientRect().width + gap;
      const maxScroll = carousel.scrollWidth - carousel.clientWidth;

      if (carousel.scrollLeft + step >= maxScroll - 8) {
        carousel.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        carousel.scrollBy({ left: step, behavior: 'smooth' });
      }
    }, 5000);

    return () => window.clearInterval(timer);
  }, [paused, hovered, focused, inView, reducedMotion, selected]);

  function localize(award: Award) {
    return {
      title: lang === 'en' && award.titleEn ? award.titleEn : award.title,
      description: lang === 'en' && award.descriptionEn ? award.descriptionEn : award.description,
      date: lang === 'en' && award.dateEn ? award.dateEn : award.date,
    };
  }

  function scrollCertificates(direction: -1 | 1) {
    const carousel = carouselRef.current;
    if (!carousel) return;
    setPaused(true);
    carousel.scrollBy({ left: direction * carousel.clientWidth * 0.8, behavior: 'smooth' });
  }

  return (
    <section id="distinctions" className="px-6 py-24 max-w-6xl mx-auto">
      <p
        className="text-xs tracking-widest mb-3"
        style={{ fontFamily: 'var(--font-display)', color: 'var(--cyan)' }}
      >
        {t.awards.eyebrow}
      </p>
      <h2 className="text-2xl font-medium mb-2" style={{ color: 'var(--text)' }}>
        {t.awards.title}
      </h2>
      <p className="text-sm mb-12" style={{ color: 'var(--text-secondary)' }}>
        {t.awards.subtitle}
      </p>

      {awards.length === 0 ? (
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          {t.awards.empty}
        </p>
      ) : (
        <div>
          <div className="flex justify-end gap-2 mb-4">
            <button
              type="button"
              aria-label={paused ? t.awards.play : t.awards.pause}
              aria-pressed={paused}
              onClick={() => setPaused((value) => !value)}
              className="w-10 h-10 inline-flex items-center justify-center rounded-full"
              style={{ color: 'var(--text)', border: '0.5px solid var(--line)' }}
            >
              {paused ? <Play size={16} /> : <Pause size={16} />}
            </button>
            <button
              type="button"
              aria-label={t.awards.previous}
              aria-controls="awards-carousel"
              onClick={() => scrollCertificates(-1)}
              className="w-10 h-10 inline-flex items-center justify-center rounded-full"
              style={{ color: 'var(--text)', border: '0.5px solid var(--line)' }}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              aria-label={t.awards.next}
              aria-controls="awards-carousel"
              onClick={() => scrollCertificates(1)}
              className="w-10 h-10 inline-flex items-center justify-center rounded-full"
              style={{ color: 'var(--text)', border: '0.5px solid var(--line)' }}
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <div
            id="awards-carousel"
            ref={carouselRef}
            className="awards-carousel -mx-6 px-6"
            role="region"
            aria-label={t.awards.listLabel}
            tabIndex={0}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setFocused(true)}
            onBlur={(event) => {
              const nextTarget = event.relatedTarget;
              if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
                setFocused(false);
              }
            }}
            onWheel={() => setPaused(true)}
            onTouchStart={() => setPaused(true)}
            onPointerDown={(event) => {
              if (event.pointerType === 'mouse') setPaused(true);
            }}
          >
            <div className="awards-carousel-track gap-5">
              {awards.map((award) => {
                const { title, date } = localize(award);
                return (
                  <CertificateCard
                    key={award.id}
                    award={award}
                    title={title}
                    date={date}
                    onOpen={() => setSelected(award)}
                  />
                );
              })}
            </div>
          </div>
        </div>
      )}

      {selected && selected.image && (
        <CertificateLightbox
          image={selected.image}
          title={localize(selected).title}
          description={localize(selected).description}
          date={localize(selected).date}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
}