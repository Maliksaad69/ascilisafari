import { useEffect, useRef, type ReactNode } from 'react';
import type { HeroStat, HeroVariant } from '../types/campaign';
import { ArrowRightIcon, CheckIcon } from './Icons';

interface HeroSectionProps {
  variant?: HeroVariant;
  eyebrow: string;
  headlineHtml?: string;
  headlineText?: string;
  description: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  signature: string[];
  points: string[];
  imageUrl: string;
  imageAlt: string;
  imagePosition?: string;
  badge?: string;
  stats?: HeroStat[];
  asideExtra?: ReactNode;
}

export function HeroSection({
  variant = 'editorial',
  eyebrow,
  headlineHtml,
  headlineText,
  description,
  primaryCtaLabel,
  primaryCtaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  signature,
  points,
  imageUrl,
  imageAlt,
  imagePosition = 'center center',
  badge,
  stats,
  asideExtra,
}: HeroSectionProps) {
  const mediaRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 700);
        if (mediaRef.current) {
          mediaRef.current.style.transform = `translate3d(0, ${y * 0.14}px, 0) scale(1.06)`;
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [imageUrl]);

  const heading = headlineHtml ? (
    <h1 className="hero-anim hero-anim-2" dangerouslySetInnerHTML={{ __html: headlineHtml }} />
  ) : (
    <h1 className="hero-anim hero-anim-2">{headlineText}</h1>
  );

  if (variant === 'split-showcase') {
    return (
      <section className="hero-v2 hero-split">
        <div className="hero-bg-layer" aria-hidden="true">
          <img
            ref={mediaRef}
            src={imageUrl}
            alt=""
            className="hero-bg-img hero-bg-img--ambient"
            style={{ objectPosition: imagePosition }}
            decoding="async"
          />
          <div className="hero-scrim hero-scrim--split" />
        </div>

        <div className="wrap hero-inner hero-inner--split">
          <div className="hero-copy">
            <div className="hero-eyebrow hero-anim hero-anim-1">{eyebrow}</div>
            {heading}
            <p className="hero-desc hero-anim hero-anim-3">{description}</p>

            <div className="hero-actions hero-anim hero-anim-4">
              <a className="btn btn-cta-primary" href={primaryCtaHref}>
                {primaryCtaLabel}
                <ArrowRightIcon className="btn-arrow" />
              </a>
              <a className="btn btn-light" href={secondaryCtaHref}>
                {secondaryCtaLabel}
              </a>
            </div>

            <div className="hero-points hero-anim hero-anim-4">
              {points.map((pt) => (
                <span className="hero-point" key={pt}>
                  <CheckIcon />
                  {pt}
                </span>
              ))}
            </div>
          </div>

          <div className="hero-visual hero-anim hero-anim-3">
            <div className="hero-visual-frame">
              <img
                src={imageUrl}
                alt={imageAlt}
                style={{ objectPosition: imagePosition }}
                fetchPriority="high"
                decoding="async"
              />
              {badge && <span className="hero-visual-badge">{badge}</span>}
              {stats && stats.length > 0 && (
                <div className="hero-visual-stats">
                  {stats.map((s) => (
                    <div className="hero-visual-stat" key={s.label}>
                      <span>{s.label}</span>
                      <strong>{s.value}</strong>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (variant === 'centered-cinema') {
    return (
      <section className="hero-v2 hero-cinema">
        <div className="hero-bg-layer" aria-hidden="true">
          <img
            ref={mediaRef}
            src={imageUrl}
            alt={imageAlt}
            className="hero-bg-img"
            style={{ objectPosition: imagePosition }}
            fetchPriority="high"
            decoding="async"
          />
          <div className="hero-scrim hero-scrim--cinema" />
        </div>

        <div className="wrap hero-inner hero-inner--cinema">
          <div className="hero-copy hero-copy--centered">
            <div className="hero-eyebrow hero-anim hero-anim-1">{eyebrow}</div>
            {heading}
            <p className="hero-desc hero-anim hero-anim-3">{description}</p>

            <div className="hero-actions hero-actions--centered hero-anim hero-anim-4">
              <a className="btn btn-cta-primary" href={primaryCtaHref}>
                {primaryCtaLabel}
                <ArrowRightIcon className="btn-arrow" />
              </a>
              <a className="btn btn-light" href={secondaryCtaHref}>
                {secondaryCtaLabel}
              </a>
            </div>
          </div>

          {stats && stats.length > 0 && (
            <div className="hero-cinema-rail hero-anim hero-anim-4">
              {stats.map((s) => (
                <div className="hero-cinema-item" key={s.label}>
                  <span>{s.label}</span>
                  <strong>{s.value}</strong>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    );
  }

  if (variant === 'compact-conversion') {
    return (
      <section className="hero-v2 hero-conversion">
        <div className="hero-bg-layer" aria-hidden="true">
          <img
            ref={mediaRef}
            src={imageUrl}
            alt={imageAlt}
            className="hero-bg-img"
            style={{ objectPosition: imagePosition }}
            fetchPriority="high"
            decoding="async"
          />
          <div className="hero-scrim hero-scrim--left" />
        </div>

        <div className="wrap hero-inner hero-inner--grid">
          <div className="hero-copy">
            <div className="hero-eyebrow hero-anim hero-anim-1">{eyebrow}</div>
            {heading}
            <p className="hero-desc hero-anim hero-anim-3">{description}</p>

            <div className="hero-actions hero-anim hero-anim-4">
              <a className="btn btn-cta-primary" href={primaryCtaHref}>
                {primaryCtaLabel}
                <ArrowRightIcon className="btn-arrow" />
              </a>
              <a className="btn btn-light" href={secondaryCtaHref}>
                {secondaryCtaLabel}
              </a>
            </div>

            <div className="hero-points hero-anim hero-anim-4">
              {points.map((pt) => (
                <span className="hero-point" key={pt}>
                  <CheckIcon />
                  {pt}
                </span>
              ))}
            </div>
          </div>

          {stats && stats.length > 0 && (
            <aside className="hero-panel hero-anim hero-anim-4" aria-label="Trip snapshot">
              {badge && <div className="hero-panel-label">{badge}</div>}
              <div className="hero-panel-stats">
                {stats.map((s) => (
                  <div className="hero-panel-row" key={s.label}>
                    <span>{s.label}</span>
                    <strong>{s.value}</strong>
                  </div>
                ))}
              </div>
              <a className="btn btn-cta-primary hero-panel-btn" href={primaryCtaHref}>
                Get a tailored quote
                <ArrowRightIcon className="btn-arrow" />
              </a>
            </aside>
          )}
        </div>
      </section>
    );
  }

  // Default: 'editorial' (Hub, Serengeti Safari, Great Migration Safari)
  return (
    <section className="hero-v2 hero-editorial">
      <div className="hero-bg-layer" aria-hidden="true">
        <img
          ref={mediaRef}
          src={imageUrl}
          alt={imageAlt}
          className="hero-bg-img"
          style={{ objectPosition: imagePosition }}
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero-scrim hero-scrim--left" />
      </div>

      <div className="wrap hero-inner hero-inner--grid">
        <div className="hero-copy">
          <div className="hero-eyebrow hero-anim hero-anim-1">{eyebrow}</div>
          {heading}
          <p className="hero-desc hero-anim hero-anim-3">{description}</p>

          <div className="hero-actions hero-anim hero-anim-4">
            <a className="btn btn-cta-primary" href={primaryCtaHref}>
              {primaryCtaLabel}
              <ArrowRightIcon className="btn-arrow" />
            </a>
            <a className="btn btn-light" href={secondaryCtaHref}>
              {secondaryCtaLabel}
            </a>
          </div>

          <div className="hero-signature hero-anim hero-anim-4">
            {signature.map((sig, idx) => (
              <span key={sig} style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
                {idx > 0 && <span className="hero-signature-dot" aria-hidden="true" />}
                <span>{sig}</span>
              </span>
            ))}
          </div>
        </div>

        {(asideExtra || (stats && stats.length > 0)) && (
          <aside className="hero-panel hero-panel--editorial hero-anim hero-anim-4">
            {badge && <div className="hero-panel-label">{badge}</div>}
            {stats && stats.length > 0 && (
              <div className="hero-panel-stats">
                {stats.map((s) => (
                  <div className="hero-panel-row" key={s.label}>
                    <span>{s.label}</span>
                    <strong>{s.value}</strong>
                  </div>
                ))}
              </div>
            )}
            {asideExtra}
          </aside>
        )}
      </div>
    </section>
  );
}
