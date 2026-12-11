import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  ChevronLeft,
  Code2,
  Cpu,
  Home,
  Megaphone,
  Menu,
  Search,
  ShieldCheck,
  Terminal,
  Users,
  X,
} from 'lucide-react';
import { BANSIFY_LOGO, PEOPLE, SITE, type Person } from '../data/profileData';
import { ScallopBadge } from './ScallopBadge';
import { ThemeControl } from './ThemeControl';

function RoleIcon({ slug, size = 18 }: { slug: string; size?: number }) {
  switch (slug) {
    case 'founder':
      return <Cpu size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'cofounder':
      return <Briefcase size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'ceo':
      return <ShieldCheck size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'cmo':
      return <Megaphone size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'engineering':
      return <Code2 size={size} strokeWidth={1.85} aria-hidden="true" />;
    case 'gaurav':
      return <Terminal size={size} strokeWidth={1.85} aria-hidden="true" />;
    default:
      return <Users size={size} strokeWidth={1.85} aria-hidden="true" />;
  }
}

interface SidebarContentProps {
  activeSlug: string;
  onNavigate?: () => void;
  onClose?: () => void;
  showCloseButton?: boolean;
  titleId?: string;
}

function SidebarContent({
  activeSlug,
  onNavigate,
  onClose,
  showCloseButton = false,
  titleId,
}: SidebarContentProps) {
  const isOverview = activeSlug === '';

  return (
    <div className="sidebar-inner">
      <div className="sidebar-blob" aria-hidden="true" />

      <div className="sidebar-header">
        <a
          className="sidebar-brand"
          href="/"
          aria-label="Bansify Leadership, overview"
          onClick={onNavigate}
        >
          <img
            className="brand-logo-img brand-logo-sm"
            src={BANSIFY_LOGO}
            alt="Bansify logo"
            width={40}
            height={40}
          />
          <span className="sidebar-brand-title" id={titleId}>
            <strong>{SITE.name}</strong> <span>Leadership</span>
          </span>
        </a>

        {showCloseButton && onClose ? (
          <button
            className="drawer-close-btn"
            type="button"
            aria-label="Close navigation menu"
            onClick={onClose}
          >
            <ChevronLeft size={18} strokeWidth={2} aria-hidden="true" />
          </button>
        ) : null}
      </div>

      <nav className="sidebar-nav" aria-label="Leadership navigation">
        <a
          href="/"
          className={`nav-pill${isOverview ? ' is-active' : ''}`}
          aria-current={isOverview ? 'page' : undefined}
          onClick={onNavigate}
        >
          <span className={`nav-icon${isOverview ? '' : ' nav-icon-blue'}`}>
            <Home size={18} strokeWidth={1.9} aria-hidden="true" />
          </span>
          <span className="nav-label">Overview</span>
          <span className="nav-count" aria-label={`${PEOPLE.length} portfolios`}>
            {PEOPLE.length}
          </span>
        </a>

        <div className="nav-section-label" aria-hidden="true">
          Team portfolios
        </div>

        {PEOPLE.map((person) => {
          const isActive = activeSlug === person.slug;
          return (
            <a
              key={person.slug}
              href={`/${person.slug}/`}
              className={`nav-pill${isActive ? ' is-active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
              onClick={onNavigate}
            >
              <span className={`nav-icon${isActive ? '' : ` nav-icon-${person.tone}`}`}>
                <RoleIcon slug={person.slug} />
              </span>
              <span className="nav-label-stack">
                <span className="nav-label">{person.name}</span>
                <span className="nav-subrole">{person.shortRole}</span>
              </span>
            </a>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-meta-note">
          <span>Browser · Mail · Drive · AI</span>
          <a href={SITE.githubUrl} target="_blank" rel="noopener noreferrer">
            GitHub <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>

        <div className="sidebar-account-card">
          <a
            className="sidebar-account-info"
            href={SITE.orgUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              className="brand-logo-img brand-logo-xs"
              src={BANSIFY_LOGO}
              alt="Bansify"
              width={36}
              height={36}
            />
            <span className="sidebar-account-text">
              <strong>{SITE.name}</strong>
              <span>bansify.com</span>
            </span>
          </a>
          <ThemeControl />
        </div>
      </div>
    </div>
  );
}

interface SiteHeaderProps {
  activeSlug: string;
  activePerson?: Person;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export function SiteSidebar({ activeSlug }: { activeSlug: string }) {
  return (
    <aside className="app-sidebar" aria-label="Sidebar">
      <SidebarContent activeSlug={activeSlug} />
    </aside>
  );
}

export function SiteHeader({
  activeSlug,
  activePerson,
  searchQuery,
  onSearchChange,
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef(false);

  const closeMenu = (restoreFocus = false) => {
    restoreFocusRef.current = restoreFocus;
    setMenuOpen(false);
  };

  useEffect(() => {
    const handleGlobalKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleGlobalKey);
    return () => document.removeEventListener('keydown', handleGlobalKey);
  }, []);

  useEffect(() => {
    if (!searchFocused) return undefined;
    const handleClickOutside = (event: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(event.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [searchFocused]);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const desktopQuery = window.matchMedia('(min-width: 960px)');
    if (desktopQuery.matches) {
      closeMenu();
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    drawerRef.current?.querySelector<HTMLButtonElement>('.drawer-close-btn')?.focus();

    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) closeMenu();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenu(true);
        return;
      }

      if (event.key !== 'Tab' || !drawerRef.current) return;
      const focusable = Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      );
      const first = focusable[0];
      const last = focusable.at(-1);

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    desktopQuery.addEventListener('change', handleViewportChange);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      desktopQuery.removeEventListener('change', handleViewportChange);
      document.removeEventListener('keydown', handleKeyDown);
      if (restoreFocusRef.current) {
        menuButtonRef.current?.focus();
        restoreFocusRef.current = false;
      }
    };
  }, [menuOpen]);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const quickMatches = useMemo(() => {
    if (!normalizedQuery) return [];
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

  const showQuickDropdown =
    searchFocused && normalizedQuery.length > 0 && activeSlug !== '';

  const mobileDrawer =
    menuOpen && typeof document !== 'undefined'
      ? createPortal(
          <div className="drawer-layer">
            <button
              className="drawer-backdrop"
              type="button"
              tabIndex={-1}
              aria-label="Close navigation menu"
              onClick={() => closeMenu(true)}
            />
            <div
              className="drawer-panel"
              id="mobile-navigation"
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="mobile-drawer-title"
            >
              <SidebarContent
                activeSlug={activeSlug}
                onNavigate={() => closeMenu(false)}
                onClose={() => closeMenu(true)}
                showCloseButton
                titleId="mobile-drawer-title"
              />
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <header className="topbar">
        <div className="topbar-shell" ref={searchBoxRef}>
          <button
            className="topbar-menu-btn"
            type="button"
            ref={menuButtonRef}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => (menuOpen ? closeMenu(true) : setMenuOpen(true))}
          >
            <ScallopBadge tone="neutral" size="sm" lobes={10} outlined>
              <Menu size={18} strokeWidth={2} aria-hidden="true" />
            </ScallopBadge>
          </button>

          <label className="topbar-search" htmlFor="leadership-search">
            <Search className="topbar-search-icon" size={18} strokeWidth={1.9} aria-hidden="true" />
            <input
              ref={searchInputRef}
              id="leadership-search"
              type="search"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onChange={(event) => onSearchChange(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Escape') {
                  onSearchChange('');
                  setSearchFocused(false);
                  searchInputRef.current?.blur();
                } else if (event.key === 'Enter' && quickMatches.length === 1 && activeSlug !== '') {
                  window.location.href = `/${quickMatches[0].slug}/`;
                }
              }}
              placeholder="Search people, projects, skills (Ctrl+K)"
              autoComplete="off"
            />
            {searchQuery ? (
              <button
                className="topbar-clear-btn"
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  onSearchChange('');
                  searchInputRef.current?.focus();
                }}
              >
                <X size={15} strokeWidth={2} aria-hidden="true" />
              </button>
            ) : null}
          </label>

          <div className="topbar-right">
            <a
              className="topbar-ext-link"
              href={SITE.orgUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>bansify.com</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>

            <ThemeControl className="topbar-theme-btn" />

            <a
              className="topbar-avatar-link"
              href="/"
              aria-label={
                activePerson
                  ? `${activePerson.name} — return to Bansify Leadership overview`
                  : 'Bansify Leadership overview'
              }
            >
              {activePerson ? (
                activePerson.portraits?.hero ? (
                  <img
                    className="topbar-person-thumb"
                    src={activePerson.portraits.hero}
                    alt={activePerson.name}
                    width={36}
                    height={36}
                  />
                ) : (
                  <ScallopBadge tone={activePerson.tone} size="xs" lobes={8}>
                    <span className="monogram-xs">{activePerson.initials}</span>
                  </ScallopBadge>
                )
              ) : (
                <img
                  className="brand-logo-img brand-logo-xs"
                  src={BANSIFY_LOGO}
                  alt="Bansify"
                  width={36}
                  height={36}
                />
              )}
            </a>
          </div>

          {showQuickDropdown ? (
            <div className="search-popover" role="listbox" aria-label="Matching leadership portfolios">
              {quickMatches.length > 0 ? (
                quickMatches.map((person) => (
                  <a
                    key={person.slug}
                    href={`/${person.slug}/`}
                    className="search-popover-item"
                    onClick={() => setSearchFocused(false)}
                  >
                    {person.portraits?.hero ? (
                      <img
                        className="topbar-person-thumb"
                        src={person.portraits.hero}
                        alt=""
                        width={36}
                        height={36}
                      />
                    ) : (
                      <ScallopBadge tone={person.tone} size="xs" lobes={8}>
                        <span className="monogram-xs">{person.initials}</span>
                      </ScallopBadge>
                    )}
                    <span className="search-popover-copy">
                      <strong>{person.name}</strong>
                      <span>{person.role}</span>
                    </span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </a>
                ))
              ) : (
                <div className="search-popover-empty">
                  No portfolio matched &ldquo;{searchQuery.trim()}&rdquo;.
                </div>
              )}
            </div>
          ) : null}
        </div>
      </header>
      {mobileDrawer}
    </>
  );
}
