import React, { useState } from 'react';
import { Calculator } from 'lucide-react';

interface FinanceCalculatorProps {
  basePrice: number;
  wheelDelta: number;
  modelName: string;
}

type PlanMode = 'finance' | 'lease' | 'cash';

export const FinanceCalculator: React.FC<FinanceCalculatorProps> = ({
  basePrice,
  wheelDelta,
  modelName,
}) => {
  const [plan, setPlan] = useState<PlanMode>('finance');
  const [downPct, setDownPct] = useState(20);
  const [term, setTerm] = useState(60);
  const [apr, setApr] = useState(5.4);
  const [addPpf, setAddPpf] = useState(true);
  const [addTrackPkg, setAddTrackPkg] = useState(false);

  const ppfCost = addPpf ? 6800 : 0;
  const trackCost = addTrackPkg ? 9400 : 0;
  const totalPrice = basePrice + wheelDelta + ppfCost + trackCost;
  const downPayment = Math.round((totalPrice * downPct) / 100);
  const financed = totalPrice - downPayment;

  let monthly = 0;
  if (plan === 'finance') {
    const r = apr / 100 / 12;
    monthly = r === 0 ? financed / term : (financed * r) / (1 - Math.pow(1 + r, -term));
  } else if (plan === 'lease') {
    const residual = totalPrice * 0.62;
    const dep = (totalPrice - downPayment - residual) / term;
    const moneyFactor = apr / 2400;
    const rent = (totalPrice - downPayment + residual) * moneyFactor;
    monthly = Math.max(0, dep + rent);
  }

  return (
    <div className="finance-card">
      <div className="finance-head">
        <div>
          <span className="section-eyebrow">
            <Calculator size={12} style={{ marginRight: 6, verticalAlign: '-2px' }} />
            ACQUISITION ESTIMATE
          </span>
          <h3 className="wizard-title">Finance & <span>Lease</span></h3>
        </div>

        <div className="mode-switcher" role="tablist" aria-label="Payment plan">
          {(['finance', 'lease', 'cash'] as PlanMode[]).map((p) => (
            <button
              key={p}
              role="tab"
              aria-selected={plan === p}
              className={`mode-btn ${plan === p ? 'is-active' : ''}`}
              onClick={() => setPlan(p)}
            >
              {p.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="finance-grid">
        <div className="finance-controls">
          {plan !== 'cash' && (
            <>
              <label className="range-field">
                <div className="range-top">
                  <span>Down Payment</span>
                  <strong>{downPct}% · ${downPayment.toLocaleString()}</strong>
                </div>
                <input
                  type="range"
                  min={10}
                  max={50}
                  step={5}
                  value={downPct}
                  onChange={(e) => setDownPct(Number(e.target.value))}
                />
              </label>

              <div className="term-field">
                <span className="range-label">Term (Months)</span>
                <div className="term-pills">
                  {[24, 36, 48, 60, 72].map((t) => (
                    <button
                      key={t}
                      className={`term-pill ${term === t ? 'is-active' : ''}`}
                      onClick={() => setTerm(t)}
                    >
                      {t} mo
                    </button>
                  ))}
                </div>
              </div>

              <label className="range-field">
                <div className="range-top">
                  <span>Estimated APR</span>
                  <strong>{apr.toFixed(1)}%</strong>
                </div>
                <input
                  type="range"
                  min={2.5}
                  max={10.5}
                  step={0.1}
                  value={apr}
                  onChange={(e) => setApr(Number(e.target.value))}
                />
              </label>
            </>
          )}

          <div className="addon-toggles">
            <label className="addon-check">
              <input
                type="checkbox"
                checked={addPpf}
                onChange={(e) => setAddPpf(e.target.checked)}
              />
              <span>Full-Body Stealth PPF Protection</span>
              <strong>+$6,800</strong>
            </label>
            <label className="addon-check">
              <input
                type="checkbox"
                checked={addTrackPkg}
                onChange={(e) => setAddTrackPkg(e.target.checked)}
              />
              <span>Corner-Balance & Circuit Telemetry Pack</span>
              <strong>+$9,400</strong>
            </label>
          </div>
        </div>

        <div className="finance-summary">
          <span className="bento-kicker">{modelName}</span>
          {plan === 'cash' ? (
            <>
              <div className="finance-big">${totalPrice.toLocaleString()}</div>
              <span className="finance-sub">Total Configured Cash Price</span>
            </>
          ) : (
            <>
              <div className="finance-big">
                ${Math.round(monthly).toLocaleString()}
                <span>/mo</span>
              </div>
              <span className="finance-sub">
                Est. {term}-month {plan} at {apr.toFixed(1)}% APR
              </span>
            </>
          )}

          <div className="finance-breakdown">
            <div><span>Base MSRP</span><strong>${basePrice.toLocaleString()}</strong></div>
            <div><span>Selected Wheels</span><strong>${wheelDelta.toLocaleString()}</strong></div>
            <div><span>Protection & Track</span><strong>${(ppfCost + trackCost).toLocaleString()}</strong></div>
            <div className="is-total"><span>Total Build</span><strong>${totalPrice.toLocaleString()}</strong></div>
          </div>
        </div>
      </div>
    </div>
  );
};
