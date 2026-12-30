import React from 'react';

interface WheelIconProps {
  variant: 'mesh' | 'split' | 'aero' | 'ceramic';
  active?: boolean;
  tintHex?: string;
}

export const WheelIcon: React.FC<WheelIconProps> = ({ variant, active, tintHex }) => {
  const stroke = tintHex || (active ? '#F5ECEF' : '#CFC7CA');

  return (
    <svg
      viewBox="0 0 80 80"
      className="wheel-svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`rim-bg-${variant}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#161416" />
          <stop offset="72%" stopColor="#0e0d0f" />
          <stop offset="94%" stopColor="#262326" />
          <stop offset="100%" stopColor="#090809" />
        </radialGradient>
        <linearGradient id={`rim-lip-${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
          <stop offset="45%" stopColor={stroke} stopOpacity="0.7" />
          <stop offset="100%" stopColor="#4c484a" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      {/* Outer tire / barrel */}
      <circle cx="40" cy="40" r="36" fill={`url(#rim-bg-${variant})`} stroke={`url(#rim-lip-${variant})`} strokeWidth="2.8" />
      <circle cx="40" cy="40" r="31.5" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="0.9" />

      {/* Inner ceramic rotor & caliper */}
      {variant === 'ceramic' && (
        <g>
          <circle cx="40" cy="40" r="21" fill="#636163" fillOpacity="0.38" />
          <path
            d="M20 26 A23 23 0 0 0 20 54 L27 50 A15 15 0 0 1 27 30 Z"
            fill="#8E8B8D"
            opacity="0.78"
          />
        </g>
      )}

      {/* Spokes */}
      {variant === 'mesh' && (
        <g stroke={stroke} strokeWidth="2" strokeLinecap="round" opacity="0.9">
          {Array.from({ length: 10 }).map((_, i) => {
            const angle = (i * 36 * Math.PI) / 180;
            const a1 = ((i * 36 - 11) * Math.PI) / 180;
            const a2 = ((i * 36 + 11) * Math.PI) / 180;
            const mx = 40 + Math.cos(angle) * 14;
            const my = 40 + Math.sin(angle) * 14;
            const ox1 = 40 + Math.cos(a1) * 32;
            const oy1 = 40 + Math.sin(a1) * 32;
            const ox2 = 40 + Math.cos(a2) * 32;
            const oy2 = 40 + Math.sin(a2) * 32;
            return (
              <g key={i}>
                <line x1={40 + Math.cos(angle) * 8} y1={40 + Math.sin(angle) * 8} x2={mx} y2={my} />
                <line x1={mx} y1={my} x2={ox1} y2={oy1} />
                <line x1={mx} y1={my} x2={ox2} y2={oy2} />
              </g>
            );
          })}
        </g>
      )}

      {variant === 'split' && (
        <g stroke={stroke} strokeWidth="2.1" strokeLinecap="round">
          {Array.from({ length: 7 }).map((_, i) => {
            const deg = i * (360 / 7);
            const a1 = ((deg - 10) * Math.PI) / 180;
            const a2 = ((deg + 10) * Math.PI) / 180;
            const base = (deg * Math.PI) / 180;
            return (
              <g key={i}>
                <line x1={40 + Math.cos(base) * 8.5} y1={40 + Math.sin(base) * 8.5} x2={40 + Math.cos(a1) * 32} y2={40 + Math.sin(a1) * 32} />
                <line x1={40 + Math.cos(base) * 8.5} y1={40 + Math.sin(base) * 8.5} x2={40 + Math.cos(a2) * 32} y2={40 + Math.sin(a2) * 32} />
              </g>
            );
          })}
        </g>
      )}

      {variant === 'aero' && (
        <g>
          <circle cx="40" cy="40" r="33.5" fill="none" stroke={`url(#rim-lip-${variant})`} strokeWidth="4.2" />
          <g stroke={stroke} strokeWidth="2.3" strokeLinecap="round">
            {Array.from({ length: 10 }).map((_, i) => {
              const base = (i * 36 * Math.PI) / 180;
              const a1 = ((i * 36 - 8) * Math.PI) / 180;
              const a2 = ((i * 36 + 8) * Math.PI) / 180;
              return (
                <g key={i}>
                  <line x1={40 + Math.cos(base) * 9} y1={40 + Math.sin(base) * 9} x2={40 + Math.cos(a1) * 31} y2={40 + Math.sin(a1) * 31} />
                  <line x1={40 + Math.cos(base) * 9} y1={40 + Math.sin(base) * 9} x2={40 + Math.cos(a2) * 31} y2={40 + Math.sin(a2) * 31} />
                </g>
              );
            })}
          </g>
        </g>
      )}

      {variant === 'ceramic' && (
        <g stroke={stroke} strokeWidth="1.9" strokeLinecap="round">
          {Array.from({ length: 5 }).map((_, i) => {
            const d = i * 72;
            const a1 = ((d - 16) * Math.PI) / 180;
            const a2 = ((d + 16) * Math.PI) / 180;
            const mid = (d * Math.PI) / 180;
            const hx = 40 + Math.cos(mid) * 11;
            const hy = 40 + Math.sin(mid) * 11;
            return (
              <g key={i}>
                <line x1={40 + Math.cos(mid) * 6} y1={40 + Math.sin(mid) * 6} x2={hx} y2={hy} />
                <line x1={hx} y1={hy} x2={40 + Math.cos(a1) * 32.5} y2={40 + Math.sin(a1) * 32.5} />
                <line x1={hx} y1={hy} x2={40 + Math.cos(a2) * 32.5} y2={40 + Math.sin(a2) * 32.5} />
              </g>
            );
          })}
        </g>
      )}

      {/* Center-lock hub */}
      <circle cx="40" cy="40" r="8.2" fill="#181719" stroke={stroke} strokeWidth="1.6" />
      <circle cx="40" cy="40" r="3.4" fill="#EF7DA8" opacity={active ? 0.95 : 0.4} />
    </svg>
  );
};
