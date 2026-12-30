import React from 'react';
import { X, ArrowUpRight, Check, MapPin, Gauge, Zap, ShieldCheck } from 'lucide-react';
import {
  FULL_SPECS,
  STOCK_VEHICLES,
  type PorscheModel,
  type PaintSwatch,
  type WheelOption,
  type FinishOption,
} from '../data/porscheData';

interface SpecsModalProps {
  open: boolean;
  onClose: () => void;
  model: PorscheModel;
}

export const SpecsModal: React.FC<SpecsModalProps> = ({ open, onClose, model }) => {
  if (!open) return null;
  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Technical Specifications">
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close specifications">
          <X size={20} />
        </button>

        <div className="modal-eyebrow">TECHNICAL DOSSIER</div>
        <h2 className="modal-title">
          {model.name} <span>{model.shortName}</span>
        </h2>
        <p className="modal-subtitle">{model.subtitle} — Precision-engineered flat-six track architecture</p>

        <div className="modal-kpi-strip">
          <div className="modal-kpi">
            <span className="modal-kpi-val">{model.powerLabel}</span>
            <span className="modal-kpi-lbl">Power</span>
          </div>
          <div className="modal-kpi">
            <span className="modal-kpi-val">{model.zeroToHundredLabel}</span>
            <span className="modal-kpi-lbl">0–100 km/h</span>
          </div>
          <div className="modal-kpi">
            <span className="modal-kpi-val">{model.topSpeedLabel}</span>
            <span className="modal-kpi-lbl">Top speed</span>
          </div>
          <div className="modal-kpi">
            <span className="modal-kpi-val">{model.weight}</span>
            <span className="modal-kpi-lbl">Curb weight</span>
          </div>
        </div>

        <div className="specs-grid">
          {FULL_SPECS.map((section) => (
            <div className="specs-group" key={section.group}>
              <h3 className="specs-group-title">{section.group}</h3>
              <dl className="specs-list">
                {section.items.map((item) => (
                  <div className="specs-row" key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        <div className="modal-footer-note">
          <ShieldCheck size={16} />
          <span>All TorqueAutos showroom editions include a 4-year factory warranty & track inspection certification.</span>
        </div>
      </div>
    </div>
  );
};

interface StockDrawerProps {
  open: boolean;
  onClose: () => void;
  onSelectForConfig: (vehicleTitle: string) => void;
}

export const StockDrawer: React.FC<StockDrawerProps> = ({ open, onClose, onSelectForConfig }) => {
  if (!open) return null;
  return (
    <div className="modal-backdrop drawer-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Vehicles In Stock">
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <div className="modal-eyebrow">SHOWROOM INVENTORY</div>
            <h2 className="drawer-title">In Stock <span>(3)</span></h2>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Close inventory">
            <X size={20} />
          </button>
        </div>

        <div className="stock-list">
          {STOCK_VEHICLES.map((car) => (
            <article className="stock-card" key={car.id}>
              <div className="stock-img-wrap">
                <img src={car.image} alt={car.title} className="stock-img" />
                <span className={`stock-badge ${car.status === 'Reserved' ? 'is-reserved' : ''}`}>
                  {car.status}
                </span>
              </div>
              <div className="stock-info">
                <div className="stock-title-row">
                  <h3>{car.title}</h3>
                  <span className="stock-price">{car.price}</span>
                </div>
                <p className="stock-trim">{car.trim} · {car.year}</p>
                <div className="stock-meta">
                  <span>
                    <i className="stock-dot" style={{ background: car.colorHex }} />
                    {car.color}
                  </span>
                  <span><Zap size={12} /> {car.power}</span>
                  <span><Gauge size={12} /> {car.mileage}</span>
                </div>
                <div className="stock-actions">
                  <span className="stock-location"><MapPin size={12} /> {car.location}</span>
                  <button
                    className="stock-btn"
                    onClick={() => {
                      onSelectForConfig(car.title);
                      onClose();
                    }}
                  >
                    Configure <ArrowUpRight size={13} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </aside>
    </div>
  );
};

interface ReserveModalProps {
  open: boolean;
  onClose: () => void;
  model: PorscheModel;
  paint: PaintSwatch;
  customHex: string | null;
  wheel: WheelOption;
  wheelColor: FinishOption;
  interior: FinishOption;
}

export const ReserveModal: React.FC<ReserveModalProps> = ({
  open,
  onClose,
  model,
  paint,
  customHex,
  wheel,
  wheelColor,
  interior,
}) => {
  const [submitted, setSubmitted] = React.useState(false);

  if (!open) return null;

  const activeHex = customHex || paint.hex;
  const activePaintName = customHex ? `Custom Paint (${customHex.toUpperCase()})` : paint.name;

  return (
    <div className="modal-backdrop" onClick={() => { setSubmitted(false); onClose(); }} role="dialog" aria-modal="true" aria-label="Build Summary">
      <div className="modal-panel reserve-panel" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={() => { setSubmitted(false); onClose(); }} aria-label="Close summary">
          <X size={20} />
        </button>

        {!submitted ? (
          <>
            <div className="modal-eyebrow">BESPOKE ALLOCATION</div>
            <h2 className="modal-title">Your Build <span>{model.shortName}</span></h2>

            <div className="build-summary-grid">
              <div className="build-row">
                <span>Exterior Paint</span>
                <strong>
                  <i className="stock-dot" style={{ background: activeHex }} />
                  {activePaintName}
                </strong>
              </div>
              <div className="build-row">
                <span>Wheels</span>
                <strong>{wheel.name} ({wheel.priceDelta})</strong>
              </div>
              <div className="build-row">
                <span>Wheel Finish</span>
                <strong>
                  <i className="stock-dot" style={{ background: wheelColor.hex }} />
                  {wheelColor.name}
                </strong>
              </div>
              <div className="build-row">
                <span>Interior Trim</span>
                <strong>
                  <i className="stock-dot" style={{ background: interior.accentHex || interior.hex }} />
                  {interior.name}
                </strong>
              </div>
              <div className="build-row is-total">
                <span>Estimated Base</span>
                <strong>{model.price}</strong>
              </div>
            </div>

            <form
              className="reserve-form"
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
            >
              <input type="text" required placeholder="Full name" className="reserve-input" />
              <input type="email" required placeholder="Email address" className="reserve-input" />
              <button type="submit" className="pill-btn pill-btn-accent reserve-submit">
                <span>Request Private Allocation</span>
                <ArrowUpRight size={15} />
              </button>
            </form>
          </>
        ) : (
          <div className="reserve-success">
            <div className="success-ring"><Check size={28} /></div>
            <h3>Build Sheet Reserved</h3>
            <p>
              Our TorqueAutos concierge has saved your bespoke {model.shortName} configuration in{' '}
              <strong>{activePaintName}</strong>. We will reach out shortly with allocation timing.
            </p>
            <button className="pill-btn" onClick={() => { setSubmitted(false); onClose(); }}>
              Back to Showroom
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
