import { ArrowUp, Eye } from 'lucide-react';
import { FaEnvelope,FaGithub, FaLinkedin } from 'react-icons/fa';
import { useEffect, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { socialLinks } from '../data/socialLinks';
import { NameSignature } from './NameSignature';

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

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <footer className="portfolio-footer" style={{ borderTop: '1px solid var(--line)' }}>
      <div className="portfolio-footer__inner">
        <div className="portfolio-footer__identity">
          <NameSignature className="portfolio-footer__mark" />
          <div>
            <p className="portfolio-footer__role">
              {lang === 'fr' ? 'Développeur Full-Stack & ML Engineer' : 'Full-Stack Developer & ML Engineer'}
            </p>
            <p className="portfolio-footer__credit">{t.footer.credit}</p>
          </div>
        </div>

        <div className="portfolio-footer__actions">
          {views !== null && (
            <span className="portfolio-footer__views">
              <Eye size={14} aria-hidden="true" />
              {t.footer.views}: {views.toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-US')}
            </span>
          )}
          <div className="portfolio-footer__socials">
          <a className="portfolio-footer__social" aria-label="GitHub" href={socialLinks.github} target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)' }}>
            <FaGithub size={18} />
          </a>
          <a className="portfolio-footer__social" aria-label="LinkedIn" href={socialLinks.linkedin} target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)' }}>
            <FaLinkedin size={18} />
          </a>
          <a className="portfolio-footer__social" aria-label="Envoyer un email" href={`mailto:${socialLinks.email}`} style={{ color: 'var(--text-secondary)' }}>
            <FaEnvelope size={18} />
          </a>
          </div>
          <button
            type="button"
            className="portfolio-footer__top"
            onClick={scrollToTop}
            aria-label={lang === 'fr' ? 'Retour en haut de page' : 'Back to top'}
            title={lang === 'fr' ? 'Retour en haut' : 'Back to top'}
          >
            <ArrowUp size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
