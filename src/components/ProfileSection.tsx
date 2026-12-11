import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  MapPin,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import {
  BANSIFY_BROWSER_ICON,
  BANSIFY_LOGO,
  PEOPLE,
  SITE,
  type Person,
  type PortfolioProject,
} from '../data/profileData';
import { SkillGlyph, SocialBrandIcon } from './PortfolioIcons';
import { ScallopBadge } from './ScallopBadge';

interface ProfileSectionProps {
  person: Person;
}

const SECTION_LINKS = [
  { id: 'about', href: '#about', label: 'About' },
  { id: 'skills', href: '#skills', label: 'Skills' },
  { id: 'projects', href: '#projects', label: 'Projects' },
  { id: 'journey', href: '#journey', label: 'Journey' },
  { id: 'education', href: '#education', label: 'Education' },
  { id: 'services', href: '#services', label: 'Services' },
  { id: 'contact', href: '#contact', label: 'Contact' },
];

export function ProfileSection({ person }: ProfileSectionProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeSectionId, setActiveSectionId] = useState('about');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [copied, setCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formKind, setFormKind] = useState(person.inquiryOptions[0] ?? 'Project collaboration');
  const [formDetails, setFormDetails] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const toastTimerRef = useRef<number | null>(null);
  const closeModalBtnRef = useRef<HTMLButtonElement>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage('');
    }, 2800);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  // Gentle cycling role subtitle (SSR-safe: always starts at index 0)
  useEffect(() => {
    if (person.taglineRoles.length <= 1) return undefined;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return undefined;

    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % person.taglineRoles.length);
    }, 2800);

    return () => window.clearInterval(interval);
  }, [person.taglineRoles]);

  // Reading progress bar + back-to-top visibility + scroll-spy active section
  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0);
      setShowBackToTop(scrollTop > 480);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });

    let observer: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries.find((entry) => entry.isIntersecting);
          if (visible?.target.id) {
            setActiveSectionId(visible.target.id);
          }
        },
        { rootMargin: '-30% 0px -55% 0px' },
      );

      for (const item of SECTION_LINKS) {
        const element = document.getElementById(item.id);
        if (element) observer.observe(element);
      }
    }

    return () => {
      window.removeEventListener('scroll', updateScroll);
      observer?.disconnect();
    };
  }, []);

  // Modal keyboard & scroll handling
  useEffect(() => {
    if (!selectedProject) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeModalBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  const index = PEOPLE.findIndex((candidate) => candidate.slug === person.slug);
  const previousPerson = PEOPLE[(index - 1 + PEOPLE.length) % PEOPLE.length];
  const nextPerson = PEOPLE[(index + 1) % PEOPLE.length];

  const filteredProjects =
    activeCategory === 'all'
      ? person.projects
      : person.projects.filter((project) => project.category === activeCategory);

  const handleCopyProfileLink = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(`${SITE.url}/${person.slug}/`);
      }
      setCopied(true);
      showToast('Portfolio link copied');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formName.trim() || !formEmail.trim() || !formDetails.trim()) {
      showToast('Please fill in your name, email, and project details.');
      return;
    }

    setFormSubmitted(true);

    if (person.contactEmail) {
      const subject = encodeURIComponent(`[${person.handle}] ${formKind} — ${formName.trim()}`);
      const body = encodeURIComponent(
        `Name: ${formName.trim()}\nEmail: ${formEmail.trim()}\nTopic: ${formKind}\n\n${formDetails.trim()}`,
      );
      window.location.href = `mailto:${person.contactEmail}?subject=${subject}&body=${body}`;
      showToast('Opening your email app — message prepared!');
    } else {
      showToast(`Thanks ${formName.trim()}! Reach out directly via the social channels above.`);
    }

    setFormName('');
    setFormEmail('');
    setFormDetails('');
  };

  const isFounder = person.slug === 'founder';

  return (
    <article className="portfolio-page" aria-labelledby="profile-heading">
      {/* Subtle 2px top reading progress bar */}
      <div
        className="reading-progress-bar"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      {/* Top breadcrumb + section quick jump */}
      <div className="portfolio-top-bar">
        <a className="back-link" href="/">
          <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
          <span>All leadership</span>
        </a>

        <nav className="portfolio-jump-nav" aria-label="Portfolio sections">
          {SECTION_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`jump-link${activeSectionId === item.id ? ' is-active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      {/* 1. Split Hero Portfolio Card */}
      <section className="portfolio-hero-card">
        <div className="card-blob" aria-hidden="true" />

        <div className="portfolio-hero-grid">
          <div className="portfolio-hero-copy">
            <div className="portfolio-loc-line">
              <MapPin size={14} strokeWidth={2} aria-hidden="true" />
              <span>
                {person.handle} · {person.location}
              </span>
            </div>

            <h1 id="profile-heading" className="portfolio-display-name">
              <span>{person.firstName}</span>
              {person.lastName ? <span className="name-accent">{person.lastName}</span> : null}
            </h1>

            <p className="portfolio-role-cycle" aria-live="polite">
              <span>{person.taglineRoles[roleIndex] ?? person.role}</span>
            </p>

            {/* Professional role at Bansify card (with sky-blue Bansify logo) */}
            <a
              className="bansify-role-chip"
              href={SITE.orgUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                className="brand-logo-img brand-logo-sm"
                src={BANSIFY_LOGO}
                alt="Bansify logo"
                width={42}
                height={42}
              />
              <span className="bansify-role-copy">
                <small>Professional role</small>
                <strong>{person.role}</strong>
                <span>at Bansify.com ↗</span>
              </span>
            </a>

            <p className="portfolio-hero-bio">{person.heroBio}</p>

            <div className="hero-cta-row">
              <a className="mint-pill-btn" href="#projects">
                Explore my work
                <ArrowRight size={16} strokeWidth={2.1} aria-hidden="true" />
              </a>
              <a className="surface-pill-btn" href="#contact">
                Start a conversation
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <button
                type="button"
                className="surface-pill-btn"
                onClick={handleCopyProfileLink}
                aria-label={`Copy ${person.name}'s portfolio link`}
              >
                {copied ? (
                  <>
                    <Check size={15} strokeWidth={2.2} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={15} strokeWidth={2} aria-hidden="true" />
                    <span>Share</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right visual panel */}
          <div className="portfolio-hero-visual">
            {person.portraits?.hero ? (
              <div className="portrait-stage">
                <div className="portrait-frame">
                  <img
                    src={person.portraits.hero}
                    alt={person.portraits.heroAlt}
                    width={360}
                    height={440}
                    fetchPriority="high"
                  />
                </div>
                {isFounder ? (
                  <div className="portrait-browser-bar">
                    <img
                      src={BANSIFY_BROWSER_ICON}
                      alt="Bansify Browser icon"
                      width={34}
                      height={34}
                    />
                    <span className="portrait-browser-copy">
                      <strong>99% Bansify Browser</strong>
                      <span>Dual Engine · Firefox &amp; Chrome</span>
                    </span>
                  </div>
                ) : (
                  <div className="portrait-caption-bar">
                    <img
                      className="brand-logo-img brand-logo-mini"
                      src={BANSIFY_LOGO}
                      alt=""
                      width={24}
                      height={24}
                    />
                    <span>{person.focusSummary}</span>
                  </div>
                )}
              </div>
            ) : (
              <div className="identity-stage">
                <ScallopBadge tone={person.tone} size="xl" lobes={10}>
                  <span className="monogram-xl">{person.initials}</span>
                </ScallopBadge>
                <p className="stage-kicker">{person.handle}</p>
                <h2>{person.name}</h2>
                <p className="stage-role">{person.role}</p>
                <p className="stage-desc">{person.focusSummary}</p>
                <div className="stage-bansify-strip">
                  <img
                    className="brand-logo-img brand-logo-mini"
                    src={BANSIFY_LOGO}
                    alt=""
                    width={24}
                    height={24}
                  />
                  <span>{person.availability}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="portfolio-metrics-bar">
          {person.metrics.map((metric) => (
            <div className="portfolio-metric-item" key={metric.label}>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Bansify Role Spotlight Card */}
      <section className="bansify-banner-card" aria-label="Role at Bansify">
        <div className="bansify-banner-logos">
          <img
            className="brand-logo-img brand-logo-lg"
            src={BANSIFY_LOGO}
            alt="Bansify logo"
            width={68}
            height={68}
            loading="lazy"
            decoding="async"
          />
          {person.bansifySpotlight.showBrowserIcon ? (
            <img
              className="browser-logo-companion"
              src={BANSIFY_BROWSER_ICON}
              alt="Bansify Browser icon"
              width={64}
              height={64}
              loading="lazy"
              decoding="async"
            />
          ) : null}
        </div>

        <div className="bansify-banner-body">
          <h2>
            {person.bansifySpotlight.headline}{' '}
            <span className="text-accent">{person.bansifySpotlight.highlight}</span>
          </h2>
          <p>{person.bansifySpotlight.description}</p>
          <p className="bansify-focus-line">
            {person.bansifySpotlight.focusAreas.join('  ·  ')}
          </p>
        </div>

        <div className="bansify-banner-cta">
          <a
            className="surface-pill-btn"
            href={person.bansifySpotlight.ctaUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{person.bansifySpotlight.ctaLabel}</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* 3. About Section */}
      <section className="portfolio-section" id="about" aria-labelledby="about-heading">
        <div className="portfolio-section-head">
          <h2 id="about-heading">{person.aboutHeading}</h2>
          <p>{person.aboutSubtitle}</p>
        </div>

        <div className="about-grid">
          <div className="about-identity-card">
            {person.portraits?.about ? (
              <div className="about-photo-wrap">
                <img
                  src={person.portraits.about}
                  alt={person.portraits.aboutAlt}
                  loading="lazy"
                  decoding="async"
                  width={260}
                  height={260}
                />
              </div>
            ) : (
              <div className="about-badge-wrap">
                <ScallopBadge tone={person.tone} size="xl" lobes={10}>
                  <span className="monogram-xl">{person.initials}</span>
                </ScallopBadge>
              </div>
            )}
            <h3>{person.name}</h3>
            <p className="about-role-text">{person.role}</p>
            <p className="about-loc-text">{person.location}</p>
          </div>

          <div className="about-story-card">
            {person.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx} className="story-paragraph">
                {paragraph}
              </p>
            ))}

            <div className="traits-row" aria-label="Core traits">
              {person.traits.map((trait) => (
                <span key={trait} className="trait-item">
                  <Sparkles size={13} aria-hidden="true" />
                  <span>{trait}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Skills & Capabilities */}
      <section className="portfolio-section" id="skills" aria-labelledby="skills-heading">
        <div className="portfolio-section-head">
          <h2 id="skills-heading">{person.skillsHeading}</h2>
          <p>{person.skillsSubtitle}</p>
        </div>

        <div className="skills-grid">
          {person.skills.map((skill) => (
            <article className="skill-card" key={skill.title}>
              <ScallopBadge tone={skill.tone} size="sm" lobes={10}>
                <SkillGlyph name={skill.icon} size={19} />
              </ScallopBadge>
              <h3>{skill.title}</h3>
              <p>{skill.description}</p>
              <small>{skill.stack}</small>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Projects & Experiments (Filterable + Modal) */}
      <section className="portfolio-section" id="projects" aria-labelledby="projects-heading">
        <div className="portfolio-section-head">
          <h2 id="projects-heading">Projects &amp; experiments</h2>
          <p>Applications, systems, and concepts built or shaped. Select any card for details.</p>
        </div>

        <div className="project-filter-bar" role="tablist" aria-label="Filter projects by category">
          {person.projectCategories.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filter-tab-btn${isActive ? ' is-active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className={`project-card${project.featured ? ' is-featured' : ''}`}
              tabIndex={0}
              role="button"
              aria-label={`Open details for ${project.title}`}
              onClick={() => setSelectedProject(project)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setSelectedProject(project);
                }
              }}
            >
              <div className="project-card-top">
                {project.image ? (
                  <img
                    className="project-app-icon"
                    src={project.image}
                    alt={`${project.title} icon`}
                    width={46}
                    height={46}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <ScallopBadge tone={project.tone} size="sm" lobes={8}>
                    <span className="monogram-xs">{project.monogram}</span>
                  </ScallopBadge>
                )}
                <span className="project-cat-label">{project.categoryLabel}</span>
              </div>

              <h3>{project.title}</h3>
              <p className="project-summary">{project.summary}</p>
              <p className="project-stack-line">{project.stack.join(' · ')}</p>

              <span className="project-more-cta">
                <span>View details</span>
                <ArrowRight size={14} strokeWidth={2.1} aria-hidden="true" />
              </span>
            </article>
          ))}
        </div>
      </section>

      {/* 6. Developer / Leadership Journey */}
      <section className="portfolio-section" id="journey" aria-labelledby="journey-heading">
        <div className="portfolio-section-head">
          <h2 id="journey-heading">My journey</h2>
          <p>{person.journeySubtitle}</p>
        </div>

        <ol className="journey-timeline">
          {person.journey.map((step, idx) => (
            <li className="journey-item" key={`${step.phase}-${idx}`}>
              <span className="journey-node" aria-hidden="true" />
              <div className="journey-card">
                <small>{step.phase}</small>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 7. Education & Learning */}
      <section className="portfolio-section" id="education" aria-labelledby="education-heading">
        <div className="portfolio-section-head">
          <h2 id="education-heading">Education &amp; learning</h2>
          <p>{person.educationSubtitle}</p>
        </div>

        <div className="education-grid">
          {person.education.map((item, idx) => (
            <article className="education-card" key={`${item.title}-${idx}`}>
              <span className="education-index">{String(idx + 1).padStart(2, '0')}</span>
              <div className="education-copy">
                <h3>{item.title}</h3>
                <p>{item.institution}</p>
                {item.note ? <span className="education-note">{item.note}</span> : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 8. What I Can Build / Services */}
      <section className="portfolio-section" id="services" aria-labelledby="services-heading">
        <div className="portfolio-section-head">
          <h2 id="services-heading">What I can build</h2>
          <p>{person.servicesSubtitle}</p>
        </div>

        <div className="services-grid">
          {person.services.map((service) => (
            <article className="service-card" key={service.title}>
              <ScallopBadge tone={service.tone} size="sm" lobes={10}>
                <SkillGlyph name={service.icon} size={18} />
              </ScallopBadge>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 9. Technology Stack */}
      <section className="portfolio-section" aria-labelledby="tech-heading">
        <div className="portfolio-section-head">
          <h2 id="tech-heading">Technologies &amp; tools</h2>
          <p>Languages, frameworks, platforms, and systems used across everyday builds.</p>
        </div>

        <div className="tech-grid">
          {person.technologies.map((tech) => (
            <div className="tech-tile" key={tech}>
              {tech}
            </div>
          ))}
        </div>
      </section>

      {/* 10. Core Values + Lifestyle Banner */}
      <section className="portfolio-section" aria-labelledby="values-heading">
        <div className="portfolio-section-head">
          <h2 id="values-heading">What drives me</h2>
          <p>{person.valuesSubtitle}</p>
        </div>

        <div className="values-grid">
          {person.values.map((val) => (
            <article className="value-card" key={val.title}>
              <span className="value-num">{val.number}</span>
              <h3>{val.title}</h3>
              <p>{val.description}</p>
            </article>
          ))}
        </div>

        <div className="lifestyle-banner">
          {person.portraits?.outdoors ? (
            <div className="lifestyle-photo">
              <img
                src={person.portraits.outdoors}
                alt={person.portraits.outdoorsAlt ?? `${person.name} outdoors`}
                loading="lazy"
                decoding="async"
                width={360}
                height={240}
              />
            </div>
          ) : (
            <div className="lifestyle-emblem">
              <img
                className="brand-logo-img brand-logo-lg"
                src={isFounder ? BANSIFY_BROWSER_ICON : BANSIFY_LOGO}
                alt={isFounder ? 'Bansify Browser' : 'Bansify logo'}
                width={68}
                height={68}
                loading="lazy"
                decoding="async"
              />
            </div>
          )}
          <div className="lifestyle-copy">
            <h3>
              {person.lifestyleHeading}{' '}
              <span className="text-accent">{person.lifestyleHighlight}</span>
            </h3>
            <p>{person.lifestyleCaption}</p>
          </div>
        </div>
      </section>

      {/* 11. Find Me Online (Social Links + Bansify) */}
      <section className="portfolio-section" id="social" aria-labelledby="social-heading">
        <div className="portfolio-section-head">
          <h2 id="social-heading">Find me online</h2>
          <p>Follow work, ideas, experiments, and Bansify updates across these platforms.</p>
        </div>

        <div className="socials-grid">
          {person.socials.map((item) => {
            const hasUrl = Boolean(item.url);
            return (
              <a
                key={item.platform}
                className="social-card"
                href={item.url ?? '#social'}
                target={hasUrl ? '_blank' : undefined}
                rel={hasUrl ? 'noopener noreferrer' : undefined}
                onClick={(event) => {
                  if (!hasUrl) {
                    event.preventDefault();
                    showToast(`${item.platform} link is coming soon`);
                  }
                }}
              >
                <SocialBrandIcon platform={item.platform} />
                <span className="social-copy">
                  <strong>{item.platform}</strong>
                  <small>{item.subtitle}</small>
                </span>
                <ArrowUpRight className="social-arrow" size={16} aria-hidden="true" />
              </a>
            );
          })}

          {/* Dedicated Bansify link with the new sky-blue logo */}
          <a
            className="social-card"
            href={SITE.orgUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              className="brand-logo-img brand-logo-social"
              src={BANSIFY_LOGO}
              alt="Bansify logo"
              width={40}
              height={40}
              loading="lazy"
              decoding="async"
            />
            <span className="social-copy">
              <strong>Bansify</strong>
              <small>{person.shortRole}</small>
            </span>
            <ArrowUpRight className="social-arrow" size={16} aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* 12. Let's Build Something (Contact Section) */}
      <section className="portfolio-section" id="contact" aria-labelledby="contact-heading">
        <div className="portfolio-section-head">
          <h2 id="contact-heading">Let&rsquo;s build something</h2>
          <p>Have an idea, product collaboration, or question in mind? Share a few details below.</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info-card">
            <h3>Ideas become better when we build together.</h3>
            <p>
              For project discussions, Bansify collaborations, engineering conversations, and new
              opportunities, reach out anytime.
            </p>

            <dl className="contact-meta-list">
              <div>
                <dt>Location</dt>
                <dd>{person.location}</dd>
              </div>
              <div>
                <dt>Availability</dt>
                <dd>{person.availability}</dd>
              </div>
              <div>
                <dt>Focus</dt>
                <dd>{person.focusSummary}</dd>
              </div>
            </dl>
          </div>

          <form className="contact-form-card" onSubmit={handleFormSubmit} noValidate>
            <div className="form-row-two">
              <label className="form-field">
                <span>Your name</span>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(event) => setFormName(event.target.value)}
                  placeholder="Enter your name"
                  autoComplete="name"
                />
              </label>

              <label className="form-field">
                <span>Email address</span>
                <input
                  type="email"
                  required
                  value={formEmail}
                  onChange={(event) => setFormEmail(event.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </label>
            </div>

            <label className="form-field">
              <span>What do you need?</span>
              <select
                value={formKind}
                onChange={(event) => setFormKind(event.target.value)}
              >
                {person.inquiryOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label className="form-field">
              <span>Project details</span>
              <textarea
                rows={4}
                required
                value={formDetails}
                onChange={(event) => setFormDetails(event.target.value)}
                placeholder="Tell me about your idea..."
              />
            </label>

            <div className="form-footer-row">
              <button type="submit" className="mint-pill-btn">
                <span>Send message</span>
                <Send size={15} strokeWidth={2.1} aria-hidden="true" />
              </button>
              {formSubmitted ? (
                <span className="form-sent-note">Message ready — thank you for reaching out!</span>
              ) : null}
            </div>
          </form>
        </div>
      </section>

      {/* Previous / Next Leader Pager */}
      <nav className="profile-pager" aria-label="Other team portfolios">
        <a className="pager-card" href={`/${previousPerson.slug}/`}>
          <span className="pager-dir">
            <ArrowLeft size={14} aria-hidden="true" />
            Previous portfolio
          </span>
          <strong>{previousPerson.name}</strong>
          <span className="pager-role">{previousPerson.role}</span>
        </a>

        <a className="pager-card pager-card-next" href={`/${nextPerson.slug}/`}>
          <span className="pager-dir">
            Next portfolio
            <ArrowRight size={14} aria-hidden="true" />
          </span>
          <strong>{nextPerson.name}</strong>
          <span className="pager-role">{nextPerson.role}</span>
        </a>
      </nav>

      {/* Back to top floating button */}
      {showBackToTop ? (
        <button
          type="button"
          className="back-to-top-btn"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <ArrowUp size={18} strokeWidth={2.1} aria-hidden="true" />
        </button>
      ) : null}

      {/* Accessible Project Detail Modal */}
      {selectedProject ? (
        <div
          className="modal-layer"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <button
            type="button"
            className="modal-backdrop"
            aria-label="Close project details"
            onClick={() => setSelectedProject(null)}
          />
          <div className="modal-card">
            <div className="modal-head">
              <div className="modal-title-group">
                {selectedProject.image ? (
                  <img
                    className="project-app-icon"
                    src={selectedProject.image}
                    alt={`${selectedProject.title} icon`}
                    width={52}
                    height={52}
                  />
                ) : (
                  <ScallopBadge tone={selectedProject.tone} size="md" lobes={10}>
                    <span className="monogram-md">{selectedProject.monogram}</span>
                  </ScallopBadge>
                )}
                <div>
                  <span className="project-cat-label">{selectedProject.categoryLabel}</span>
                  <h3 id="project-modal-title">{selectedProject.title}</h3>
                </div>
              </div>

              <button
                ref={closeModalBtnRef}
                type="button"
                className="modal-close-btn"
                aria-label="Close dialog"
                onClick={() => setSelectedProject(null)}
              >
                <X size={18} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            <p className="modal-details">{selectedProject.details}</p>

            <div className="modal-stack-row">
              {selectedProject.stack.map((tech) => (
                <span key={tech} className="modal-stack-item">
                  {tech}
                </span>
              ))}
            </div>

            <div className="modal-actions">
              {selectedProject.link ? (
                <a
                  className="mint-pill-btn"
                  href={selectedProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{selectedProject.linkLabel ?? 'Open project'}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ) : null}
              <button
                type="button"
                className="surface-pill-btn"
                onClick={() => setSelectedProject(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Non-blocking Toast */}
      {toastMessage ? (
        <div className="portfolio-toast" role="status" aria-live="polite">
          {toastMessage}
        </div>
      ) : null}
    </article>
  );
}
