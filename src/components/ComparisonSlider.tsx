import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

interface ComparePreset {
  id: string;
  label: string;
  leftLabel: string;
  leftSub: string;
  leftImg: string;
  leftFilter?: string;
  rightLabel: string;
  rightSub: string;
  rightImg: string;
  rightFilter?: string;
}

const PRESETS: ComparePreset[] = [
  {
    id: 'blush-obsidian',
    label: 'Blush vs Obsidian',
    leftLabel: 'Sakura Blush',
    leftSub: 'Bespoke Metallic',
    leftImg: '/assets/hero-car.jpg',
    rightLabel: 'Obsidian Black',
    rightSub: 'Stealth Spec',
    rightImg: '/assets/hero-car.jpg',
    rightFilter: 'saturate(0.1) brightness(0.58) contrast(1.26)',
  },
  {
    id: 'blush-blue',
    label: 'Blush vs Shark Blue',
    leftLabel: 'Sakura Blush',
    leftSub: 'GT3 RS Studio',
    leftImg: '/assets/config-rear.jpg',
    rightLabel: 'Shark Blue',
    rightSub: 'Heritage Finish',
    rightImg: '/assets/config-rear.jpg',
    rightFilter: 'hue-rotate(235deg) saturate(1.28) brightness(0.92) contrast(1.06)',
  },
  {
    id: 'black-gold-wheels',
    label: 'Black vs Aurum Gold',
    leftLabel: 'Satin Black Forged',
    leftSub: 'Standard RS Wheels',
    leftImg: '/assets/hero-car.jpg',
    rightLabel: 'Aurum Gold Forged',
    rightSub: 'Weissach Option',
    rightImg: '/assets/showcase-gold.jpg',
  },
];

export const ComparisonSlider: React.FC = () => {
  const [presetId, setPresetId] = useState(PRESETS[0].id);
  const [pos, setPos] = useState(50);
  const draggingRef = useRef(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS.find((p) => p.id === presetId) || PRESETS[0];

  const updateFromClientX = (clientX: number) => {
    if (!wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(4, Math.min(96, pct)));
  };

  return (
    <section className="compare-section" aria-label="Before and After Spec Comparison">
      <div className="section-container">
        <div className="section-header-split">
          <div>
            <span className="section-eyebrow">INTERACTIVE COMPARISON</span>
            <h2 className="section-title">
              Wipe Between <span>Specs</span>
            </h2>
          </div>

          <div className="service-tabs" role="tablist" aria-label="Comparison Presets">
            {PRESETS.map((p) => (
              <button
                key={p.id}
                role="tab"
                aria-selected={presetId === p.id}
                className={`service-tab ${presetId === p.id ? 'is-active' : ''}`}
                onClick={() => setPresetId(p.id)}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div
          ref={wrapRef}
          className="compare-stage"
          onPointerDown={(e) => {
            draggingRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            updateFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (!draggingRef.current) return;
            updateFromClientX(e.clientX);
          }}
          onPointerUp={() => {
            draggingRef.current = false;
          }}
          onPointerCancel={() => {
            draggingRef.current = false;
          }}
        >
          {/* Base Right Image */}
          <img
            src={preset.rightImg}
            alt={preset.rightLabel}
            className="compare-img"
            style={preset.rightFilter ? { filter: preset.rightFilter } : undefined}
            draggable={false}
          />

          {/* Clipped Left Image */}
          <div
            className="compare-left-layer"
            style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          >
            <img
              src={preset.leftImg}
              alt={preset.leftLabel}
              className="compare-img"
              style={preset.leftFilter ? { filter: preset.leftFilter } : undefined}
              draggable={false}
            />
          </div>

          {/* Labels */}
          <div className="compare-badge is-left">
            <strong>{preset.leftLabel}</strong>
            <span>{preset.leftSub}</span>
          </div>
          <div className="compare-badge is-right">
            <strong>{preset.rightLabel}</strong>
            <span>{preset.rightSub}</span>
          </div>

          {/* Draggable Vertical Handle */}
          <div className="compare-handle" style={{ left: `${pos}%` }} aria-hidden="true">
            <div className="compare-line" />
            <div className="compare-knob">
              <MoveHorizontal size={18} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
