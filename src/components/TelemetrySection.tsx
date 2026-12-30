import React, { useEffect, useRef, useState } from 'react';
import { Gauge, Flame, Wind, Zap } from 'lucide-react';

type DriveMode = 'normal' | 'sport' | 'track';

const MODE_CONFIG: Record<
  DriveMode,
  {
    label: string;
    desc: string;
    idleRpm: number;
    peakRpm: number;
    wingDeg: number;
    downforce: number;
    throttleResp: string;
    shiftSpeed: string;
    exhaustDb: number;
    accent: string;
  }
> = {
  normal: {
    label: 'NORMAL',
    desc: 'Refined street calibration with closed exhaust valves and progressive suspension damping.',
    idleRpm: 1100,
    peakRpm: 6200,
    wingDeg: 14,
    downforce: 410,
    throttleResp: 'Progressive',
    shiftSpeed: '180 ms',
    exhaustDb: 86,
    accent: '#e991b3',
  },
  sport: {
    label: 'SPORT',
    desc: 'Sharper Boxer-6 throttle mapping, active rear-axle steering, and open titanium valve acoustic tone.',
    idleRpm: 1350,
    peakRpm: 7800,
    wingDeg: 24,
    downforce: 640,
    throttleResp: 'Razor Crisp',
    shiftSpeed: '115 ms',
    exhaustDb: 101,
    accent: '#ef7da8',
  },
  track: {
    label: 'TRACK',
    desc: 'Full DRS swan-neck aero attack, maximum 860 kg downforce, and motorsport 9,000 rpm shift strategy.',
    idleRpm: 1650,
    peakRpm: 9000,
    wingDeg: 34,
    downforce: 860,
    throttleResp: 'Instantaneous',
    shiftSpeed: '70 ms',
    exhaustDb: 112,
    accent: '#ff6ba6',
  },
};

