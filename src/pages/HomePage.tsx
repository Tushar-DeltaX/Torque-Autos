import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { PORSCHE_MODELS } from '../data/porscheData';
import { ComparisonSlider } from '../components/ComparisonSlider';
import { SpecsModal, StockDrawer } from '../components/Modals';

gsap.registerPlugin(ScrollTrigger);

const PORTALS = [
  { to: '/configurator', kicker: 'STUDIO & FINANCE', title: 'Configurator', desc: 'Paint-to-Sample, 360° orbit viewer, AI Spec Wizard & PDF build sheet.' },
  { to: '/telemetry', kicker: 'BOXER-6 AUDIO LAB', title: 'Telemetry', desc: 'Interactive 9,000 rpm tachometer with real synthesized Flat-6 sound.' },
  { to: '/models', kicker: 'AERO & HERITAGE', title: 'Models & RS', desc: 'Compare 911 variants, wind-tunnel engineering, and 50-year lineage.' },
  { to: '/showrooms', kicker: 'GLOBAL TRACKER', title: 'Showrooms', desc: 'Explore live allocations across 7 flagship TorqueAutos studios.' },
];

export const HomePage: React.FC = () => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [specsOpen, setSpecsOpen] = useState(false);
  const [stockOpen, setStockOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-giant-text', {
        y: 65,
        opacity: 0,
        scaleY: 1.32,
        duration: 1.0,
        ease: 'power4.out',
      });
      gsap.from('.hero-car-wrap', {
        x: 64,
        scale: 0.94,
        opacity: 0,
        duration: 1.1,
        delay: 0.12,
        ease: 'power4.out',
      });
      gsap.from('.hero-specs .spec-item', {
        y: 22,
        opacity: 0,
        stagger: 0.08,
        duration: 0.65,
        delay: 0.25,
        ease: 'power3.out',
      });
      gsap.from('.hero-actions .pill-btn', {
        y: 16,
        opacity: 0,
        stagger: 0.07,
        duration: 0.6,
        delay: 0.35,
        ease: 'power3.out',
      });

      gsap.to('.hero-giant-text', {
        y: -85,
        opacity: 0.42,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.85,
        },
      });
      gsap.to('.hero-car-wrap', {
        y: -44,
        x: -20,
        scale: 1.04,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.85,
        },
      });

      gsap.from('.rear-card', {
        y: 40,
        opacity: 0,
        scale: 0.97,
        stagger: 0.14,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.rear-gallery', start: 'top 80%', once: true },
      });

      gsap.from('.portal-card', {
        y: 28,
        opacity: 0,
        stagger: 0.09,
        duration: 0.72,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.portal-grid', start: 'top 82%', once: true },
      });

      gsap.fromTo(
        '.showcase-giant-text',
        { letterSpacing: '-0.06em', y: 65, opacity: 0.3 },
        {
          letterSpacing: '0.015em',
          y: -16,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.showcase-section',
            start: 'top 92%',
            end: 'center center',
            scrub: 1,
          },
        }
      );
      gsap.fromTo(
        '.showcase-car-wrap',
        { scale: 0.9, y: 50 },
        {
          scale: 1.03,
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.showcase-section',
            start: 'top 92%',
            end: 'bottom bottom',
            scrub: 1,
          },
        }
      );
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapRef}>
      {/* Hero Showcase */}
      <section className="hero-section">
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-stage">
          <h1 className="hero-giant-text" aria-label="Porsche">PORSCHE</h1>
          <div className="hero-car-wrap">
            <div className="hero-floor-glow" aria-hidden="true" />
            <div className="hero-car-shadow" aria-hidden="true" />
            <img
              src="/assets/hero-studio.png"
              alt="Blush rose-pink metallic Porsche 911 GT3 RS"
              className="hero-car-img"
              draggable={false}
            />
          </div>
        </div>

        <div className="hero-specs">
          <div className="spec-item">
            <span className="spec-value">478 kW</span>
            <span className="spec-label">Power</span>
          </div>
          <div className="spec-item">
            <span className="spec-value">2.7 sec</span>
            <span className="spec-label">0–100 km/h</span>
          </div>
          <div className="spec-item">
            <span className="spec-value">230 km/h</span>
            <span className="spec-label">Top speed</span>
          </div>
        </div>

        <div className="hero-actions">
          <button className="pill-btn" onClick={() => setSpecsOpen(true)}>
            <span className="pill-chevron">›</span>
            <span>Specifications</span>
          </button>
          <Link to="/configurator" className="pill-btn">
            <span className="pill-chevron">›</span>
            <span>Configurator</span>
          </Link>
          <button className="pill-btn" onClick={() => setStockOpen(true)}>
            <span className="pill-chevron">›</span>
            <span>In Stock</span>
          </button>
        </div>

        <div className="scroll-cue" aria-hidden="true">
          <span>Scroll</span>
          <div className="scroll-cue-track" />
        </div>
      </section>

      {/* Razor-Sharp Dual Rear Studio Gallery */}
      <section className="rear-gallery" aria-label="Rear aerodynamic details">
        <div className="rear-gallery-grid">
          <article className="rear-card">
            <img
              src="/assets/rear-left-hq.jpg"
              alt="Porsche 911 GT3 RS straight-on rear carbon diffuser and dual exhaust"
              className="rear-img"
              draggable={false}
            />
            <div className="rear-card-scrim" aria-hidden="true" />
            <div className="rear-caption">
              <div>
                <span className="rear-caption-kicker">REAR DIFFUSER · CENTER EXIT</span>
                <h3 className="rear-caption-title">Dual Titanium Exhaust & LED Blade</h3>
              </div>
              <span className="rear-caption-stat">112 dB</span>
            </div>
          </article>

          <article className="rear-card">
            <img
              src="/assets/rear-right-hq.jpg"
              alt="Porsche 911 GT3 RS rear three-quarter swan-neck wing close-up"
              className="rear-img"
              draggable={false}
            />
            <div className="rear-card-scrim" aria-hidden="true" />
            <div className="rear-caption">
              <div>
                <span className="rear-caption-kicker">ACTIVE DRS AERO</span>
                <h3 className="rear-caption-title">Carbon Swan-Neck Rear Wing</h3>
              </div>
              <span className="rear-caption-stat">860 kg</span>
            </div>
          </article>
        </div>

        <div className="rear-strip-meta">
          <div className="rear-meta-item"><strong>4.0L Flat-6</strong><span>Naturally Aspirated</span></div>
          <div className="rear-meta-item"><strong>860 kg</strong><span>Downforce @ 285 km/h</span></div>
          <div className="rear-meta-item"><strong>1,450 kg</strong><span>DIN Curb Weight</span></div>
          <div className="rear-meta-item"><strong>9,000 rpm</strong><span>Redline Limit</span></div>
        </div>
      </section>

      {/* Feature #1: Before / After Paint & Spec Comparison Slider */}
      <ComparisonSlider />

      {/* Explore Dedicated Pages Portal */}
      <section className="portals-section" aria-label="Explore Showroom Pages">
        <div className="section-container">
          <div className="section-header-center">
            <span className="section-eyebrow">EXPERIENCE EVERY DIMENSION</span>
            <h2 className="section-title">Explore the <span>Showroom</span></h2>
          </div>

          <div className="portal-grid">
            {PORTALS.map((p) => (
              <Link to={p.to} className="portal-card" key={p.to}>
                <div className="portal-card-top">
                  <span className="bento-kicker">{p.kicker}</span>
                  <ArrowUpRight size={17} className="portal-arrow" />
                </div>
                <h3 className="portal-title">{p.title}</h3>
                <p className="portal-desc">{p.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Giant PORSCHE 911 Showcase */}
      <section className="showcase-section">
        <div className="showcase-glow" aria-hidden="true" />
        <div className="showcase-stage">
          <h2 className="showcase-giant-text" aria-label="Porsche 911">PORSCHE 911</h2>
          <div className="showcase-car-wrap">
            <img
              src="/assets/showcase-studio.png"
              alt="Blush rose-pink metallic Porsche 911 GT3 RS with satin gold forged wheels"
              className="showcase-car-img"
              draggable={false}
            />
          </div>
        </div>
        <div className="showcase-bottom-fade" aria-hidden="true" />
      </section>

      <SpecsModal open={specsOpen} onClose={() => setSpecsOpen(false)} model={PORSCHE_MODELS[0]} />
      <StockDrawer
        open={stockOpen}
        onClose={() => setStockOpen(false)}
        onSelectForConfig={() => {
          window.location.href = '/configurator';
        }}
      />
    </div>
  );
};
