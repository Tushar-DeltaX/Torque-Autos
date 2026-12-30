import React, { useEffect, useRef, useState } from 'react';
import { Flame, Gauge, Volume2, VolumeX, Wind, Zap } from 'lucide-react';
import { flatSixAudio } from '../utils/flatSixAudio';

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
  },
  sport: {
    label: 'SPORT',
    desc: 'Sharper Boxer-6 throttle mapping, active rear-axle steering, and open titanium valve tone with overrun crackles.',
    idleRpm: 1350,
    peakRpm: 7800,
    wingDeg: 24,
    downforce: 640,
    throttleResp: 'Razor Crisp',
    shiftSpeed: '115 ms',
    exhaustDb: 101,
  },
  track: {
    label: 'TRACK',
    desc: 'Full DRS swan-neck aero attack, maximum 860 kg downforce, and screaming 9,000 rpm motorsport shift strategy.',
    idleRpm: 1650,
    peakRpm: 9000,
    wingDeg: 34,
    downforce: 860,
    throttleResp: 'Instantaneous',
    shiftSpeed: '70 ms',
    exhaustDb: 112,
  },
};

const SECTORS = [
  { name: 'Hatzenbach', oldSec: 68.4, newSec: 65.1 },
  { name: 'Schwedenkreuz', oldSec: 44.2, newSec: 41.8 },
  { name: 'Karussell', oldSec: 52.6, newSec: 49.4 },
  { name: 'Pflanzgarten', oldSec: 61.9, newSec: 58.2 },
  { name: 'Döttinger Höhe', oldSec: 39.5, newSec: 37.9 },
];

