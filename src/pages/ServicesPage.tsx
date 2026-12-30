import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ServicesSection } from '../components/ServicesSection';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Private Atelier Consultation',
    desc: 'Select your base allocation, review physical Paint-to-Sample speedforms, and dial in wheel, caliper, and Race-Tex interior harmonies.',
  },
  {
    step: '02',
    title: 'Build, PPF & Aero Calibration',
    desc: 'Every surface is wrapped in self-healing protection while our motorsport technicians execute laser alignment and corner balancing.',
  },
  {
    step: '03',
    title: 'Vault Unveiling & Concierge',
    desc: 'Take delivery under our dark studio softboxes or via enclosed climate-controlled transport with priority track-day paddock access.',
  },
];

export const ServicesPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="subpage-shell">
      <section className="subpage-hero subpage-hero-compact">
        <div className="subpage-glow" aria-hidden="true" />
        <div className="section-container">
          <span className="section-eyebrow">BESPOKE OWNERSHIP</span>
          <h1 className="subpage-giant-title">
            ATELIER <span>SERVICES</span>
          </h1>
          <p className="subpage-lead">
            From one-off metallic pigment formulation to private circuit engineering, every detail
            of ownership is curated under one dark luxury roof.
          </p>
        </div>
      </section>

      <ServicesSection onBook={() => navigate('/contact?inquiry=pts')} />

      <section className="process-section">
        <div className="section-container">
          <div className="section-header-center">
            <span className="section-eyebrow">COMMISSION JOURNEY</span>
            <h2 className="section-title">Three Steps to <span>Delivery</span></h2>
          </div>
          <div className="process-grid">
            {PROCESS_STEPS.map((s) => (
              <article className="process-card" key={s.step}>
                <span className="process-num">{s.step}</span>
                <h3 className="bento-title">{s.title}</h3>
                <p className="bento-text">{s.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
