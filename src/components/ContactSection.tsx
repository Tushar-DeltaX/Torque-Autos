import React, { useState } from 'react';
import { ArrowUpRight, Check, Clock, Mail, MapPin, Phone } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="contact-section" aria-label="Private Showroom Contact">
      <div className="contact-glow" aria-hidden="true" />
      <div className="section-container">
        <div className="contact-grid">
          <div className="contact-info">
            <span className="section-eyebrow">PRIVATE SHOWROOM</span>
            <h2 className="section-title">
              Reserve Your <span>Viewing</span>
            </h2>
            <p className="section-desc contact-desc">
              Schedule a private after-hours studio inspection, Paint-to-Sample review, or
              closed-track test allocation with a dedicated TorqueAutos specialist.
            </p>

            <div className="contact-details">
              <div className="contact-detail-row">
                <span className="contact-icon"><MapPin size={16} /></span>
                <div>
                  <strong>Flagship Studio</strong>
                  <span>742 Bespoke Drive, Design District</span>
                </div>
              </div>
              <div className="contact-detail-row">
                <span className="contact-icon"><Clock size={16} /></span>
                <div>
                  <strong>Private Appointments</strong>
                  <span>Mon – Sun · 10:00 AM – 9:00 PM (After-hours on request)</span>
                </div>
              </div>
              <div className="contact-detail-row">
                <span className="contact-icon"><Phone size={16} /></span>
                <div>
                  <strong>Concierge Line</strong>
                  <span>+1 (310) 555-0911</span>
                </div>
              </div>
              <div className="contact-detail-row">
                <span className="contact-icon"><Mail size={16} /></span>
                <div>
                  <strong>Allocation Desk</strong>
                  <span>concierge@torqueautos.studio</span>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            {!sent ? (
              <form
                className="contact-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <div className="form-row-2">
                  <label className="form-field">
                    <span>Full Name</span>
                    <input type="text" required placeholder="Alex Morgan" className="reserve-input" />
                  </label>
                  <label className="form-field">
                    <span>Email Address</span>
                    <input type="email" required placeholder="alex@domain.com" className="reserve-input" />
                  </label>
                </div>

                <label className="form-field">
                  <span>Inquiry Type</span>
                  <select className="reserve-input contact-select" defaultValue="viewing">
                    <option value="viewing">Private Studio Viewing</option>
                    <option value="pts">Paint-to-Sample Consultation</option>
                    <option value="allocation">911 GT3 RS Allocation</option>
                    <option value="track">Circuit Concierge & Track Setup</option>
                  </select>
                </label>

                <label className="form-field">
                  <span>Preferred Notes</span>
                  <textarea
                    rows={3}
                    placeholder="Share your desired specification, color direction, or preferred viewing date..."
                    className="reserve-input contact-textarea"
                  />
                </label>

                <button type="submit" className="pill-btn pill-btn-accent contact-submit">
                  <span className="pill-chevron">›</span>
                  <span>Send Private Inquiry</span>
                  <ArrowUpRight size={14} />
                </button>
              </form>
            ) : (
              <div className="reserve-success">
                <div className="success-ring"><Check size={28} /></div>
                <h3>Invitation Confirmed</h3>
                <p>
                  Our TorqueAutos private concierge has received your inquiry and will reply with
                  available studio viewing slots within 2 business hours.
                </p>
                <button className="pill-btn" onClick={() => setSent(false)}>
                  Send Another Message
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
