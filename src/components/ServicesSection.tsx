import React, { useState } from 'react';
import { Check, ArrowUpRight } from 'lucide-react';

interface ServiceItem {
  id: string;
  tab: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  metric: string;
  metricLabel: string;
  deliverables: string[];
}

const SERVICES: ServiceItem[] = [
  {
    id: 'pts',
    tab: 'Paint to Sample',
    eyebrow: 'BESPOKE ATELIER',
    title: 'Signature Color Formulation',
    description:
      'Commission an exclusive multi-stage metallic finish like Sakura Blush or match any personal sample under laboratory-grade studio illumination before hand spraying.',
    image: '/assets/hero-car.jpg',
    metric: '140+',
    metricLabel: 'Bespoke Pigment Formulas',
    deliverables: [
      'Physical spray-out speedform samples for natural & studio light review',
      'Hand-finished carbon weave tinting & caliper color harmonization',
      'Full-body satin or gloss self-healing PPF installation',
    ],
  },
  {
    id: 'track',
    tab: 'Track Setup',
    eyebrow: 'MOTORSPORT ENGINEERING',
    title: 'Corner-Balance & Aero Calibration',
    description:
      'Factory-trained Porsche race engineers dial in camber, rake, rebound, and swan-neck wing pitch specifically for your home circuit and driving style.',
    image: '/assets/config-rear.jpg',
    metric: '0.02°',
    metricLabel: 'Laser Alignment Precision',
    deliverables: [
      'Dynamic 4-pad corner balancing calibrated with driver ballast',
      'Circuit-specific tire pressure & suspension telemetry baseline',
      'Pre- and post-track-day torque, ceramic brake & fluid inspection',
    ],
  },
  {
    id: 'delivery',
    tab: 'Vault Delivery',
    eyebrow: 'PRIVATE CONCIERGE',
    title: 'Enclosed White-Glove Handover',
    description:
      'Whether arriving in a climate-controlled private transporter or unveiled under our dark studio softboxes, every delivery is choreographed down to the last reflection.',
    image: '/assets/showcase-gold.jpg',
    metric: '100%',
    metricLabel: 'Climate-Controlled Transit',
    deliverables: [
      'Global enclosed air & land transport with live GPS telemetry',
      'Private studio unveiling with custom silk car cover & build book',
      'Dedicated master technician orientation on all chassis systems',
    ],
  },
  {
    id: 'concierge',
    tab: 'Circuit Concierge',
    eyebrow: 'OWNERSHIP CLUB',
    title: 'Global Paddock & Track Access',
    description:
      'Join private twilight circuit sessions with on-site tire engineers, pro coaching telemetry reviews, and priority allocation windows for upcoming GT allocations.',
    image: '/assets/thumb-blue.jpg',
    metric: '12',
    metricLabel: 'Private Circuit Days / Yr',
    deliverables: [
      'Priority invitations to closed-track GT3 RS driving experiences',
      'Direct telemetry coaching & video lap overlay comparisons',
      'Secured dehumidified vault storage with battery & tire care',
    ],
  },
];

interface ServicesSectionProps {
  onBook: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onBook }) => {
  const [activeId, setActiveId] = useState(SERVICES[0].id);
  const current = SERVICES.find((s) => s.id === activeId) || SERVICES[0];

  return (
    <section id="services" className="services-section" aria-label="Bespoke Services">
      <div className="section-container">
        <div className="section-header-split">
          <div>
            <span className="section-eyebrow">OWNERSHIP & ATELIER</span>
            <h2 className="section-title">
              Tailored <span>Services</span>
            </h2>
          </div>

          <div className="service-tabs" role="tablist" aria-label="Service categories">
            {SERVICES.map((svc) => (
              <button
                key={svc.id}
                role="tab"
                aria-selected={svc.id === activeId}
                className={`service-tab ${svc.id === activeId ? 'is-active' : ''}`}
                onClick={() => setActiveId(svc.id)}
              >
                {svc.tab}
              </button>
            ))}
          </div>
        </div>

        <div className="service-panel" key={current.id}>
          <div className="service-media">
            <img src={current.image} alt={current.title} className="service-img" />
            <div className="service-metric-badge">
              <strong>{current.metric}</strong>
              <span>{current.metricLabel}</span>
            </div>
          </div>

          <div className="service-body">
            <span className="bento-kicker">{current.eyebrow}</span>
            <h3 className="service-title">{current.title}</h3>
            <p className="service-desc">{current.description}</p>

            <ul className="service-list">
              {current.deliverables.map((item) => (
                <li key={item}>
                  <span className="service-check"><Check size={13} /></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <button className="pill-btn pill-btn-accent" onClick={onBook}>
              <span className="pill-chevron">›</span>
              <span>Book Private Consultation</span>
              <ArrowUpRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
