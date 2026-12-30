import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { ContactSection } from '../components/ContactSection';

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const showroom = searchParams.get('showroom');

  return (
    <div className="subpage-shell">
      <section className="subpage-hero subpage-hero-compact">
        <div className="subpage-glow" aria-hidden="true" />
        <div className="section-container">
          <span className="section-eyebrow">
            {showroom ? `FLAGSHIP HUB · ${showroom.toUpperCase()}` : 'PRIVATE CONCIERGE'}
          </span>
          <h1 className="subpage-giant-title">
            CONTACT <span>STUDIO</span>
          </h1>
          <p className="subpage-lead">
            {showroom
              ? `Request a private viewing or allocation hold at our ${showroom} showroom.`
              : 'Connect with our dedicated Porsche GT specialists for studio viewings, Paint-to-Sample consultations, and private deliveries.'}
          </p>
        </div>
      </section>

      <ContactSection />
    </div>
  );
};
