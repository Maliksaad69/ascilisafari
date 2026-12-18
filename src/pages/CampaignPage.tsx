import { useEffect, useMemo, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { EnquiryForm } from '../components/EnquiryForm';
import { ItineraryModal } from '../components/ItineraryModal';
import { Layout } from '../components/Layout';
import { CAMPAIGN_BY_SLUG } from '../data/campaigns';
import { FAQ_ITEMS, PLANNING_STEPS, TRUST_ITEMS } from '../data/shared';
import type { PackageCard } from '../types/campaign';

type SortOption = 'featured' | 'price-asc' | 'price-desc';

function parsePrice(price: string): number {
  return Number(price.replace(/[^0-9.]/g, '')) || 0;
}

export function CampaignPage() {
  const { slug } = useParams<{ slug: string }>();
  const data = slug ? CAMPAIGN_BY_SLUG[slug] : undefined;

  const [activePackage, setActivePackage] = useState<PackageCard | null>(null);
  const [selectedPackageTitle, setSelectedPackageTitle] = useState<string | null>(null);
  const [selectedDestination, setSelectedDestination] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    setSelectedPackageTitle(null);
    setSelectedDestination(null);
    setActivePackage(null);
    setSortBy('featured');
    setOpenFaqIdx(0);
  }, [slug]);

  useEffect(() => {
    if (!data) return;

    document.title = data.title;
    document.body.setAttribute('data-campaign-page', data.slug);

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', data.description);
    }

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', data.canonical);
  }, [data]);

  const sortedCards = useMemo(() => {
    if (!data) return [];
    const cards = [...data.packagesSection.cards];
    if (sortBy === 'price-asc') {
      cards.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
    } else if (sortBy === 'price-desc') {
      cards.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
    }
    return cards;
  }, [data, sortBy]);

  if (!data) {
    return <Navigate to="/" replace />;
  }

  const handleEnquirePackage = (pkgTitle: string) => {
    setSelectedPackageTitle(pkgTitle);
    document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectDestination = (destTitle: string) => {
    setSelectedDestination(destTitle);
    document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Layout campaignLabel={data.shortLabel}>
      <section
        className="hero"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(9, 29, 22, 0.82) 0%, rgba(9, 29, 22, 0.58) 48%, rgba(9, 29, 22, 0.12) 100%), url('${data.heroBg}')`,
        }}
      >
        <div className="wrap hero-content">
          <div className="eyebrow">{data.heroEyebrow}</div>
          <h1 dangerouslySetInnerHTML={{ __html: data.heroH1Html }} />
          <p>{data.heroP}</p>

          <div className="hero-signature">
            {data.heroSignature.map((sig, idx) => (
              <span key={sig} style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
                {idx > 0 && <i />}
                <span>{sig}</span>
              </span>
            ))}
          </div>

          <div className="hero-points">
            {data.heroPoints.map((pt) => (
              <span key={pt}>{pt}</span>
            ))}
          </div>
        </div>
      </section>

      <div className="wrap trust-wrap">
        <div className="trust">
          {TRUST_ITEMS.map((item) => (
            <div className="trust-item" key={item.title}>
              <span className="trust-icon">{item.icon}</span>
              <div>
                <strong>{item.title}</strong>
                <small>{item.subtitle}</small>
              </div>
            </div>
          ))}
        </div>
      </div>

      <section id="destinations">
        <div className="wrap">
          <div className="section-head">
            <div className="kicker">{data.destSection.kicker}</div>
            <h2>{data.destSection.heading}</h2>
            <p>{data.destSection.sub}</p>
          </div>
          <div className="dest-grid">
            {data.destSection.items.map((dest) => (
              <button
                type="button"
                className="dest"
                key={dest.title}
                onClick={() => handleSelectDestination(dest.title)}
              >
                <img src={dest.img} alt={dest.alt} />
                <div className="dest-copy">
                  <small>{dest.small}</small>
                  <h3>{dest.title}</h3>
                  <span className="dest-action-hint">Tap to enquire →</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="packages" id="packages">
        <div className="wrap">
          <div className="section-row">
            <div>
              <div className="kicker">{data.packagesSection.kicker}</div>
              <h2>{data.packagesSection.heading}</h2>
            </div>

            <div className="package-controls">
              <select
                className="sort-select"
                aria-label="Sort packages"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
              <a className="text-link" href="#enquiry">
                ASK ABOUT MORE TOURS »
              </a>
            </div>
          </div>

          <div className="cards">
            {sortedCards.map((card) => (
              <article className="card" key={card.title}>
                <div className="card-image">
                  <img loading="lazy" src={card.img} alt={card.alt} />
                  <div className="card-title">{card.title}</div>
                </div>
                <div className="card-body">
                  <div className="category">{card.category}</div>
                  <div className="price">{card.price}</div>
                  <div className="per">{card.per}</div>
                  <div className="route">
                    {card.route.map((r, idx) => (
                      <div className="route-row" key={idx}>
                        <small>{r.label}</small>
                        {r.value}
                      </div>
                    ))}
                  </div>
                  <div className="card-actions">
                    <button
                      type="button"
                      className="btn btn-green"
                      onClick={() => setActivePackage(card)}
                    >
                      VIEW ITINERARY
                    </button>
                    <button
                      type="button"
                      className="btn"
                      onClick={() => handleEnquirePackage(card.title)}
                    >
                      ENQUIRE NOW
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="price-note">
            Prices shown are the examples supplied for this page. Final pricing depends on
            travel dates, group size, accommodation availability and confirmed inclusions. Please
            request a current quotation.
          </p>
        </div>
      </section>

      <section className="why" id="why-asili">
        <div className="wrap">
          <div className="why-intro">
            <div className="kicker">{data.whySection.kicker}</div>
            <h2>{data.whySection.heading}</h2>
            <p>{data.whySection.sub}</p>
          </div>
          <div className="benefits">
            {data.whySection.benefits.map((b) => (
              <div className="benefit" key={b.num}>
                <b>{b.num}</b>
                <strong>{b.title}</strong>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head">
            <div className="kicker">Simple planning</div>
            <h2>From your first idea to your Tanzania adventure.</h2>
            <p>
              We make it easy to start planning. Send us a few details and we’ll take it from
              there.
            </p>
          </div>
          <div className="steps">
            {PLANNING_STEPS.map((s) => (
              <div className="step" key={s.num}>
                <div className="step-num">{s.num}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap faq-grid">
          <div>
            <div className="kicker">Helpful information</div>
            <h2>Questions before you travel?</h2>
            <p>Still deciding? Send us your questions and we’ll help you understand the options.</p>
            <a className="btn btn-green" href="#enquiry">
              ASK ASILI
            </a>
          </div>
          <div>
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div className="faq-item" key={faq.question}>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  >
                    <span>{faq.question}</span>
                    <span className="faq-icon" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && <div className="faq-panel">{faq.answer}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="enquiry" id="enquiry">
        <div className="wrap enquiry-grid">
          <div className="enquiry-copy">
            <div className="kicker">{data.enquirySection.kicker}</div>
            <h2>{data.enquirySection.heading}</h2>
            <p>{data.enquirySection.sub}</p>
            <div className="enquiry-points">
              {data.enquirySection.points.map((pt) => (
                <span key={pt}>{pt}</span>
              ))}
            </div>
          </div>

          <EnquiryForm
            defaultInterest={data.enquirySection.defaultInterest}
            selectedPackageTitle={selectedPackageTitle}
            selectedDestination={selectedDestination}
            campaignSlug={data.slug}
          />
        </div>
      </section>

      <ItineraryModal
        pkg={activePackage}
        onClose={() => setActivePackage(null)}
        onEnquire={handleEnquirePackage}
      />
    </Layout>
  );
}
