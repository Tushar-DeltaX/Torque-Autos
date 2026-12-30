import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { PORSCHE_MODELS } from '../data/porscheData';
import { AdvantagesSection } from '../components/AdvantagesSection';
import { HeritageSection } from '../components/HeritageSection';

gsap.registerPlugin(ScrollTrigger);

export const ModelsPage: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.lineup-card', {
        y: 36,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: 'power3.out',
      });
      gsap.from('.bento-card', {
        y: 28,
        opacity: 0,
        stagger: 0.07,
        duration: 0.72,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.bento-grid', start: 'top 82%', once: true },
      });
      gsap.to('.timeline-progress', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '.heritage-section',
          start: 'top 72%',
          end: 'center 52%',
          scrub: 0.8,
        },
      });
      gsap.from('.timeline-item', {
        y: 28,
        opacity: 0,
        stagger: 0.1,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.timeline-grid', start: 'top 82%', once: true },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="subpage-shell">
      <section className="subpage-hero">
        <div className="subpage-glow" aria-hidden="true" />
        <div className="section-container">
          <span className="section-eyebrow">992 RENNSPORT LINEUP</span>
          <h1 className="subpage-giant-title">
            MODELS <span>911</span>
          </h1>
          <p className="subpage-lead">
            Three distinct expressions of the naturally aspirated 4.0L flat-six icon — from the
            bespoke Sakura Blush Edition to the full Weissach circuit weapon.
          </p>

          <div className="lineup-grid">
            {PORSCHE_MODELS.map((model) => (
              <article className="lineup-card" key={model.id}>
                <div className="lineup-img-box">
                  <img
                    src={model.thumb}
                    alt={model.shortName}
                    className="lineup-img"
                    draggable={false}
                  />
                  <span className="stock-badge">{model.price}</span>
                </div>
                <div className="lineup-body">
                  <span className="bento-kicker">{model.displayWord}</span>
                  <h2 className="lineup-title">{model.shortName}</h2>
                  <p className="lineup-sub">{model.subtitle}</p>

                  <div className="lineup-specs">
                    <div><span>Power</span><strong>{model.powerLabel}</strong></div>
                    <div><span>0–100</span><strong>{model.zeroToHundredLabel}</strong></div>
                    <div><span>Top</span><strong>{model.topSpeedLabel}</strong></div>
                    <div><span>Weight</span><strong>{model.weight}</strong></div>
                  </div>

                  <Link
                    to={`/configurator?model=${model.id}`}
                    className="pill-btn pill-btn-accent lineup-btn"
                  >
                    <span className="pill-chevron">›</span>
                    <span>Configure Model</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <AdvantagesSection />
      <HeritageSection />
    </div>
  );
};
