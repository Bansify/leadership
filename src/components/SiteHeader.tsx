import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Briefcase,
  ChevronLeft,
  Code2,
  Cpu,
  Home,
  Megaphone,
  Menu,
  ShieldCheck,
  Terminal,
  Users,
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
          <span className="nav-label">Home</span>
        </a>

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
              <span className="nav-label">{person.name}</span>
            </a>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <ThemeControl />
      </div>
    </div>
  );
}

interface SiteHeaderProps {
  activeSlug: string;
  activePerson?: Person;
}

export function SiteSidebar({ activeSlug }: { activeSlug: string }) {
  return (
    <aside className="app-sidebar" aria-label="Sidebar">
      <SidebarContent activeSlug={activeSlug} />
    </aside>
  );
}

export function SiteHeader({ activeSlug }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef(false);

  const closeMenu = (restoreFocus = false) => {
    restoreFocusRef.current = restoreFocus;
    setMenuOpen(false);
  };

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
        <div className="topbar-shell">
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

          <a className="topbar-title" href="/">
            <strong>Bansify</strong> <span>Leadership</span>
          </a>
        </div>
      </header>
      {mobileDrawer}
    </>
  );
}
