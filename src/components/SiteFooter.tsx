import { ArrowUpRight } from 'lucide-react';
import { BANSIFY_LOGO, SITE } from '../data/profileData';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand-row">
          <a className="footer-brand" href="/">
            <img
              className="brand-logo-img brand-logo-footer"
              src={BANSIFY_LOGO}
              alt="Bansify logo"
              width={26}
              height={26}
            />
            <strong>{SITE.name}</strong>
            <span aria-hidden="true">·</span>
            <span>Leadership &amp; Portfolios</span>
          </a>

          <div className="footer-links">
            <a href={SITE.orgUrl} target="_blank" rel="noopener noreferrer">
              bansify.com <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a href={SITE.githubUrl} target="_blank" rel="noopener noreferrer">
              GitHub <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>

        <p className="footer-note">{SITE.footerNote}</p>
      </div>
    </footer>
  );
}