export const TelemetryPage: React.FC = () => {
  const [mode, setMode] = useState<DriveMode>('track');
  const [rpm, setRpm] = useState(1650);
  const [isRevving, setIsRevving] = useState(false);
  const [audioOn, setAudioOn] = useState(false);

  const rafRef = useRef<number | null>(null);
  const targetRpmRef = useRef(MODE_CONFIG.track.idleRpm);
  const modeRef = useRef<DriveMode>(mode);
  const revRef = useRef(isRevving);

  const cfg = MODE_CONFIG[mode];

  useEffect(() => {
    modeRef.current = mode;
    revRef.current = isRevving;
    targetRpmRef.current = isRevving ? cfg.peakRpm : cfg.idleRpm;
  }, [mode, isRevving, cfg.idleRpm, cfg.peakRpm]);

  useEffect(() => {
    let current = rpm;
    const step = () => {
      const target = targetRpmRef.current;
      const speed = target > current ? 0.14 : 0.08;
      const jitter = Math.sin(performance.now() * 0.025) * 45;
      current += (target - current) * speed;
      const next = Math.max(800, Math.min(9200, Math.round(current + jitter * 0.35)));
      setRpm(next);
      flatSixAudio.update(next, revRef.current, modeRef.current);
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      flatSixAudio.stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleAudio = () => {
    if (audioOn) {
      flatSixAudio.stop();
      setAudioOn(false);
    } else {
      flatSixAudio.start();
      setAudioOn(true);
    }
  };

  const triggerRevPulse = (active: boolean) => {
    setIsRevving(active);
    if (active && !audioOn) {
      flatSixAudio.start();
      setAudioOn(true);
    }
  };

  const rpmRatio = Math.min(1, Math.max(0, rpm / 9500));
  const needleAngle = -130 + rpmRatio * 260;
  const arcTotal = 530;
  const arcOffset = arcTotal - arcTotal * rpmRatio;
  const shiftLights = Array.from({ length: 12 }, (_, i) => rpm >= 4200 + i * 420);
  const livePower = Math.round((rpm / 9000) * 478);

  return (
    <div className="subpage-shell">
      <section className="subpage-hero subpage-hero-compact">
        <div className="subpage-glow" aria-hidden="true" />
        <div className="section-container">
          <span className="section-eyebrow">BOXER-6 ACOUSTIC & DATA LAB</span>
          <h1 className="subpage-giant-title">
            LIVE <span>TELEMETRY</span>
          </h1>
          <p className="subpage-lead">
            Experience the real-time Web Audio synthesized 4.0L flat-six engine note, active DRS
            shift strategy, and Nürburgring Nordschleife sector telemetry.
          </p>
        </div>
      </section>

      <section className="telemetry-section" aria-label="Interactive Tachometer and Sound Lab">
        <div
          className="telemetry-ambient"
          aria-hidden="true"
          style={{
            opacity: isRevving ? 0.88 : 0.42,
            transform: `translate(-50%, -50%) scale(${isRevving ? 1.2 : 1})`,
          }}
        />

        <div className="section-container">
          <div className="section-header-split">
            <div className="audio-toggle-group">
              <button
                className={`pill-btn ${audioOn ? 'pill-btn-accent' : ''}`}
                onClick={toggleAudio}
              >
                {audioOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
                <span>{audioOn ? 'Flat-6 Engine Sound: ON' : 'Enable Flat-6 Audio'}</span>
              </button>
              <span className="audio-hint">Synthesized live via Web Audio API</span>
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
                    <linearGradient id="tachArcGrad2" x1="0" y1="1" x2="1" y2="0">
                      <stop offset="0%" stopColor="#8f2d56" />
                      <stop offset="55%" stopColor="#ef7da8" />
                      <stop offset="100%" stopColor="#ffd3e5" />
                    </linearGradient>
                    <filter id="pinkGlow2" x="-30%" y="-30%" width="160%" height="160%">
                      <feGaussianBlur stdDeviation="4" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>
                  <path
                    d="M 42 195 A 116 116 0 1 1 238 195"
                    fill="none"
                    stroke="rgba(255,255,255,0.09)"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 42 195 A 116 116 0 1 1 238 195"
                    fill="none"
                    stroke="url(#tachArcGrad2)"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={arcTotal}
                    strokeDashoffset={arcOffset}
                    filter="url(#pinkGlow2)"
                  />
                  {Array.from({ length: 10 }, (_, i) => {
                    const deg = -130 + (i / 9.5) * 260;
                    const rad = ((deg - 90) * Math.PI) / 180;
                    return (
                      <g key={i}>
                        <line
                          x1={140 + Math.cos(rad) * 90}
                          y1={136 + Math.sin(rad) * 90}
                          x2={140 + Math.cos(rad) * 100}
                          y2={136 + Math.sin(rad) * 100}
                          stroke={i >= 8 ? '#ef7da8' : 'rgba(243,238,240,0.45)'}
                          strokeWidth={i >= 8 ? '2.4' : '1.5'}
                        />
                        <text
                          x={140 + Math.cos(rad) * 74}
                          y={136 + Math.sin(rad) * 74 + 4}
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
                  <g transform={`translate(140, 136) rotate(${needleAngle})`}>
                    <line x1="0" y1="14" x2="0" y2="-94" stroke="#f3eef0" strokeWidth="2.8" strokeLinecap="round" filter="url(#pinkGlow2)" />
                    <circle cx="0" cy="0" r="8" fill="#161416" stroke="#ef7da8" strokeWidth="2.5" />
                  </g>
                </svg>

                <div className="tach-readout">
                  <span className="tach-rpm">{rpm.toLocaleString()}</span>
                  <span className="tach-unit">RPM · {isRevving ? 'FULL THROTTLE' : mode.toUpperCase()}</span>
                </div>
              </div>

              <button
                className={`pill-btn pill-btn-accent rev-btn ${isRevving ? 'is-active' : ''}`}
                onMouseDown={() => triggerRevPulse(true)}
                onMouseUp={() => triggerRevPulse(false)}
                onMouseLeave={() => triggerRevPulse(false)}
                onTouchStart={() => triggerRevPulse(true)}
                onTouchEnd={() => triggerRevPulse(false)}
              >
                <Flame size={15} />
                <span>{isRevving ? 'Release for Overrun Pops' : 'Hold to Rev & Hear Flat-6'}</span>
              </button>
            </div>

            <div className="telemetry-stats">
              <p className="telemetry-mode-desc">{cfg.desc}</p>
              <div className="telemetry-cards">
                <div className="telem-card">
                  <div className="telem-card-top"><Zap size={16} className="telem-icon" /><span>Live Output</span></div>
                  <strong className="telem-val">{livePower} kW</strong>
                  <div className="telem-bar"><span style={{ width: `${(livePower / 478) * 100}%` }} /></div>
                </div>
                <div className="telem-card">
                  <div className="telem-card-top"><Wind size={16} className="telem-icon" /><span>Active Downforce</span></div>
                  <strong className="telem-val">{cfg.downforce} kg</strong>
                  <div className="telem-bar"><span style={{ width: `${(cfg.downforce / 860) * 100}%` }} /></div>
                </div>
                <div className="telem-card">
                  <div className="telem-card-top"><Gauge size={16} className="telem-icon" /><span>PDK Shift Speed</span></div>
                  <strong className="telem-val">{cfg.shiftSpeed}</strong>
                  <span className="telem-sub">{cfg.throttleResp} throttle map</span>
                </div>
                <div className="telem-card">
                  <div className="telem-card-top"><Flame size={16} className="telem-icon" /><span>Exhaust Acoustic</span></div>
                  <strong className="telem-val">{isRevving ? cfg.exhaustDb : cfg.exhaustDb - 14} dB</strong>
                  <span className="telem-sub">Wing attack angle · {cfg.wingDeg}°</span>
                </div>
              </div>
            </div>
          </div>

          {/* Nürburgring Sector Comparison */}
          <div className="sector-card">
            <div className="section-header-split" style={{ marginBottom: 22 }}>
              <div>
                <span className="section-eyebrow">NORDSCHLEIFE BENCHMARK</span>
                <h2 className="wizard-title">Sector Time <span>Delta</span></h2>
              </div>
              <span className="config-price-tag">-14.2 sec Total Lap Advantage</span>
            </div>

            <div className="sector-list">
              {SECTORS.map((s) => {
                const delta = (s.newSec - s.oldSec).toFixed(1);
                return (
                  <div className="sector-row" key={s.name}>
                    <span className="sector-name">{s.name}</span>
                    <div className="sector-bars">
                      <div className="sector-bar-track">
                        <span className="sector-bar-old" style={{ width: `${(s.oldSec / 72) * 100}%` }} />
                      </div>
                      <div className="sector-bar-track">
                        <span className="sector-bar-new" style={{ width: `${(s.newSec / 72) * 100}%` }} />
                      </div>
                    </div>
                    <strong className="sector-delta">{delta}s</strong>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
