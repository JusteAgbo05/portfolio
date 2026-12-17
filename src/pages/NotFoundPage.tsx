import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';

export function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <section className="not-found-page" aria-labelledby="not-found-title">
      <p className="not-found-page__number" aria-hidden="true">404</p>
      <div className="not-found-page__content">
        <p className="not-found-page__code">{t.notFound.code}</p>
        <h1 id="not-found-title">{t.notFound.title}</h1>
        <Link className="not-found-page__link" to="/">
          <ArrowLeft size={16} aria-hidden="true" />
          {t.notFound.back}
        </Link>
      </div>
    </section>
  );
}