export const TelemetrySection: React.FC = () => {
  const [mode, setMode] = useState<DriveMode>('track');
  const [rpm, setRpm] = useState(1650);
  const [isRevving, setIsRevving] = useState(false);
  const rafRef = useRef<number | null>(null);
  const targetRpmRef = useRef(MODE_CONFIG.track.idleRpm);

  const cfg = MODE_CONFIG[mode];

  useEffect(() => {
    targetRpmRef.current = isRevving ? cfg.peakRpm : cfg.idleRpm;
  }, [isRevving, cfg.idleRpm, cfg.peakRpm]);

  useEffect(() => {
    let current = rpm;
    const step = () => {
      const target = targetRpmRef.current;
      const speed = target > current ? 0.14 : 0.08;
      // Add subtle realistic flat-6 needle micro-flutter
      const jitter = (Math.sin(performance.now() * 0.025) * 45);
      current += (target - current) * speed;
      const next = Math.max(800, Math.min(9200, Math.round(current + jitter * 0.35)));
      setRpm(next);
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Gauge geometry: sweep from -130deg (0 RPM) to +130deg (9500 RPM)
  const rpmRatio = Math.min(1, Math.max(0, rpm / 9500));
  const needleAngle = -130 + rpmRatio * 260;
  const arcTotal = 530;
  const arcOffset = arcTotal - arcTotal * rpmRatio;
  const shiftLights = Array.from({ length: 12 }, (_, i) => {
    const threshold = 4200 + i * 420;
    return rpm >= threshold;
  });

  const livePower = Math.round((rpm / 9000) * 478);

  return (
    <section id="telemetry" className="telemetry-section" aria-label="Performance Telemetry">
      <div
        className="telemetry-ambient"
        aria-hidden="true"
        style={{
          opacity: isRevving ? 0.85 : 0.42,
          transform: `translate(-50%, -50%) scale(${isRevving ? 1.18 : 1})`,
        }}
      />

      <div className="section-container">
        <div className="section-header-split">
          <div>
            <span className="section-eyebrow">LIVE TELEMETRY · 4.0L BOXER-6</span>
            <h2 className="section-title">
              Nine Thousand <span>RPM</span>
            </h2>
          </div>
          <div className="mode-switcher" role="tablist" aria-label="Drive Modes">
            {(['normal', 'sport', 'track'] as DriveMode[]).map((m) => (
              <button
                key={m}
                role="tab"
                aria-selected={mode === m}
                className={`mode-btn ${mode === m ? 'is-active' : ''}`}
                onClick={() => setMode(m)}
              >
                {MODE_CONFIG[m].label}
              </button>
            ))}
          </div>
        </div>

        <div className="telemetry-grid">
          {/* Interactive SVG Tachometer */}
          <div className={`tach-card ${isRevving ? 'is-revving' : ''}`}>
            <div className="shift-lights" aria-hidden="true">
              {shiftLights.map((lit, idx) => (
                <span
                  key={idx}
                  className={`shift-led ${lit ? 'is-lit' : ''} ${idx >= 8 ? 'is-redline' : ''}`}
                />
              ))}
            </div>

            <div className="tach-wrap">
              <svg viewBox="0 0 280 240" className="tach-svg" aria-hidden="true">
                <defs>
                  <linearGradient id="tachArcGrad" x1="0" y1="1" x2="1" y2="0">
                    <stop offset="0%" stopColor="#8f2d56" />
                    <stop offset="55%" stopColor="#ef7da8" />
                    <stop offset="100%" stopColor="#ffd3e5" />
                  </linearGradient>
                  <filter id="pinkGlow" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Base track arc */}
                <path
                  d="M 42 195 A 116 116 0 1 1 238 195"
                  fill="none"
                  stroke="rgba(255,255,255,0.09)"
                  strokeWidth="12"
                  strokeLinecap="round"
                />

                {/* Active glowing RPM arc */}
                <path
                  d="M 42 195 A 116 116 0 1 1 238 195"
                  fill="none"
                  stroke="url(#tachArcGrad)"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={arcTotal}
                  strokeDashoffset={arcOffset}
                  filter="url(#pinkGlow)"
                />

                {/* Tick marks 0..9 */}
                {Array.from({ length: 10 }, (_, i) => {
                  const deg = -130 + (i / 9.5) * 260;
                  const rad = ((deg - 90) * Math.PI) / 180;
                  const x1 = 140 + Math.cos(rad) * 90;
                  const y1 = 136 + Math.sin(rad) * 90;
                  const x2 = 140 + Math.cos(rad) * 100;
                  const y2 = 136 + Math.sin(rad) * 100;
                  const lx = 140 + Math.cos(rad) * 74;
                  const ly = 136 + Math.sin(rad) * 74 + 4;
                  return (
                    <g key={i}>
                      <line
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke={i >= 8 ? '#ef7da8' : 'rgba(243,238,240,0.45)'}
                        strokeWidth={i >= 8 ? '2.4' : '1.5'}
                      />
                      <text
                        x={lx}
                        y={ly}
                        textAnchor="middle"
                        fill={i >= 8 ? '#f388b2' : 'rgba(243,238,240,0.68)'}
                        fontSize="11"
                        fontFamily="Exo 2, sans-serif"
                        fontStyle="italic"
                      >
                        {i}
                      </text>
                    </g>
                  );
                })}

                {/* Needle */}
                <g transform={`translate(140, 136) rotate(${needleAngle})`}>
                  <line
                    x1="0"
                    y1="14"
                    x2="0"
                    y2="-94"
                    stroke="#f3eef0"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    filter="url(#pinkGlow)"
                  />
                  <circle cx="0" cy="0" r="8" fill="#161416" stroke="#ef7da8" strokeWidth="2.5" />
                </g>
              </svg>

              <div className="tach-readout">
                <span className="tach-rpm">{rpm.toLocaleString()}</span>
                <span className="tach-unit">RPM · {isRevving ? 'WOT' : mode.toUpperCase()}</span>
              </div>
            </div>

            <button
              className={`pill-btn pill-btn-accent rev-btn ${isRevving ? 'is-active' : ''}`}
              onMouseDown={() => setIsRevving(true)}
              onMouseUp={() => setIsRevving(false)}
              onMouseLeave={() => setIsRevving(false)}
              onTouchStart={() => setIsRevving(true)}
              onTouchEnd={() => setIsRevving(false)}
              onClick={() => setIsRevving((v) => !v)}
            >
              <Flame size={15} />
              <span>{isRevving ? 'Release Throttle' : 'Hold or Click to Rev'}</span>
            </button>
          </div>

          {/* Right Live Telemetry Readouts */}
          <div className="telemetry-stats">
            <p className="telemetry-mode-desc">{cfg.desc}</p>

            <div className="telemetry-cards">
              <div className="telem-card">
                <div className="telem-card-top">
                  <Zap size={16} className="telem-icon" />
                  <span>Live Output</span>
                </div>
                <strong className="telem-val">{livePower} kW</strong>
                <div className="telem-bar">
                  <span style={{ width: `${(livePower / 478) * 100}%` }} />
                </div>
              </div>

              <div className="telem-card">
                <div className="telem-card-top">
                  <Wind size={16} className="telem-icon" />
                  <span>Active Downforce</span>
                </div>
                <strong className="telem-val">{cfg.downforce} kg</strong>
                <div className="telem-bar">
                  <span style={{ width: `${(cfg.downforce / 860) * 100}%` }} />
                </div>
              </div>

              <div className="telem-card">
                <div className="telem-card-top">
                  <Gauge size={16} className="telem-icon" />
                  <span>PDK Shift Speed</span>
                </div>
                <strong className="telem-val">{cfg.shiftSpeed}</strong>
                <span className="telem-sub">{cfg.throttleResp} throttle map</span>
              </div>

              <div className="telem-card">
                <div className="telem-card-top">
                  <Flame size={16} className="telem-icon" />
                  <span>Exhaust Acoustic</span>
                </div>
                <strong className="telem-val">{isRevving ? cfg.exhaustDb : cfg.exhaustDb - 14} dB</strong>
                <span className="telem-sub">Wing attack angle · {cfg.wingDeg}°</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
