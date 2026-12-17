import { useMemo, useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

type CalcMode = 'rooftop' | 'utility';

interface SolarCalculatorProps {
  onRequestStudy: () => void;
}

export function SolarCalculator({ onRequestStudy }: SolarCalculatorProps) {
  const [mode, setMode] = useState<CalcMode>('rooftop');
  const [monthlyBillInr, setMonthlyBillInr] = useState<number>(150000);
  const [utilityMw, setUtilityMw] = useState<number>(20);

  const stats = useMemo(() => {
    if (mode === 'rooftop') {
      // Approx ₹8.5/kWh tariff, ~120 kWh/month per kW installed
      const recommendedKw = Math.max(5, Math.round(monthlyBillInr / (8.5 * 120)));
      const areaSqFt = recommendedKw * 90;
      const annualKwh = recommendedKw * 1460;
      const annualSavingsInr = annualKwh * 8.5;
      const co2Tonnes = Math.round(annualKwh * 0.00082);
      return {
        capacityLabel: `${recommendedKw.toLocaleString('en-IN')} kWp`,
        spaceLabel: `${areaSqFt.toLocaleString('en-IN')} sq. ft.`,
        generationLabel: `${(annualKwh / 1000).toFixed(1)} MWh / yr`,
        savingsLabel: `₹${(annualSavingsInr / 100000).toFixed(1)} Lakhs / yr`,
        co2Label: `${co2Tonnes.toLocaleString('en-IN')} Tonnes CO₂ / yr`,
      };
    }

    // Utility-scale solar park mode (MWac / MWdc benchmark in Maharashtra)
    const landAcres = utilityMw * 3.8;
    const annualMwh = utilityMw * 1650;
    const annualRevenueCr = (annualMwh * 1000 * 4.2) / 10000000;
    const co2Tonnes = Math.round(annualMwh * 0.82);
    return {
      capacityLabel: `${utilityMw} MWp`,
      spaceLabel: `~${landAcres.toFixed(0)} Acres`,
      generationLabel: `${annualMwh.toLocaleString('en-IN')} MWh / yr`,
      savingsLabel: `₹${annualRevenueCr.toFixed(2)} Cr / yr Value`,
      co2Label: `${co2Tonnes.toLocaleString('en-IN')} Tonnes CO₂ / yr`,
    };
  }, [mode, monthlyBillInr, utilityMw]);

  return (
    <section id="calculator" className="section section-subtle">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Solar Power Potential
          </div>
          <h2>Estimate your solar capacity &amp; yield in seconds.</h2>
          <p>
            Model commercial rooftop savings or utility-scale solar park land and evacuation yield
            tailored to Maharashtra irradiance benchmarks.
          </p>
        </div>

        <div className="calculator-shell reveal-on-scroll">
          <div className="calc-controls">
            <div className="calc-tabs" role="group" aria-label="Plant Scale Mode">
              <button
                type="button"
                className="calc-tab"
                aria-pressed={mode === 'rooftop'}
                onClick={() => setMode('rooftop')}
              >
                Commercial / Industrial Rooftop
              </button>
              <button
                type="button"
                className="calc-tab"
                aria-pressed={mode === 'utility'}
                onClick={() => setMode('utility')}
              >
                Utility Solar Park (MW)
              </button>
            </div>

            {mode === 'rooftop' ? (
              <div>
                <div className="calc-range-head">
                  <label htmlFor="bill-range">Average Monthly Electricity Bill</label>
                  <span className="calc-range-value">
                    ₹{monthlyBillInr.toLocaleString('en-IN')}
                  </span>
                </div>
                <input
                  id="bill-range"
                  type="range"
                  min={25000}
                  max={2500000}
                  step={25000}
                  value={monthlyBillInr}
                  onChange={(e) => setMonthlyBillInr(Number(e.target.value))}
                  className="calc-slider"
                />
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.8rem',
                    color: 'var(--text-tertiary)',
                    marginTop: '0.35rem',
                  }}
                >
                  <span>₹25,000 / mo</span>
                  <span>₹25,00,000 / mo</span>
                </div>
              </div>
            ) : (
              <div>
                <div className="calc-range-head">
                  <label htmlFor="mw-range">Target Solar Park Capacity</label>
                  <span className="calc-range-value">{utilityMw} MW</span>
                </div>
                <input
                  id="mw-range"
                  type="range"
                  min={5}
                  max={100}
                  step={5}
                  value={utilityMw}
                  onChange={(e) => setUtilityMw(Number(e.target.value))}
                  className="calc-slider"
                />
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.8rem',
                    color: 'var(--text-tertiary)',
                    marginTop: '0.35rem',
                  }}
                >
                  <span>5 MW (33 kV)</span>
                  <span>100 MW (132 kV)</span>
                </div>
              </div>
            )}

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.85rem' }}>
              <a
                href="/contact"
                className="btn btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  onRequestStudy();
                }}
              >
                Request Detailed Feasibility Study <ArrowRight size={16} aria-hidden="true" />
              </a>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.83rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <Sparkles size={15} aria-hidden="true" /> Includes MEDA &amp; grid connectivity check
              </span>
            </div>
          </div>

          <div className="calc-results" aria-live="polite">
            <div className="calc-stat">
              <div className="calc-stat-label">Recommended Capacity</div>
              <div className="calc-stat-num brand-gradient-text">{stats.capacityLabel}</div>
            </div>
            <div className="calc-stat">
              <div className="calc-stat-label">Estimated Space Required</div>
              <div className="calc-stat-num">{stats.spaceLabel}</div>
            </div>
            <div className="calc-stat">
              <div className="calc-stat-label">Annual Generation</div>
              <div className="calc-stat-num">{stats.generationLabel}</div>
            </div>
            <div className="calc-stat">
              <div className="calc-stat-label">Estimated Economic Impact</div>
              <div className="calc-stat-num">{stats.savingsLabel}</div>
            </div>
            <div className="calc-stat calc-stat-wide">
              <div className="calc-stat-label">Annual Carbon Offset</div>
              <div className="calc-stat-num">{stats.co2Label}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
