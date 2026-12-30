import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { GLOBAL_SHOWROOMS, type ShowroomAllocation } from '../data/porscheData';

type StatusFilter = 'All' | 'Available' | 'In Transit' | 'Reserved';

const CONTINENT_PATHS = [
  // Stylized minimalist dark world continents (1000x440 viewBox)
  'M85,95 L235,88 L280,145 L252,208 L220,235 L195,212 L152,208 L120,175 Z', // North America
  'M230,255 L292,262 L322,316 L295,388 L262,372 L245,318 Z', // South America
  'M442,95 L536,88 L552,148 L512,174 L452,165 Z', // Europe
  'M448,186 L552,190 L578,266 L544,352 L494,356 L472,272 L438,240 Z', // Africa
  'M548,88 L825,84 L858,158 L814,228 L724,254 L652,238 L576,204 Z', // Asia
  'M748,278 L802,282 L818,312 L762,316 Z', // SE Asia
  'M768,322 L878,326 L888,382 L788,386 Z', // Australia
];

export const ShowroomsPage: React.FC = () => {
  const [filter, setFilter] = useState<StatusFilter>('All');
  const [activeId, setActiveId] = useState<string>(GLOBAL_SHOWROOMS[0].id);

  const visible =
    filter === 'All'
      ? GLOBAL_SHOWROOMS
      : GLOBAL_SHOWROOMS.filter((s) => s.status === filter);

  const active: ShowroomAllocation =
    visible.find((s) => s.id === activeId) || visible[0] || GLOBAL_SHOWROOMS[0];

  return (
    <div className="subpage-shell">
      <section className="subpage-hero subpage-hero-compact">
        <div className="subpage-glow" aria-hidden="true" />
        <div className="section-container">
          <span className="section-eyebrow">GLOBAL ALLOCATION TRACKER</span>
          <h1 className="subpage-giant-title">
            WORLD <span>SHOWROOMS</span>
          </h1>
          <p className="subpage-lead">
            Track live Porsche 911 GT3 RS showroom inventory, in-transit builds, and private
            allocation vaults across seven flagship cities worldwide.
          </p>
        </div>
      </section>

      <section className="showrooms-section">
        <div className="section-container">
          <div className="section-header-split">
            <div className="service-tabs" role="tablist" aria-label="Allocation Status Filter">
              {(['All', 'Available', 'In Transit', 'Reserved'] as StatusFilter[]).map((st) => (
                <button
                  key={st}
                  role="tab"
                  aria-selected={filter === st}
                  className={`service-tab ${filter === st ? 'is-active' : ''}`}
                  onClick={() => setFilter(st)}
                >
                  {st}
                </button>
              ))}
            </div>
            <span className="config-meta-chip">Showing {visible.length} of {GLOBAL_SHOWROOMS.length} Hubs</span>
          </div>

          <div className="map-layout">
            {/* Dark Stylized Interactive SVG World Map */}
            <div className="world-map-card">
              <svg viewBox="0 0 1000 440" className="world-map-svg" aria-label="Global showroom map">
                <defs>
                  <pattern id="dotGrid" width="18" height="18" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1" fill="rgba(255,255,255,0.06)" />
                  </pattern>
                </defs>
                <rect width="1000" height="440" fill="url(#dotGrid)" />

                {CONTINENT_PATHS.map((d, i) => (
                  <path
                    key={i}
                    d={d}
                    fill="rgba(239, 125, 168, 0.06)"
                    stroke="rgba(239, 125, 168, 0.22)"
                    strokeWidth="1.2"
                  />
                ))}

                {/* Subtle flight arc connecting active city to Tokyo/Zürich flagship */}
                {active && (
                  <path
                    d={`M ${active.x} ${active.y} Q ${(active.x + 504) / 2} ${Math.min(active.y, 152) - 55} 504 152`}
                    fill="none"
                    stroke="rgba(239, 125, 168, 0.35)"
                    strokeWidth="1.2"
                    strokeDasharray="5 5"
                  />
                )}

                {visible.map((hub) => {
                  const isActive = hub.id === active.id;
                  const pinColor =
                    hub.status === 'Available'
                      ? '#ef7da8'
                      : hub.status === 'In Transit'
                        ? '#f6c88e'
                        : '#8a8286';
                  return (
                    <g
                      key={hub.id}
                      className="map-pin"
                      onClick={() => setActiveId(hub.id)}
                      style={{ cursor: 'pointer' }}
                    >
                      {isActive && (
                        <circle
                          cx={hub.x}
                          cy={hub.y}
                          r="18"
                          fill="none"
                          stroke={pinColor}
                          strokeWidth="1.5"
                          opacity="0.6"
                          className="pin-pulse"
                        />
                      )}
                      <circle cx={hub.x} cy={hub.y} r={isActive ? 7 : 5} fill={pinColor} />
                      <text
                        x={hub.x}
                        y={hub.y - 12}
                        textAnchor="middle"
                        fill={isActive ? '#fff' : 'rgba(243,238,240,0.68)'}
                        fontSize="11"
                        fontFamily="Inter, sans-serif"
                        letterSpacing="0.06em"
                      >
                        {hub.city}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Active Showroom Allocation Detail */}
            {active && (
              <aside className="map-detail-card">
                <div className="lineup-img-box">
                  <img src={active.image} alt={active.modelName} className="lineup-img" />
                  <span className={`stock-badge ${active.status === 'Reserved' ? 'is-reserved' : ''}`}>
                    {active.status}
                  </span>
                </div>
                <div className="map-detail-body">
                  <span className="bento-kicker">
                    <MapPin size={12} style={{ marginRight: 5, verticalAlign: '-2px' }} />
                    {active.city}, {active.country}
                  </span>
                  <h2 className="lineup-title">{active.modelName}</h2>
                  <div className="map-detail-rows">
                    <div><span>Finish</span><strong><i className="stock-dot" style={{ background: active.colorHex }} /> {active.color}</strong></div>
                    <div><span>Price</span><strong>{active.price}</strong></div>
                    <div><span>VIN</span><strong className="mono">{active.vin}</strong></div>
                    <div><span>Status</span><strong>{active.eta}</strong></div>
                  </div>
                  <div className="map-detail-actions">
                    <Link
                      to={`/contact?showroom=${encodeURIComponent(active.city)}`}
                      className="pill-btn pill-btn-accent"
                    >
                      <span>Reserve Viewing</span>
                      <ArrowUpRight size={14} />
                    </Link>
                    <Link to={`/configurator?model=${active.modelId}`} className="pill-btn">
                      <span>Configure</span>
                    </Link>
                  </div>
                </div>
              </aside>
            )}
          </div>

          {/* Showroom Cards Grid */}
          <div className="showroom-grid">
            {visible.map((hub) => (
              <button
                key={hub.id}
                className={`showroom-tile ${hub.id === active.id ? 'is-active' : ''}`}
                onClick={() => setActiveId(hub.id)}
              >
                <div className="showroom-tile-top">
                  <strong>{hub.city}</strong>
                  <span className={`status-pill is-${hub.status.toLowerCase().replace(' ', '-')}`}>
                    {hub.status}
                  </span>
                </div>
                <span className="showroom-tile-model">{hub.modelName}</span>
                <span className="showroom-tile-price">{hub.price} · {hub.eta}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
