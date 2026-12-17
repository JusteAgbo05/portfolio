import { FaEnvelope,FaGithub, FaLinkedin } from 'react-icons/fa';
import { useEffect, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { socialLinks } from '../data/socialLinks';

export function Footer() {
  const { t, lang } = useLanguage();
  const [views, setViews] = useState<number | null>(null);

  useEffect(() => {
    let active = true;

    fetch('/api/views')
      .then(async (response) => {
        if (!response.ok) return null;
        return (await response.json()) as { views?: number };
      })
      .then((result) => {
        if (active && typeof result?.views === 'number') setViews(result.views);
      })
      .catch(() => undefined);

    return () => {
      active = false;
    };
  }, []);

  return (
    <footer className="px-6 py-8" style={{ borderTop: '0.5px solid var(--line)' }}>
      <div className="max-w-screen-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <p
            className="text-xs"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--text-muted)' }}
          >
            {t.footer.credit}
          </p>
          {views !== null && (
            <p
              className="text-xs"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--text-muted)' }}
            >
              {t.footer.views}: {views.toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-US')}
            </p>
          )}
        </div>

        <div className="flex items-center gap-3">
          <a aria-label="GitHub" href={socialLinks.github} target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)' }}>
            <FaGithub size={18} />
          </a>
          <a aria-label="LinkedIn" href={socialLinks.linkedin} target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)' }}>
            <FaLinkedin size={18} />
          </a>
          <a aria-label="Envoyer un email" href={`mailto:${socialLinks.email}`} style={{ color: 'var(--text-secondary)' }}>
            <FaEnvelope size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
