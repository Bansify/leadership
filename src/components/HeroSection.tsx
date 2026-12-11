import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Sparkles,
} from 'lucide-react';
import {
  BANSIFY_BROWSER,
  BANSIFY_LOGO,
  BANSIFY_SUITE,
  PEOPLE,
  SITE,
} from '../data/profileData';
import { SkillGlyph } from './PortfolioIcons';
import { ScallopBadge } from './ScallopBadge';

interface HeroSectionProps {
  searchQuery: string;
  onClearSearch: () => void;
}

export function HeroSection({ searchQuery, onClearSearch }: HeroSectionProps) {
  const [copied, setCopied] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredPeople = useMemo(() => {
    if (!normalizedQuery) return PEOPLE;
    return PEOPLE.filter((person) => {
      const haystack = [
        person.name,
        person.handle,
        person.role,
        person.location,
        person.focusSummary,
        person.heroBio,
        ...person.skills.map((s) => `${s.title} ${s.stack}`),
        ...person.projects.map((p) => `${p.title} ${p.summary} ${p.stack.join(' ')}`),
        ...person.technologies,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [normalizedQuery]);

  const handleCopyUrl = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(`${SITE.url}/`);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="overview-section">
      {/* Main Hero Banner */}
      <section className="hero-card hero-card-showcase" aria-labelledby="overview-heading">
        <div className="card-blob" aria-hidden="true" />
        <div className="hero-brand-frame">
          <img
            className="brand-logo-img brand-logo-xl"
            src={BANSIFY_LOGO}
            alt="Bansify sky-blue logo"
            width={76}
            height={76}
          />
        </div>

        <div className="hero-card-body">
          <p className="hero-kicker">{SITE.tagline}</p>
          <h1 id="overview-heading">Bansify Leadership &amp; Builders</h1>
          <p className="hero-card-desc">
            Six builders crafting connected consumer cloud software — from the dual-engine{' '}
            <strong>Bansify Browser</strong> to Account, Mail, Drive, Notes, and AI. Explore our
            flagship browser and visit each team member&rsquo;s full personal portfolio.
          </p>

          <div className="hero-cta-row">
            <a className="mint-pill-btn" href="#team-portfolios">
              Meet the 6 builders
              <ArrowRight size={16} strokeWidth={2.1} aria-hidden="true" />
            </a>
            <a className="surface-pill-btn" href="#bansify-browser">
              Explore Bansify Browser
            </a>
            <div className="hero-copy-row">
              <span className="copy-pill-text">leadership.bansify.com</span>
              <button
                type="button"
                className="copy-pill-btn"
                onClick={handleCopyUrl}
                aria-label="Copy leadership directory link"
              >
                {copied ? (
                  <>
                    <Check size={14} strokeWidth={2.2} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} strokeWidth={2} aria-hidden="true" />
                    <span>Copy link</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Flagship Product Spotlight: Bansify Browser */}
      <section
        className="browser-spotlight-card"
        id="bansify-browser"
        aria-labelledby="browser-heading"
      >
        <div className="browser-spotlight-top">
          <div className="browser-identity">
            <div className="browser-icon-frame">
              <img
                src={BANSIFY_BROWSER.icon}
                alt="Bansify Browser icon"
                width={82}
                height={82}
              />
            </div>

            <div className="browser-intro">
              <p className="browser-kicker">
                <Sparkles size={14} aria-hidden="true" />
                <span>{BANSIFY_BROWSER.subtitle}</span>
              </p>
              <h2 id="browser-heading">{BANSIFY_BROWSER.name}</h2>
              <p className="browser-headline">{BANSIFY_BROWSER.headline}</p>
              <p className="browser-desc">{BANSIFY_BROWSER.description}</p>
            </div>
          </div>

          <div className="browser-actions">
            <a className="mint-pill-btn" href={`/${BANSIFY_BROWSER.builderSlug}/`}>
              Built 99% by {BANSIFY_BROWSER.builderName}
              <ArrowRight size={16} strokeWidth={2.1} aria-hidden="true" />
            </a>
            <a
              className="surface-pill-btn"
              href={SITE.orgUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit bansify.com
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="browser-feature-grid">
          {BANSIFY_BROWSER.features.map((feature) => (
            <article className="browser-feature-item" key={feature.title}>
              <ScallopBadge tone={feature.tone} size="sm" lobes={10}>
                <SkillGlyph name={feature.icon} size={18} />
              </ScallopBadge>
              <div className="browser-feature-copy">
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Team Portfolios Directory */}
      <section
        className="section-block"
        id="team-portfolios"
        aria-labelledby="leadership-grid-heading"
      >
        <div className="section-block-head">
          <div>
            <h2 id="leadership-grid-heading">Leadership &amp; Personal Portfolios</h2>
            <p>
              {normalizedQuery
                ? `Showing ${filteredPeople.length} of ${PEOPLE.length} portfolios matching "${searchQuery.trim()}".`
                : 'Select any team member to explore their projects, skills, journey, education, and contact page.'}
            </p>
          </div>
          {normalizedQuery ? (
            <button type="button" className="surface-pill-btn" onClick={onClearSearch}>
              Reset filter
            </button>
          ) : null}
        </div>

        {filteredPeople.length > 0 ? (
          <div className="leader-grid">
            {filteredPeople.map((person) => (
              <article key={person.slug} className="leader-card">
                <a className="leader-card-link" href={`/${person.slug}/`}>
                  <div className="leader-card-top">
                    {person.portraits?.hero ? (
                      <img
                        className="leader-card-photo"
                        src={person.portraits.hero}
                        alt={person.name}
                        width={54}
                        height={54}
                      />
                    ) : (
                      <ScallopBadge tone={person.tone} size="md" lobes={10}>
                        <span className="monogram-md">{person.initials}</span>
                      </ScallopBadge>
                    )}
                    <span className="leader-project-count">
                      {person.projects.length} projects
                    </span>
                  </div>

                  <div className="leader-card-body">
                    <h3>{person.name}</h3>
                    <p className="leader-card-role">{person.role}</p>
                    <p className="leader-card-owns">{person.overviewTeaser}</p>
                    <p className="leader-card-focus">{person.cardFocusLine}</p>
                  </div>

                  <span className="leader-card-cta">
                    <span>View full portfolio</span>
                    <ArrowRight size={15} strokeWidth={2.1} aria-hidden="true" />
                  </span>
                </a>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-search-card">
            <p>No team portfolio matched &ldquo;{searchQuery.trim()}&rdquo;.</p>
            <button type="button" className="mint-pill-btn" onClick={onClearSearch}>
              Show all six portfolios
            </button>
          </div>
        )}
      </section>

      {/* Bansify Cloud Suite Strip */}
      <section className="section-block" aria-labelledby="ecosystem-heading">
        <div className="section-block-head">
          <div>
            <h2 id="ecosystem-heading">The Bansify Ecosystem</h2>
            <p>One account, one calm design language, connected across every everyday cloud tool.</p>
          </div>
          <a
            className="surface-pill-btn"
            href={SITE.orgUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            bansify.com <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>

        <div className="suite-grid">
          {BANSIFY_SUITE.map((product) => (
            <article className="suite-card" key={product.name}>
              <ScallopBadge tone={product.tone} size="sm" lobes={10}>
                <SkillGlyph name={product.icon} size={18} />
              </ScallopBadge>
              <h3>{product.name}</h3>
              <p>{product.summary}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
