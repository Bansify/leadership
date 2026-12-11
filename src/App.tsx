import { useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { ProfileSection } from './components/ProfileSection';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader, SiteSidebar } from './components/SiteHeader';
import { PEOPLE, personBySlug } from './data/profileData';

/**
 * Seven routes on one host, resolved from the path: "/" is the overview and every person has a
 * directory of their own. No router dependency — the prerenderer writes the same paths as
 * static files, so a deep link works on first paint and on refresh.
 */
function currentSlug(): string {
  const forced = (globalThis as { __ROUTE_SLUG__?: string }).__ROUTE_SLUG__;
  if (typeof forced === 'string') return forced;
  if (typeof window === 'undefined') return '';
  return window.location.pathname.replace(/^\/+|\/+$/g, '');
}

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const slug = currentSlug();
  const person = slug ? personBySlug(slug) : undefined;

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <SiteSidebar activeSlug={slug} />

      <div className="app-workspace">
        <SiteHeader
          activeSlug={slug}
          activePerson={person}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <main className="app-main" id="main-content">
          {person ? (
            <ProfileSection person={person} />
          ) : (
            <HeroSection
              searchQuery={searchQuery}
              onClearSearch={() => setSearchQuery('')}
            />
          )}
        </main>

        <SiteFooter />
      </div>
    </div>
  );
}

export { PEOPLE };
