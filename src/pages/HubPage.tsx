import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { EnquiryForm } from '../components/EnquiryForm';
import { Layout } from '../components/Layout';
import { CAMPAIGNS } from '../data/campaigns';
import { PLANNING_STEPS, TRUST_ITEMS } from '../data/shared';
import type { HubCategory } from '../types/campaign';

const CATEGORIES: Array<'All' | HubCategory> = [
  'All',
  'Wildlife Safaris',
  'Luxury & Honeymoon',
  'Family & Group',
  'Kilimanjaro & Zanzibar',
];

function parsePrice(price: string): number {
  return Number(price.replace(/[^0-9.]/g, '')) || 0;
}

export function HubPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | HubCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDestination, setSelectedDestination] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'ASILI Tanzania Safaris | Safari, Kilimanjaro & Zanzibar Experiences';
    document.body.setAttribute('data-campaign-page', 'hub');
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Explore all ASILI Tanzania safari, Kilimanjaro climbing, and Zanzibar holiday experiences planned by our local team in Arusha.'
      );
    }
  }, []);

  const filteredCampaigns = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CAMPAIGNS.filter((c) => {
      const matchesCat = selectedCategory === 'All' || c.hubCategory === selectedCategory;
      const matchesQuery =
        !q ||
        c.shortLabel.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.slug.toLowerCase().includes(q) ||
        c.hubCategory.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const featuredDestinations = CAMPAIGNS[0]?.destSection.items ?? [];

  const handleSelectDestination = (destTitle: string) => {
    setSelectedDestination(destTitle);
    document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Layout isHub>
      <section
        className="hero"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(9, 29, 22, 0.84) 0%, rgba(9, 29, 22, 0.58) 50%, rgba(9, 29, 22, 0.16) 100%), url('https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=2200&q=88')",
        }}
      >
        <div className="wrap hero-content">
          <div className="eyebrow">Arusha, Tanzania · Centralized Safari Hub</div>
          <h1>
            Tanzania journeys, <em>crafted locally.</em>
          </h1>
          <p>
            Browse all {CAMPAIGNS.length} specialized ASILI experiences—from budget & mid-range
            wildlife safaris to Great Migration expeditions, Mount Kilimanjaro climbs, and
            Zanzibar beach escapes.
          </p>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a className="btn" href="#packages">
              EXPLORE ALL {CAMPAIGNS.length} EXPERIENCES
            </a>
            <a className="btn btn-light" href="#enquiry">
              REQUEST CUSTOM PROPOSAL
            </a>
          </div>

          <div className="hero-signature">
            <span>SERENGETI</span>
            <i />
            <span>NGORONGORO</span>
            <i />
            <span>KILIMANJARO</span>
            <i />
            <span>ZANZIBAR</span>
          </div>

          <div className="hero-points">
            <span>Local Arusha-based team</span>
            <span>Tailor-made itineraries</span>
            <span>Safari, mountain & beach</span>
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

      <section className="packages" id="packages">
        <div className="wrap">
          <div className="section-head">
            <div className="kicker">Choose your journey</div>
            <h2>All ASILI Tanzania Safari & Mountain Pages</h2>
            <p>
              Filter by travel style or search by destination to open a dedicated experience
              page with tailored itineraries and direct enquiry.
            </p>
          </div>

          <div className="hub-toolbar">
            <div className="hub-filters" role="tablist" aria-label="Filter safari categories">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat}
                  className={`filter-pill ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="hub-search">
              <input
                type="search"
                aria-label="Search safari experiences"
                placeholder="Search Serengeti, Kilimanjaro, luxury..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="hub-search-clear"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery('')}
                >
                  ×
                </button>
              )}
            </div>
          </div>

          {filteredCampaigns.length === 0 ? (
            <div className="empty-state">
              <h3 style={{ color: 'var(--forest)', marginBottom: 8 }}>
                No matching safari experiences found
              </h3>
              <p style={{ color: 'var(--muted)', fontSize: 13, marginBottom: 16 }}>
                Try another keyword or reset your category filter.
              </p>
              <button
                type="button"
                className="btn btn-green"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
              >
                SHOW ALL {CAMPAIGNS.length} EXPERIENCES
              </button>
            </div>
          ) : (
            <div className="hub-grid">
              {filteredCampaigns.map((camp) => {
                const minPrice = Math.min(
                  ...camp.packagesSection.cards.map((c) => parsePrice(c.price))
                );
                return (
                  <article className="hub-card" key={camp.slug}>
                    <div className="hub-card-media">
                      <img loading="lazy" src={camp.heroBg} alt={camp.shortLabel} />
                      <span className="hub-card-badge">{camp.hubCategory}</span>
                      <div className="hub-card-heading">
                        <h3>{camp.shortLabel}</h3>
                      </div>
                    </div>
                    <div className="hub-card-body">
                      <p>{camp.description}</p>
                      <div className="hub-card-meta">
                        <span>From ${minPrice.toLocaleString()} pp</span>
                        <span>{camp.packagesSection.cards.length} sample packages</span>
                      </div>
                      <Link className="btn btn-green" to={`/${camp.slug}`}>
                        OPEN EXPERIENCE →
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section id="destinations">
        <div className="wrap">
          <div className="section-head">
            <div className="kicker">Explore Tanzania</div>
            <h2>Iconic parks, peaks & Indian Ocean islands.</h2>
            <p>
              Tap any destination below to pre-select it in your safari enquiry.
            </p>
          </div>
          <div className="dest-grid">
            {featuredDestinations.map((dest) => (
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

      <section className="why" id="why-asili">
        <div className="wrap">
          <div className="why-intro">
            <div className="kicker">Why travel with ASILI</div>
            <h2>One centralized platform, local Arusha expertise.</h2>
            <p>
              Whether you are comparing budget safaris, luxury Serengeti lodges, or Kilimanjaro
              routes, our Arusha-based team helps you plan with clear pricing and honest advice.
            </p>
          </div>
          <div className="benefits">
            <div className="benefit">
              <b>01</b>
              <strong>Local destination knowledge</strong>
              <p>Plan your journey with a team based close to Tanzania’s northern safari circuit.</p>
            </div>
            <div className="benefit">
              <b>02</b>
              <strong>Itineraries shaped around you</strong>
              <p>Discuss your dates, interests, travel pace and preferred accommodation style.</p>
            </div>
            <div className="benefit">
              <b>03</b>
              <strong>Clear trip information</strong>
              <p>Review the itinerary, price, inclusions and exclusions before confirming.</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head">
            <div className="kicker">Simple planning</div>
            <h2>From your first idea to your Tanzania adventure.</h2>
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

      <section className="enquiry" id="enquiry">
        <div className="wrap enquiry-grid">
          <div className="enquiry-copy">
            <div className="kicker">Let’s plan your trip</div>
            <h2>Tell us what you’d love to experience.</h2>
            <p>
              Share a few details about your Tanzania holiday. Our Arusha-based team can follow
              up with itinerary ideas and a personalised quotation.
            </p>
            <div className="enquiry-points">
              <span>Minimum two travellers for our safari packages</span>
              <span>Wildlife safaris, Kilimanjaro and Zanzibar</span>
              <span>Personal itinerary planning</span>
              <span>Clear quotation before you confirm</span>
            </div>
          </div>

          <EnquiryForm selectedDestination={selectedDestination} />
        </div>
      </section>
    </Layout>
  );
}
