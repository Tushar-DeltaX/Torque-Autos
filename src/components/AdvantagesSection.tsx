import React from 'react';
import { Wind, Layers, Disc3, Volume2, Cpu, Shield } from 'lucide-react';

interface BentoCardProps {
  className?: string;
  children: React.ReactNode;
}

const TiltBentoCard: React.FC<BentoCardProps> = ({ className = '', children }) => {
  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y / rect.height) - 0.5) * -6;
    const ry = ((x / rect.width) - 0.5) * 6;
    e.currentTarget.style.setProperty('--mx', `${x}px`);
    e.currentTarget.style.setProperty('--my', `${y}px`);
    e.currentTarget.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
  };

  const handleLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)';
  };

  return (
    <div
      className={`bento-card ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div className="bento-spotlight" aria-hidden="true" />
      <div className="bento-content">{children}</div>
    </div>
  );
};

export const AdvantagesSection: React.FC = () => {
  return (
    <section id="advantages" className="advantages-section" aria-label="Engineering Advantages">
      <div className="section-container">
        <div className="section-header-center">
          <span className="section-eyebrow">TRACK-BRED ARCHITECTURE</span>
          <h2 className="section-title">
            Engineered For <span>Dominance</span>
          </h2>
          <p className="section-desc">
            Every sculpted intake, carbon louver, and forged titanium component is wind-tunnel
            validated to deliver relentless grip without compromising bespoke studio presence.
          </p>
        </div>

        <div className="bento-grid">
          <TiltBentoCard className="bento-wide">
            <div className="bento-icon-wrap"><Wind size={19} /></div>
            <div className="bento-kicker">ACTIVE AERODYNAMICS</div>
            <h3 className="bento-title">DRS Swan-Neck Rear Wing</h3>
            <p className="bento-text">
              Hydraulically actuated dual-element wing flattens automatically down long straights
              and locks into full attack under braking, generating up to 860 kg of planted downforce.
            </p>
            <div className="aero-stream-wrap" aria-hidden="true">
              <svg viewBox="0 0 360 56" className="aero-svg">
                <path className="aero-line l1" d="M 0 14 Q 110 4 210 20 T 360 12" />
                <path className="aero-line l2" d="M 0 28 Q 120 14 230 34 T 360 24" />
                <path className="aero-line l3" d="M 0 42 Q 130 28 245 48 T 360 38" />
              </svg>
            </div>
            <div className="bento-stat-row">
              <div><strong>860 kg</strong><span>Peak Downforce</span></div>
              <div><strong>+120%</strong><span>vs. 991.2 GT3 RS</span></div>
              <div><strong>0.3 sec</strong><span>DRS Actuation</span></div>
            </div>
          </TiltBentoCard>

          <TiltBentoCard>
            <div className="bento-icon-wrap"><Layers size={19} /></div>
            <div className="bento-kicker">WEIGHT REDUCTION</div>
            <h3 className="bento-title">Full Carbon Monocoque</h3>
            <p className="bento-text">
              CFRP doors, roof, front wings, and vented hood shave critical mass from the
              highest center-of-gravity zones.
            </p>
            <div className="bento-big-metric">-22 kg</div>
          </TiltBentoCard>

          <TiltBentoCard>
            <div className="bento-icon-wrap"><Disc3 size={19} /></div>
            <div className="bento-kicker">STOPPING POWER</div>
            <h3 className="bento-title">PCCB Ceramic Brakes</h3>
            <p className="bento-text">
              Cross-drilled 410 mm front ceramic composite rotors resist fade through repeated
              280 km/h braking zones.
            </p>
            <div className="bento-big-metric">410 mm</div>
          </TiltBentoCard>

          <TiltBentoCard className="bento-wide-sound">
            <div className="bento-icon-wrap"><Volume2 size={19} /></div>
            <div className="bento-kicker">ACOUSTIC SIGNATURE</div>
            <h3 className="bento-title">Dual Center Titanium Exhaust</h3>
            <p className="bento-text">
              Unfiltered naturally aspirated boxer-six crescendo rising cleanly to a 9,000 rpm
              scream through laser-welded thin-wall titanium pipes.
            </p>
            <div className="sound-bars" aria-hidden="true">
              {Array.from({ length: 24 }, (_, i) => (
                <span
                  key={i}
                  className="sound-bar"
                  style={{
                    animationDelay: `${(i * 0.08) % 0.9}s`,
                    height: `${20 + Math.sin(i * 0.7) * 16 + 18}%`,
                  }}
                />
              ))}
            </div>
          </TiltBentoCard>

          <TiltBentoCard>
            <div className="bento-icon-wrap"><Cpu size={19} /></div>
            <div className="bento-kicker">CHASSIS CONTROL</div>
            <h3 className="bento-title">Steering-Wheel Dials</h3>
            <p className="bento-text">
              Four rotary motorsport dials tune compression, rebound, PTV+, and traction control
              on the fly.
            </p>
            <div className="bento-big-metric">4 Dials</div>
          </TiltBentoCard>

          <TiltBentoCard>
            <div className="bento-icon-wrap"><Shield size={19} /></div>
            <div className="bento-kicker">PROTECTION</div>
            <h3 className="bento-title">Bespoke Studio PPF</h3>
            <p className="bento-text">
              Self-healing satin or gloss stealth armor applied in a dust-free bay to preserve
              Sakura Blush Metallic forever.
            </p>
            <div className="bento-big-metric">10 yr</div>
          </TiltBentoCard>
        </div>
      </div>
    </section>
  );
};
