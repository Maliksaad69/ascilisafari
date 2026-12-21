import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import asiliLogo from '../assets/asili-logo.png';
import { CAMPAIGNS } from '../data/campaigns';
import { WHATSAPP_DISPLAY, buildWhatsAppUrl } from '../data/shared';
import { ArrowRightIcon, CloseIcon, WhatsAppIcon } from './Icons';

interface LayoutProps {
  children: ReactNode;
  isHub?: boolean;
  campaignLabel?: string;
}

export function Layout({ children, isHub = false, campaignLabel }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const year = new Date().getFullYear();

  const whatsappHref = buildWhatsAppUrl(
    campaignLabel
      ? `Hello ASILI, I would like to plan a ${campaignLabel} in Tanzania.`
      : 'Hello ASILI, I would like to plan a Tanzania safari.'
  );

  const wildlifeLinks = CAMPAIGNS.filter((c) => c.hubCategory === 'Wildlife Safaris');
  const luxuryAndGroupLinks = CAMPAIGNS.filter(
    (c) => c.hubCategory === 'Luxury & Honeymoon' || c.hubCategory === 'Family & Group'
  );
  const mountainBeachLinks = CAMPAIGNS.filter(
    (c) => c.hubCategory === 'Kilimanjaro & Zanzibar'
  );

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <div className="topline">
        <div className="wrap">
          <span>Local safari team based in Arusha, Tanzania</span>
          <span>Personal safari planning across Tanzania</span>
        </div>
      </div>

      <header>
        <div className="wrap nav">
          <Link className="brand-logo-link" to="/" onClick={() => setMenuOpen(false)}>
            <span className="brand-logo-plate">
              <img
                src={asiliLogo}
                alt="I Love ASILI — Explore Tanzania with Local Experts"
                className="brand-logo-img"
              />
            </span>
          </Link>

          <nav className="navlinks" aria-label="Primary navigation">
            {!isHub && <Link to="/">All safaris</Link>}
            <a href="#destinations">Destinations</a>
            <a href="#packages">Packages</a>
            <a href="#why-asili">Why ASILI</a>
            <a className="navbtn" href="#enquiry">
              Plan your safari
            </a>
          </nav>

          <div className="nav-mobile-actions">
            <a className="navbtn" href="#enquiry">
              Plan safari
            </a>
            <button
              type="button"
              className={`hamburger ${menuOpen ? 'open' : ''}`}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile menu">
          <button
            type="button"
            className="mobile-drawer-close"
            aria-label="Close navigation menu"
            onClick={() => setMenuOpen(false)}
          >
            <CloseIcon />
          </button>
          {!isHub && (
            <Link to="/" onClick={() => setMenuOpen(false)}>
              All safaris
            </Link>
          )}
          <a href="#destinations" onClick={() => setMenuOpen(false)}>
            Destinations
          </a>
          <a href="#packages" onClick={() => setMenuOpen(false)}>
            Packages
          </a>
          <a href="#why-asili" onClick={() => setMenuOpen(false)}>
            Why ASILI
          </a>
          <a
            className="btn mobile-drawer-cta"
            href="#enquiry"
            onClick={() => setMenuOpen(false)}
          >
            Plan your safari
            <ArrowRightIcon />
          </a>
        </div>
      )}

      <main>{children}</main>

      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo-plate">
              <img
                src={asiliLogo}
                alt="I Love ASILI — Explore Tanzania with Local Experts"
                className="footer-logo-img"
              />
            </Link>
            <p>
              Local safari specialists based in Arusha, Tanzania. Tailor-made wildlife
              safaris, Kilimanjaro climbs, and Zanzibar beach holidays.
            </p>
            <a
              className="footer-wa-btn"
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon width={18} height={18} />
              Prefer WhatsApp? Chat with our team
            </a>
          </div>

          <div className="footer-col">
            <h4>Wildlife safaris</h4>
            <ul>
              <li>
                <Link to="/">All Tanzania experiences</Link>
              </li>
              {wildlifeLinks.map((camp) => (
                <li key={camp.slug}>
                  <Link to={`/${camp.slug}`}>{camp.shortLabel}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Luxury, family &amp; group</h4>
            <ul>
              {luxuryAndGroupLinks.map((camp) => (
                <li key={camp.slug}>
                  <Link to={`/${camp.slug}`}>{camp.shortLabel}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Mountain &amp; beach</h4>
            <ul>
              {mountainBeachLinks.map((camp) => (
                <li key={camp.slug}>
                  <Link to={`/${camp.slug}`}>{camp.shortLabel}</Link>
                </li>
              ))}
            </ul>
            <h4 className="footer-subhead">On this page</h4>
            <ul>
              <li>
                <a href="#destinations">Destinations</a>
              </li>
              <li>
                <a href="#packages">Packages &amp; guide prices</a>
              </li>
              <li>
                <a href="#enquiry">Request a proposal</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="wrap footer-bottom">
          <span>© {year} ASILI Tanzania Safaris · Arusha, Tanzania · WhatsApp {WHATSAPP_DISPLAY}</span>
          <span>Guide prices shown per person · Final quotes confirmed on enquiry</span>
        </div>
      </footer>

      <a
        className="whatsapp-fab"
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Prefer WhatsApp? Chat with our team"
      >
        <span className="whatsapp-fab-icon">
          <WhatsAppIcon width={24} height={24} />
        </span>
        <span className="whatsapp-fab-text">
          <strong>Chat on WhatsApp</strong>
          <small>
            <span className="whatsapp-status-dot" aria-hidden="true" />
            Our Arusha team replies fast
          </small>
        </span>
      </a>
    </>
  );
}
