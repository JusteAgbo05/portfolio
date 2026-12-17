import { Routes, Route } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { NotFoundPage } from './pages/NotFoundPage';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadingTimer = window.setTimeout(() => setIsLoading(false), 850);
    return () => window.clearTimeout(loadingTimer);
  }, []);

  return (
    <>
      {isLoading && (
        <div className="neural-loader" role="status" aria-label="Chargement du portfolio">
          <svg className="neural-loader__network" viewBox="0 0 100 100" aria-hidden="true">
            <g className="neural-loader__connections">
              <path d="M50 50 21 29M50 50 78 25M50 50 82 66M50 50 51 84M50 50 19 70M21 29 78 25M78 25 82 66M82 66 51 84M51 84 19 70M19 70 21 29" />
            </g>
            <g className="neural-loader__nodes">
              <circle cx="50" cy="50" r="7" />
              <circle cx="21" cy="29" r="4" />
              <circle cx="78" cy="25" r="4.5" />
              <circle cx="82" cy="66" r="3.5" />
              <circle cx="51" cy="84" r="4" />
              <circle cx="19" cy="70" r="4.5" />
            </g>
          </svg>
          <span className="neural-loader__label" aria-hidden="true">AG / INIT</span>
        </div>
      )}
      <a className="skip-link" href="#main-content">
        Aller au contenu principal
      </a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projets/:id" element={<ProjectDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
