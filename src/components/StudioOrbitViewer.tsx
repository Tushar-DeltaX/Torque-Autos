import React, { useEffect, useRef, useState } from 'react';
import { RotateCw, Sun, ZoomIn, ZoomOut, MoveHorizontal } from 'lucide-react';

interface OrbitFrame {
  label: string;
  angle: string;
  src: string;
  hasLights?: 'front' | 'rear';
}

const ORBIT_FRAMES: OrbitFrame[] = [
  { label: 'Front 3/4 · Black', angle: '0°', src: '/assets/hero-car.jpg', hasLights: 'front' },
  { label: 'Front 3/4 · Aurum', angle: '45°', src: '/assets/showcase-gold.jpg', hasLights: 'front' },
  { label: 'Side Profile', angle: '90°', src: '/assets/thumb-blue.jpg' },
  { label: 'Rear 3/4 · DRS', angle: '145°', src: '/assets/rear-right-hq.jpg', hasLights: 'rear' },
  { label: 'Rear Straight', angle: '180°', src: '/assets/rear-left-hq.jpg', hasLights: 'rear' },
  { label: 'Rear 3/4 · Studio', angle: '225°', src: '/assets/config-rear.jpg', hasLights: 'rear' },
];

interface StudioOrbitViewerProps {
  paintFilter: string;
  paintName: string;
  glowColor: string;
}

export const StudioOrbitViewer: React.FC<StudioOrbitViewerProps> = ({
  paintFilter,
  paintName,
  glowColor,
}) => {
  const [frameIdx, setFrameIdx] = useState(0);
  const [autoRotate, setAutoRotate] = useState(false);
  const [lightsOn, setLightsOn] = useState(true);
  const [zoomed, setZoomed] = useState(false);
  const dragStartX = useRef<number | null>(null);
  const dragAccum = useRef(0);

  const frame = ORBIT_FRAMES[frameIdx];

  useEffect(() => {
    if (!autoRotate) return;
    const id = window.setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % ORBIT_FRAMES.length);
    }, 1500);
    return () => window.clearInterval(id);
  }, [autoRotate]);

  return (
    <div className="orbit-wrap">
      <div
        className={`orbit-stage ${zoomed ? 'is-zoomed' : ''}`}
        onPointerDown={(e) => {
          setAutoRotate(false);
          dragStartX.current = e.clientX;
          dragAccum.current = 0;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (dragStartX.current === null) return;
          const dx = e.clientX - dragStartX.current;
          dragStartX.current = e.clientX;
          dragAccum.current += dx;
          if (Math.abs(dragAccum.current) >= 48) {
            const step = dragAccum.current > 0 ? 1 : -1;
            setFrameIdx((prev) => (prev + step + ORBIT_FRAMES.length) % ORBIT_FRAMES.length);
            dragAccum.current = 0;
          }
        }}
        onPointerUp={() => {
          dragStartX.current = null;
        }}
        onPointerCancel={() => {
          dragStartX.current = null;
        }}
      >
        <div
          className="orbit-halo"
          aria-hidden="true"
          style={{
            background: `radial-gradient(circle, ${glowColor} 0%, transparent 72%)`,
          }}
        />

        <img
          key={frame.src}
          src={frame.src}
          alt={`Porsche 911 GT3 RS ${frame.label}`}
          className="orbit-img"
          style={{
            filter: frame.src.includes('thumb-blue')
              ? undefined
              : paintFilter === 'none'
                ? undefined
                : paintFilter,
            transform: zoomed ? 'scale(1.28)' : 'scale(1)',
          }}
          draggable={false}
        />

        {/* Subtle interactive headlight / taillight ignition sheen */}
        {lightsOn && frame.hasLights === 'front' && (
          <div className="orbit-headlight-glow" aria-hidden="true" />
        )}
        {lightsOn && frame.hasLights === 'rear' && (
          <div className="orbit-taillight-glow" aria-hidden="true" />
        )}

        <div className="orbit-hint">
          <MoveHorizontal size={14} />
          <span>Drag to Orbit · {frame.angle}</span>
        </div>

        <div className="orbit-badge">
          <strong>{frame.label}</strong>
          <span>{frame.src.includes('thumb-blue') ? 'Shark Blue Reference' : paintName}</span>
        </div>
      </div>

      {/* Angle strip & controls */}
      <div className="orbit-controls">
        <div className="orbit-dots" role="tablist" aria-label="Studio camera angles">
          {ORBIT_FRAMES.map((f, i) => (
            <button
              key={f.label}
              role="tab"
              aria-selected={i === frameIdx}
              className={`orbit-angle-btn ${i === frameIdx ? 'is-active' : ''}`}
              onClick={() => {
                setAutoRotate(false);
                setFrameIdx(i);
              }}
            >
              {f.angle}
            </button>
          ))}
        </div>

        <div className="orbit-tools">
          <button
            className={`orbit-tool-btn ${autoRotate ? 'is-active' : ''}`}
            onClick={() => setAutoRotate((v) => !v)}
            title="Auto-rotate angles"
          >
            <RotateCw size={14} />
            <span>{autoRotate ? 'Orbiting' : 'Auto Orbit'}</span>
          </button>
          <button
            className={`orbit-tool-btn ${lightsOn ? 'is-active' : ''}`}
            onClick={() => setLightsOn((v) => !v)}
            title="Toggle LED lighting glow"
          >
            <Sun size={14} />
            <span>Lights</span>
          </button>
          <button
            className={`orbit-tool-btn ${zoomed ? 'is-active' : ''}`}
            onClick={() => setZoomed((v) => !v)}
            title="Toggle studio zoom"
          >
            {zoomed ? <ZoomOut size={14} /> : <ZoomIn size={14} />}
            <span>{zoomed ? 'Reset' : 'Zoom'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
