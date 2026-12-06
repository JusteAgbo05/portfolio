import { useLanguage } from '../i18n/LanguageContext';

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section
      id="hero"
      className="relative min-h-[calc(100svh-4rem)] overflow-hidden flex items-center py-12"
    >
      <div className="relative z-10 px-6 max-w-6xl mx-auto w-full grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.75fr)] lg:items-center">
        <div>
          <p
            className="text-xs tracking-widest mb-4"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--cyan)' }}
          >
            {t.hero.eyebrow}
          </p>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-medium mb-6 max-w-2xl"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--text)' }}
          >
            {t.hero.title}
          </h1>
          <p
            className="text-base max-w-xl leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            {t.hero.subtitle}
          </p>
          <a
            href="#a-propos"
            className="inline-flex items-center justify-center mt-8 px-5 py-3 rounded-md text-sm font-medium transition-transform hover:-translate-y-0.5"
            style={{ fontFamily: 'var(--font-display)', background: 'var(--amber)', color: 'var(--bg)' }}
          >
            {t.hero.primaryCta}
          </a>
        </div>

        <figure
          className="relative w-44 sm:w-56 lg:w-full max-w-sm mx-auto"
          style={{ border: '1px solid var(--line)', background: 'var(--surface)' }}
        >
          <img
            src="/photos/photo_3.jpg"
            alt={t.hero.portraitAlt}
            className="block w-full aspect-[4/5] object-cover"
            fetchPriority="high"
            style={{ objectPosition: 'center 30%' }}
          />
          <figcaption
            className="absolute bottom-0 inset-x-0 px-4 py-3 text-xs"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--text)', background: 'var(--header-bg)', backdropFilter: 'blur(8px)' }}
          >
            Juste Vivien Sèdjro AGBO
          </figcaption>
        </figure>
      </div>

      <div
        className="absolute bottom-5 left-6 z-10 text-xs"
        style={{ fontFamily: 'var(--font-display)', color: 'var(--text-muted)' }}
      >
        {t.hero.scroll}
      </div>
    </section>
  );
}
