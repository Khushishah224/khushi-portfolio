import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  useEffect(() => {
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      document.documentElement.dataset.theme = savedTheme;
    }
    document.title = 'Page not found — Khushi Shah';
  }, []);

  return (
    <main className="not-found-page">
      <div className="not-found-topline">
        <a className="not-found-wordmark" href="/" aria-label="Khushi Shah home">KS<span /></a>
        <span>PAGE NOT FOUND</span>
      </div>
      <section className="not-found-content" aria-labelledby="not-found-title">
        <div className="not-found-illustration" aria-hidden="true">
          <span className="not-found-orbit not-found-orbit-one" />
          <span className="not-found-orbit not-found-orbit-two" />
          <span className="not-found-point point-one" />
          <span className="not-found-point point-two" />
          <span className="not-found-point point-three" />
          <strong>404</strong>
          <span className="not-found-coordinate">OFF THE MAP</span>
        </div>
        <p className="not-found-kicker">A small detour</p>
        <h1 id="not-found-title">This page isn’t<br /><em>on the map.</em></h1>
        <p className="not-found-copy">The address may have changed, or the page may have wandered off. Let’s get you back to the portfolio.</p>
        <a className="not-found-home" href="/">
          <ArrowLeft size={17} /> Back to home
        </a>
      </section>
      <footer className="not-found-footer">
        <span>Khushi Shah · Portfolio</span>
        <span>404 / 404</span>
      </footer>
    </main>
  );
}
