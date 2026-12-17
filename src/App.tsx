import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Factory, Grid3x3, Home, SunMedium } from 'lucide-react';
import { GallerySection } from './components/GallerySection';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { SolarCalculator } from './components/SolarCalculator';
import {
  COMPANY_INFO,
  CONTACT_EMAIL,
  HERO_METRICS,
  PROCESS_STEPS,
  SEGMENTS,
  SERVICES,
} from './data/siteData';
import { ContactPage } from './pages/ContactPage';

const SEGMENT_ICONS = {
  utility: SunMedium,
  industrial: Factory,
  commercial: Home,
  grid: Grid3x3,
} as const;

const CURRENT_YEAR = new Date().getFullYear();

function normalizeRoute(pathname: string): string {
  return pathname.replace(/\/+$/, '') === '/contact' ? '/contact' : '/';
}

export function App() {
  const [route, setRoute] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizeRoute(window.location.pathname) : '/'
  );

  const navigate = useCallback((path: string, hash?: string) => {
    const normalized = normalizeRoute(path);
    const targetUrl = hash ? `${normalized}#${hash}` : normalized;

    if (window.location.pathname !== normalized || window.location.hash !== (hash ? `#${hash}` : '')) {
      window.history.pushState({}, '', targetUrl);
    }
    setRoute(normalized);

    if (hash) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title =
      route === '/contact'
        ? 'Contact Us | S.R. Sungrid — Solar EPC & Grid Infrastructure'
        : 'S.R. Sungrid — Turnkey Solar EPC, Grid Substations & Energy Infrastructure';
  }, [route]);

  return (
    <div id="top">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar currentPath={route} onNavigate={navigate} />

      <main id="main-content">
        {route === '/contact' ? (
          <ContactPage onNavigate={navigate} />
        ) : (
          <>
            {/* Hero & Welcome Fold */}
            <section className="hero">
              <div className="container">
                <div className="hero-top">
                  <div className="hero-pill">
                    <span className="eyebrow-dot" aria-hidden="true" />
                    <span>366+ MW Executed · 33 kV &amp; 132 kV Solar &amp; Grid Infrastructure</span>
                  </div>

                  <h1>
                    Precision Solar EPC.{' '}
                    <span className="brand-gradient-text">Built for the Grid.</span>
                  </h1>

                  <p className="hero-lead">
                    From land aggregation and MEDA liaisoning to crawler DTH piling, precast
                    perimeter walls, transmission towers, and GSS End Bays—S.R. Sungrid delivers
                    turnkey clean energy infrastructure across Maharashtra.
                  </p>

                  <div className="hero-actions">
                    <a
                      href="/contact"
                      className="btn btn-primary"
                      onClick={(e) => {
                        e.preventDefault();
                        navigate('/contact');
                      }}
                    >
                      Start Your Project <ArrowRight size={17} aria-hidden="true" />
                    </a>
                    <a href="#capabilities" className="btn btn-ghost">
                      Explore 7 Capabilities
                    </a>
                  </div>
                </div>

                {/* Primary Welcome Must-Include Asset #1 */}
                <figure className="hero-media-frame" style={{ margin: 0 }}>
                  <img
                    src="/images/hero-solar-park.webp"
                    alt="Aerial panorama of a utility-scale solar park engineered and executed by S.R. Sungrid"
                    width={1280}
                    height={767}
                    fetchPriority="high"
                  />
                  <figcaption className="hero-media-caption">
                    <div>
                      <strong>Utility-Scale Solar Park Execution</strong>
                      <div style={{ fontSize: '0.82rem', opacity: 0.85 }}>
                        Turnkey civil, DTH piling, mounting structures, and EHV grid evacuation
                      </div>
                    </div>
                    <span>Solapur · Sangli · Ahilyanagar · Pune</span>
                  </figcaption>
                </figure>

                {/* Primary Welcome Must-Include Asset #2 */}
                <div className="welcome-showcase reveal-on-scroll">
                  <div className="welcome-showcase-media">
                    <img
                      src="/images/rooftop-industrial.webp"
                      alt="High-efficiency commercial and industrial rooftop solar PV installation on blue metal roofing"
                      width={1000}
                      height={432}
                      fetchPriority="high"
                    />
                  </div>
                  <div className="welcome-showcase-copy">
                    <div className="eyebrow">
                      <span className="eyebrow-dot" aria-hidden="true" />
                      Utility Parks to Industrial Rooftops
                    </div>
                    <h2>Every megawatt engineered for peak generation.</h2>
                    <p>
                      Whether commissioning an 80 MW 132 kV solar park or optimizing a factory&apos;s
                      industrial roof, S.R. Sungrid brings single-point accountability across
                      engineering, statutory clearances, and long-term asset performance.
                    </p>
                    <div className="welcome-tags">
                      <span className="tag-chip">Turnkey Solar EPC</span>
                      <span className="tag-chip">Rooftop C&amp;I Solar</span>
                      <span className="tag-chip">33 kV / 132 kV GSS Bays</span>
                      <span className="tag-chip">MEDA &amp; R.O.W. Liaisoning</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Key Impact Metrics */}
            <section className="section section-subtle" aria-label="Company Scale Metrics">
              <div className="container">
                <div className="metrics-grid">
                  {HERO_METRICS.map((metric) => (
                    <div key={metric.label} className="metric-card reveal-on-scroll">
                      <div className="metric-value brand-gradient-text">{metric.value}</div>
                      <div className="metric-label">{metric.label}</div>
                      <p className="metric-sub">{metric.sub}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Market Segments */}
            <section id="solutions" className="section">
              <div className="container">
                <div className="section-header section-header-center">
                  <div className="eyebrow">
                    <span className="eyebrow-dot" aria-hidden="true" />
                    Tailored Solar Solutions
                  </div>
                  <h2>Engineered for utilities, industry, and enterprise.</h2>
                  <p>
                    Aligning financial savings and sustainability targets with battle-tested solar
                    and high-voltage grid infrastructure.
                  </p>
                </div>

                <div className="segments-grid">
                  {SEGMENTS.map((seg) => {
                    const Icon = SEGMENT_ICONS[seg.id as keyof typeof SEGMENT_ICONS];
                    return (
                      <article key={seg.id} className="segment-card reveal-on-scroll">
                        <div className="segment-icon" aria-hidden="true">
                          <Icon size={22} />
                        </div>
                        <h3>{seg.title}</h3>
                        <p>{seg.description}</p>
                      </article>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* 7 Core Capabilities Bento Grid */}
            <section id="capabilities" className="section section-subtle">
              <div className="container">
                <div className="section-header">
                  <div className="eyebrow">
                    <span className="eyebrow-dot" aria-hidden="true" />
                    Core Engineering Capabilities
                  </div>
                  <h2>Seven specialized divisions. One unified EPC partner.</h2>
                  <p>
                    We eliminate multi-vendor handoff delays by executing civil, piling, electrical,
                    transmission, substation, and regulatory scopes in-house.
                  </p>
                </div>

                <div className="services-grid">
                  {SERVICES.map((service) => (
                    <article
                      key={service.id}
                      className={`service-card reveal-on-scroll ${
                        service.featured ? 'service-card-featured' : ''
                      }`}
                    >
                      <div className="service-card-media">
                        <img
                          src={service.image}
                          alt={service.imageAlt}
                          loading="lazy"
                          width={800}
                          height={500}
                        />
                        <span className="service-index">{service.num}</span>
                      </div>

                      <div className="service-card-body">
                        <div>
                          <div
                            style={{
                              fontSize: '0.8rem',
                              fontWeight: 700,
                              color: 'var(--accent-secondary)',
                              marginBottom: '0.45rem',
                            }}
                          >
                            {service.tagline}
                          </div>
                          <h3>{service.title}</h3>
                          <p>{service.description}</p>
                        </div>

                        <ul className="service-bullets">
                          {service.highlights.map((point) => (
                            <li key={point}>
                              <CheckCircle2 size={16} aria-hidden="true" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* Interactive Solar Calculator */}
            <SolarCalculator onRequestStudy={() => navigate('/contact')} />

            {/* 5-Step Working Process */}
            <section className="section section-subtle" aria-labelledby="process-heading">
              <div className="container">
                <div className="section-header section-header-center">
                  <div className="eyebrow">
                    <span className="eyebrow-dot" aria-hidden="true" />
                    Working Process
                  </div>
                  <h2 id="process-heading">From raw land to synchronized megawatts.</h2>
                  <p>
                    Transparent milestone communication and disciplined regulatory execution at every
                    stage of the project lifecycle.
                  </p>
                </div>

                <div className="process-grid">
                  {PROCESS_STEPS.map((step) => (
                    <div key={step.step} className="process-step reveal-on-scroll">
                      <div className="process-num">{step.step}</div>
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Track Record & Clients */}
            <PortfolioSection />

            {/* Interactive Field Gallery */}
            <GallerySection />

            {/* About & Heritage */}
            <section id="about" className="section">
              <div className="container">
                <div className="about-grid">
                  <div className="about-media reveal-on-scroll">
                    <img
                      src="/images/team-commissioning.webp"
                      alt="S.R. Sungrid leadership and field engineers at a newly commissioned 33 kV substation bay"
                      loading="lazy"
                      width={1229}
                      height={864}
                    />
                  </div>

                  <div className="reveal-on-scroll">
                    <div className="eyebrow">
                      <span className="eyebrow-dot" aria-hidden="true" />
                      About S.R. Sungrid
                    </div>
                    <h2 style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.75rem)', marginBottom: '1rem' }}>
                      Technical precision backed by on-ground Maharashtra expertise.
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                      Led by Director <strong>{COMPANY_INFO.director}</strong>,{' '}
                      <strong>{COMPANY_INFO.legalName}</strong> ({COMPANY_INFO.heritage}) bridges
                      high-reliability solar engineering with deep statutory execution across MEDA,
                      MSEDCL, and MSETCL networks.
                    </p>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                      With dedicated crawler DTH piling machinery, precast boundary wall
                      capabilities, and seasoned substation engineers operating from Phaltan (Satara)
                      and Pune, we deliver projects on schedule and built for decades of clean
                      generation.
                    </p>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        padding: '1rem 1.25rem',
                        borderRadius: 'var(--radius-md)',
                        background: 'var(--bg-subtle)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <img
                        src="/images/sr-sungrid-logo.webp"
                        alt="S.R. Sungrid corporate emblem"
                        width={46}
                        height={50}
                        loading="lazy"
                        style={{ objectFit: 'contain', flexShrink: 0 }}
                      />
                      <div>
                        <div
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: '1.05rem',
                            color: 'var(--text-primary)',
                          }}
                        >
                          {COMPANY_INFO.brandName}
                        </div>
                        <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                          GSTIN: {COMPANY_INFO.gstin} · Email:{' '}
                          <a
                            href={`mailto:${CONTACT_EMAIL}`}
                            style={{ color: 'var(--accent-primary)', fontWeight: 600 }}
                          >
                            {CONTACT_EMAIL}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Pre-Footer CTA leading to dedicated Contact Us page */}
            <section className="section section-subtle" aria-label="Start a Project">
              <div className="container">
                <div className="cta-banner reveal-on-scroll">
                  <div className="eyebrow">
                    <span className="eyebrow-dot" aria-hidden="true" />
                    Ready to Build?
                  </div>
                  <h2>Discuss your upcoming solar or grid project.</h2>
                  <p>
                    Reach our engineering &amp; liaisoning desk for turnkey EPC bids, GSS end bay
                    development, DTH piling capacity, or rooftop solar assessments.
                  </p>
                  <div className="hero-actions" style={{ marginTop: '1.5rem' }}>
                    <a
                      href="/contact"
                      className="btn btn-primary"
                      onClick={(e) => {
                        e.preventDefault();
                        navigate('/contact');
                      }}
                    >
                      Go to Contact Page <ArrowRight size={17} aria-hidden="true" />
                    </a>
                    <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-ghost">
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <div>
              <a
                href="/"
                className="brand-lockup"
                style={{ marginBottom: '0.85rem' }}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/');
                }}
              >
                <img
                  src="/images/sr-sungrid-logo.svg"
                  alt=""
                  width={36}
                  height={39}
                  className="brand-logo-img"
                />
                <div>
                  <span className="brand-wordmark">{COMPANY_INFO.brandName}</span>
                  <span className="brand-wordmark-sub">S.R. Sungrid Pvt. Ltd.</span>
                </div>
              </a>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', maxWidth: '24rem' }}>
                Turnkey Solar EPC, Transmission Towers, 33 kV / 132 kV GSS End Bays, DTH Piling,
                Precast Compound Walls, and Project Liaisoning across Maharashtra.
              </p>
            </div>

            <div>
              <h3 style={{ fontSize: '0.95rem', marginBottom: '0.5rem' }}>Navigation</h3>
              <ul className="footer-links">
                <li>
                  <a
                    href="/"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/');
                    }}
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="/#capabilities"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/', 'capabilities');
                    }}
                  >
                    7 Core Capabilities
                  </a>
                </li>
                <li>
                  <a
                    href="/#portfolio"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/', 'portfolio');
                    }}
                  >
                    366 MW Track Record
                  </a>
                </li>
                <li>
                  <a
                    href="/#about"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/', 'about');
                    }}
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="/contact"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/contact');
                    }}
                  >
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 style={{ fontSize: '0.95rem', marginBottom: '0.5rem' }}>Connect</h3>
              <ul className="footer-links">
                <li>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    style={{ fontWeight: 600, color: 'var(--accent-primary)' }}
                  >
                    {CONTACT_EMAIL}
                  </a>
                </li>
                <li style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                  <strong>Pune Office:</strong> {COMPANY_INFO.technicalOffice}
                </li>
                <li style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                  <strong>Satara Office:</strong> {COMPANY_INFO.registeredOffice}
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              © {CURRENT_YEAR} {COMPANY_INFO.legalName} All rights reserved.
            </span>
            <span>
              GSTIN: {COMPANY_INFO.gstin} · {CONTACT_EMAIL}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
