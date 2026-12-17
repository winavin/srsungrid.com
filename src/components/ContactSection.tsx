import { useState, type FormEvent } from 'react';
import { Building2, Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import { COMPANY_INFO, CONTACT_EMAIL } from '../data/siteData';

export function ContactSection() {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState('Solar EPC Project Execution');
  const [capacity, setCapacity] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback if clipboard unavailable
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[S.R. Sungrid Enquiry] ${service} — ${company || name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nOrganization: ${company || 'N/A'}\nService Interest: ${service}\nTarget Capacity / Location: ${capacity || 'N/A'}\n\nProject Details:\n${message}`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section section-subtle">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Partner With Us
          </div>
          <h2>Start your solar or grid project.</h2>
          <p>
            Reach our engineering &amp; liaisoning desk directly for turnkey EPC bids, GSS end bay
            scopes, DTH piling capacity, or rooftop solar assessments.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-cards">
            <div className="contact-card">
              <div className="contact-card-icon" aria-hidden="true">
                <Mail size={20} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Official Project Desk Email
                </div>
                <div style={{ marginTop: '0.3rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.65rem' }}>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="contact-email-link"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  <button
                    type="button"
                    className="filter-pill"
                    onClick={handleCopyEmail}
                    style={{ minBlockSize: '34px', padding: '0.25rem 0.75rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                  >
                    {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-card-icon" aria-hidden="true">
                <Building2 size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Registered Office (Satara)
                </div>
                <p style={{ marginTop: '0.3rem', color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                  {COMPANY_INFO.registeredOffice}
                </p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-card-icon" aria-hidden="true">
                <MapPin size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Technical Office (Pune)
                </div>
                <p style={{ marginTop: '0.3rem', color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                  {COMPANY_INFO.technicalOffice}
                </p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-card-icon" aria-hidden="true">
                <Check size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Corporate Registration &amp; Leadership
                </div>
                <p style={{ marginTop: '0.3rem', color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                  Director: <strong>{COMPANY_INFO.director}</strong> · GSTIN:{' '}
                  <strong style={{ fontVariantNumeric: 'tabular-nums' }}>{COMPANY_INFO.gstin}</strong>
                </p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3 style={{ fontSize: '1.35rem' }}>Request an EPC Proposal</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Submitting launches a structured enquiry addressed to{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>
                {CONTACT_EMAIL}
              </a>
              .
            </p>

            <div className="form-row">
              <div className="field">
                <label htmlFor="inq-name">Your Name</label>
                <input
                  id="inq-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rajesh Kulkarni"
                />
              </div>
              <div className="field">
                <label htmlFor="inq-company">Company / Organization</label>
                <input
                  id="inq-company"
                  type="text"
                  autoComplete="organization"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Horizon Renewables Pvt Ltd"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="inq-service">Primary Requirement</label>
                <select
                  id="inq-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                >
                  <option value="Solar EPC Project Execution">Solar EPC Project Execution</option>
                  <option value="Transmission Tower Installation">Transmission Tower Installation</option>
                  <option value="GSS End Bay Development">GSS End Bay Development</option>
                  <option value="Precast Boundary Wall Construction">Precast Boundary Wall Construction</option>
                  <option value="Rooftop Solar EPC">Rooftop Solar EPC</option>
                  <option value="DTH Machine Piling Services">DTH Machine Piling Services</option>
                  <option value="Project Liaisoning Services">Project Liaisoning Services</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="inq-capacity">Capacity / Site District</label>
                <input
                  id="inq-capacity"
                  type="text"
                  value={capacity}
                  onChange={(e) => setCapacity(e.target.value)}
                  placeholder="e.g. 25 MW · Solapur / 500 kW Rooftop"
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="inq-message">Project Scope &amp; Timeline</label>
              <textarea
                id="inq-message"
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share voltage level (33 kV / 132 kV), land status, or rooftop load details..."
              />
            </div>

            <button type="submit" className="btn btn-accent">
              Compose Proposal Email <Send size={16} aria-hidden="true" />
            </button>

            <div aria-live="polite" style={{ fontSize: '0.86rem', color: 'var(--accent-cyan)', minHeight: '1.25rem' }}>
              {submitted && `Draft prepared for ${CONTACT_EMAIL}. If your mail client did not open, email ${CONTACT_EMAIL} directly.`}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
