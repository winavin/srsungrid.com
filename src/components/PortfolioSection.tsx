import { useMemo, useState } from 'react';
import { PROJECT_PORTFOLIO, TRUSTED_CLIENTS } from '../data/siteData';

type VoltageFilter = 'ALL' | '33 kV' | '132 kV';

export function PortfolioSection() {
  const [voltageFilter, setVoltageFilter] = useState<VoltageFilter>('ALL');

  const filtered = useMemo(() => {
    if (voltageFilter === 'ALL') return PROJECT_PORTFOLIO;
    return PROJECT_PORTFOLIO.filter((p) => p.voltage === voltageFilter);
  }, [voltageFilter]);

  const totalMw = useMemo(
    () => filtered.reduce((acc, item) => acc + item.capacityMw, 0),
    [filtered]
  );

  return (
    <section id="portfolio" className="section">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Proven Execution Track Record
          </div>
          <h2>{totalMw} MW across Maharashtra&apos;s solar corridors.</h2>
          <p>
            Delivered across Solapur, Sangli, and Ahilyanagar for premier IPPs and industrial
            manufacturers—spanning 33 kV feeders and 132 kV EHV grid substations.
          </p>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter projects by voltage level">
          {(['ALL', '33 kV', '132 kV'] as const).map((level) => (
            <button
              key={level}
              type="button"
              className="filter-pill"
              aria-pressed={voltageFilter === level}
              onClick={() => setVoltageFilter(level)}
            >
              {level === 'ALL'
                ? `All Projects (${PROJECT_PORTFOLIO.length})`
                : `${level} Grid (${PROJECT_PORTFOLIO.filter((p) => p.voltage === level).length})`}
            </button>
          ))}
        </div>

        <div className="table-card reveal-on-scroll">
          <div className="table-scroll">
            <table className="projects-table">
              <caption className="visually-hidden">
                S.R. Sungrid executed and ongoing solar park and grid connectivity projects
              </caption>
              <thead>
                <tr>
                  <th scope="col">S.N.</th>
                  <th scope="col">Developer / Client</th>
                  <th scope="col">Project Location</th>
                  <th scope="col">Capacity</th>
                  <th scope="col">Voltage Level</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((project) => (
                  <tr key={project.sn}>
                    <td>{String(project.sn).padStart(2, '0')}</td>
                    <td style={{ fontWeight: 600 }}>{project.developer}</td>
                    <td style={{ color: 'var(--text-secondary)' }}>{project.location}</td>
                    <td style={{ fontFamily: 'var(--font-display)', fontVariantNumeric: 'tabular-nums' }}>
                      {project.capacityMw} MW
                    </td>
                    <td>
                      <span
                        className={`voltage-badge ${
                          project.voltage === '132 kV' ? 'voltage-badge-ehv' : ''
                        }`}
                      >
                        {project.voltage}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div style={{ marginBlockStart: 'clamp(3rem, 6vw, 4.5rem)' }}>
          <div className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Trusted Industrial &amp; Utility Partners
          </div>
          <div className="clients-grid">
            {TRUSTED_CLIENTS.map((client) => (
              <div key={client} className="client-chip">
                <span className="client-chip-dot" aria-hidden="true" />
                <span>{client}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
