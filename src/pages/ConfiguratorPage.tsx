import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import gsap from 'gsap';
import {
  ChevronDown,
  Plus,
  Share2,
  Printer,
  Check,
  Orbit,
  Sparkles,
} from 'lucide-react';
import {
  PORSCHE_MODELS,
  PAINT_SWATCHES,
  WHEEL_OPTIONS,
  WHEEL_COLORS,
  INTERIOR_COLORS,
  type PorscheModel,
} from '../data/porscheData';
import { WheelIcon } from '../components/WheelIcon';
import { ReserveModal } from '../components/Modals';
import { StudioOrbitViewer } from '../components/StudioOrbitViewer';
import { SpecWizard, type WizardRecommendation } from '../components/SpecWizard';
import { FinanceCalculator } from '../components/FinanceCalculator';

export const ConfiguratorPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialModel =
    PORSCHE_MODELS.find((m) => m.id === searchParams.get('model')) || PORSCHE_MODELS[0];
  const initialPaintParam = searchParams.get('paint');
  const isCustomInit = initialPaintParam?.startsWith('#') || (initialPaintParam && /^[0-9a-fA-F]{6}$/.test(initialPaintParam));

  const [selectedModel, setSelectedModel] = useState<PorscheModel>(initialModel);
  const [selectedPaintId, setSelectedPaintId] = useState<string>(
    !isCustomInit && initialPaintParam && PAINT_SWATCHES.some((s) => s.id === initialPaintParam)
      ? initialPaintParam
      : initialModel.defaultColorId
  );
  const [customHex, setCustomHex] = useState<string | null>(
    isCustomInit
      ? initialPaintParam!.startsWith('#')
        ? initialPaintParam!
        : `#${initialPaintParam}`
      : null
  );
  const [selectedWheelId, setSelectedWheelId] = useState<string>(
    WHEEL_OPTIONS.some((w) => w.id === searchParams.get('wheel'))
      ? searchParams.get('wheel')!
      : 'rs-mesh'
  );
  const [selectedWheelColorId, setSelectedWheelColorId] = useState<string>(
    WHEEL_COLORS.some((c) => c.id === searchParams.get('wc'))
      ? searchParams.get('wc')!
      : 'satin-black'
  );
  const [selectedInteriorId, setSelectedInteriorId] = useState<string>(
    INTERIOR_COLORS.some((c) => c.id === searchParams.get('ic'))
      ? searchParams.get('ic')!
      : 'race-tex-black'
  );

  const [viewMode, setViewMode] = useState<'studio' | 'orbit'>('studio');
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({
    bodyColor: true,
    wheels: true,
    wheelColor: false,
    interior: false,
  });

  const [displayPower, setDisplayPower] = useState(selectedModel.powerKw);
  const [displayAccel, setDisplayAccel] = useState(selectedModel.zeroToHundred);
  const [displaySpeed, setDisplaySpeed] = useState(selectedModel.topSpeed);

  const [reserveOpen, setReserveOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const activePaint = PAINT_SWATCHES.find((s) => s.id === selectedPaintId) || PAINT_SWATCHES[0];
  const activeWheel = WHEEL_OPTIONS.find((w) => w.id === selectedWheelId) || WHEEL_OPTIONS[0];
  const activeWheelColor = WHEEL_COLORS.find((c) => c.id === selectedWheelColorId) || WHEEL_COLORS[0];
  const activeInterior = INTERIOR_COLORS.find((c) => c.id === selectedInteriorId) || INTERIOR_COLORS[0];

  // Keep shareable URL query params synced with the user's live configuration
  useEffect(() => {
    const next = new URLSearchParams();
    next.set('model', selectedModel.id);
    next.set('paint', customHex ? customHex.replace('#', '') : selectedPaintId);
    next.set('wheel', selectedWheelId);
    next.set('wc', selectedWheelColorId);
    next.set('ic', selectedInteriorId);
    setSearchParams(next, { replace: true });
  }, [selectedModel.id, selectedPaintId, customHex, selectedWheelId, selectedWheelColorId, selectedInteriorId, setSearchParams]);

  // Smooth odometer animation when switching models
  useEffect(() => {
    const obj = { p: displayPower, a: displayAccel, s: displaySpeed };
    const tween = gsap.to(obj, {
      p: selectedModel.powerKw,
      a: selectedModel.zeroToHundred,
      s: selectedModel.topSpeed,
      duration: 0.7,
      ease: 'power3.out',
      onUpdate: () => {
        setDisplayPower(Math.round(obj.p));
        setDisplayAccel(Number(obj.a.toFixed(1)));
        setDisplaySpeed(Math.round(obj.s));
      },
    });
    return () => {
      tween.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedModel]);

  const computePaintFilter = (): string => {
    if (customHex) {
      const hex = customHex.replace('#', '');
      const r = parseInt(hex.substring(0, 2), 16) / 255;
      const g = parseInt(hex.substring(2, 4), 16) / 255;
      const b = parseInt(hex.substring(4, 6), 16) / 255;
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      const d = max - min;
      let h = 0;
      if (d > 0) {
        if (max === r) h = ((g - b) / d) % 6;
        else if (max === g) h = (b - r) / d + 2;
        else h = (r - g) / d + 4;
        h *= 60;
        if (h < 0) h += 360;
      }
      const rot = Math.round(h - 335);
      const sat = d < 0.08 ? 0.12 : 1.15;
      const bright = max < 0.28 ? 0.6 : max > 0.9 ? 1.1 : 0.96;
      return `hue-rotate(${rot}deg) saturate(${sat}) brightness(${bright}) contrast(1.05)`;
    }
    return activePaint.filter;
  };

  const paintFilter = computePaintFilter();
  const activeGlowColor = customHex ? `${customHex}52` : activePaint.glow;
  const activePaintName = customHex ? `Custom (${customHex.toUpperCase()})` : activePaint.name;

  const handleCopyShareLink = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Fallback silent copy
      const inp = document.createElement('input');
      inp.value = url;
      document.body.appendChild(inp);
      inp.select();
      document.execCommand('copy');
      document.body.removeChild(inp);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  const handleApplyWizard = (rec: WizardRecommendation) => {
    const m = PORSCHE_MODELS.find((x) => x.id === rec.modelId) || PORSCHE_MODELS[0];
    setSelectedModel(m);
    setCustomHex(null);
    setSelectedPaintId(rec.paintId);
    setSelectedWheelId(rec.wheelId);
    setSelectedWheelColorId(rec.wheelColorId);
    setSelectedInteriorId(rec.interiorId);
    setOpenAccordions({ bodyColor: true, wheels: true, wheelColor: true, interior: true });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleAccordion = (key: string) =>
    setOpenAccordions((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="subpage-shell config-page-shell">
      {/* Main Interactive Configurator */}
      <section className="config-section config-page-top">
        <div
          className="config-glow-left"
          aria-hidden="true"
          style={{
            background: `radial-gradient(circle, ${activeGlowColor} 0%, rgba(92, 18, 48, 0.14) 46%, transparent 72%)`,
          }}
        />
        <div className="config-glow-right" aria-hidden="true" />

        {/* View Toggle & Share / Print Toolbar */}
        <div className="config-toolbar">
          <div className="mode-switcher" role="tablist" aria-label="Preview mode">
            <button
              role="tab"
              aria-selected={viewMode === 'studio'}
              className={`mode-btn ${viewMode === 'studio' ? 'is-active' : ''}`}
              onClick={() => setViewMode('studio')}
            >
              <Sparkles size={12} style={{ marginRight: 6, verticalAlign: '-1px' }} />
              STUDIO STAGE
            </button>
            <button
              role="tab"
              aria-selected={viewMode === 'orbit'}
              className={`mode-btn ${viewMode === 'orbit' ? 'is-active' : ''}`}
              onClick={() => setViewMode('orbit')}
            >
              <Orbit size={12} style={{ marginRight: 6, verticalAlign: '-1px' }} />
              360° ORBIT
            </button>
          </div>

          <div className="toolbar-actions">
            <button className="pill-btn" onClick={handleCopyShareLink}>
              {copied ? <Check size={14} style={{ color: '#ef7da8' }} /> : <Share2 size={14} />}
              <span>{copied ? 'Link Copied!' : 'Share Build'}</span>
            </button>
            <button className="pill-btn" onClick={() => window.print()}>
              <Printer size={14} />
              <span>PDF Build Sheet</span>
            </button>
          </div>
        </div>

        <div className="config-grid">
          {/* Left Preview Stage */}
          <div className="config-stage">
            {viewMode === 'studio' ? (
              <div className="config-word-wrap">
                <h1 className="config-giant-word" key={selectedModel.displayWord}>
                  {selectedModel.displayWord}
                </h1>
                <div className="config-car-frame">
                  <div className="config-car-shadow" aria-hidden="true" />
                  <img
                    src="/assets/config-studio.png"
                    alt={`${selectedModel.name} ${selectedModel.shortName} preview`}
                    className="config-car-img"
                    style={{
                      filter: `${paintFilter === 'none' ? '' : paintFilter + ' '}drop-shadow(0 28px 40px rgba(0,0,0,0.82))`,
                    }}
                    draggable={false}
                  />
                </div>
              </div>
            ) : (
              <StudioOrbitViewer
                paintFilter={paintFilter}
                paintName={activePaintName}
                glowColor={activeGlowColor}
              />
            )}

            <div className="config-specs">
              <div className="config-spec-item">
                <span className="config-spec-label">Power</span>
                <span className="config-spec-val">{displayPower} kW</span>
              </div>
              <div className="config-spec-item">
                <span className="config-spec-label">0–100 km/h</span>
                <span className="config-spec-val">{displayAccel.toFixed(1)} sec</span>
              </div>
              <div className="config-spec-item">
                <span className="config-spec-label">Top speed</span>
                <span className="config-spec-val">{displaySpeed} km/h</span>
              </div>
            </div>

            <div className="config-active-meta">
              <span className="config-meta-chip">
                <i className="config-meta-dot" style={{ background: customHex || activePaint.hex }} />
                {activePaintName}
              </span>
              <span className="config-meta-chip">
                {activeWheel.size} · {activeWheelColor.name}
              </span>
              <button
                className="pill-btn pill-btn-accent"
                onClick={() => setReserveOpen(true)}
                style={{ padding: '7px 16px', fontSize: '0.72rem' }}
              >
                <span className="pill-chevron">›</span>
                <span>Save Build</span>
              </button>
            </div>
          </div>

          {/* Right Controls */}
          <aside className="config-panel" aria-label="Vehicle Configurator">
            <div className="config-heading-wrap">
              <h2 className="config-heading">CONFIGURATOR</h2>
              <span className="config-price-tag">
                ${(selectedModel.priceNumeric + activeWheel.priceNumeric).toLocaleString()}
              </span>
            </div>

            <div className="config-columns">
              <div className="model-stack" role="radiogroup" aria-label="Select Model">
                {PORSCHE_MODELS.map((model) => {
                  const isActive = model.id === selectedModel.id;
                  return (
                    <button
                      key={model.id}
                      role="radio"
                      aria-checked={isActive}
                      className={`model-card ${isActive ? 'is-active' : ''}`}
                      onClick={() => {
                        setSelectedModel(model);
                        setCustomHex(null);
                        setSelectedPaintId(model.defaultColorId);
                      }}
                    >
                      <div className="model-thumb-box">
                        <img src={model.thumb} alt={model.shortName} className="model-thumb is-flipped" draggable={false} />
                      </div>
                      <span className="model-name"><span>{model.name}</span></span>
                      <span className="model-sub">{model.shortName}</span>
                    </button>
                  );
                })}
              </div>

              <div className="options-stack">
                <div className="accordion-group">
                  <button className="accordion-trigger" aria-expanded={openAccordions.bodyColor} onClick={() => toggleAccordion('bodyColor')}>
                    <span>BODY COLOR</span>
                    <ChevronDown size={14} className="accordion-chevron" />
                  </button>
                  <div className={`accordion-body ${openAccordions.bodyColor ? 'is-open' : ''}`}>
                    <div className="accordion-inner">
                      <div className="swatch-grid">
                        {PAINT_SWATCHES.map((swatch) => {
                          const active = !customHex && selectedPaintId === swatch.id;
                          return (
                            <button
                              key={swatch.id}
                              className={`swatch-btn ${active ? 'is-active' : ''}`}
                              style={{ backgroundColor: swatch.hex }}
                              title={swatch.name}
                              aria-label={swatch.name}
                              onClick={() => {
                                setCustomHex(null);
                                setSelectedPaintId(swatch.id);
                              }}
                            />
                          );
                        })}
                        <label
                          className={`swatch-custom ${customHex ? 'is-active' : ''}`}
                          title="Custom Paint-to-Sample"
                          style={customHex ? { backgroundColor: customHex, borderStyle: 'solid', borderColor: '#fff' } : undefined}
                        >
                          {!customHex && <Plus size={14} />}
                          <input
                            type="color"
                            value={customHex || '#EF7DA8'}
                            onChange={(e) => setCustomHex(e.target.value)}
                          />
                        </label>
                      </div>
                      <p className="swatch-caption">{activePaintName}</p>
                    </div>
                  </div>
                </div>

                <div className="accordion-group">
                  <button className="accordion-trigger" aria-expanded={openAccordions.wheels} onClick={() => toggleAccordion('wheels')}>
                    <span>WHEELS</span>
                    <ChevronDown size={14} className="accordion-chevron" />
                  </button>
                  <div className={`accordion-body ${openAccordions.wheels ? 'is-open' : ''}`}>
                    <div className="accordion-inner">
                      <div className="wheel-grid">
                        {WHEEL_OPTIONS.map((wheel) => {
                          const active = wheel.id === selectedWheelId;
                          return (
                            <button
                              key={wheel.id}
                              className={`wheel-btn ${active ? 'is-active' : ''}`}
                              title={`${wheel.name} (${wheel.priceDelta})`}
                              onClick={() => setSelectedWheelId(wheel.id)}
                            >
                              <WheelIcon
                                variant={wheel.variant}
                                active={active}
                                tintHex={activeWheelColor.hex === '#201F22' ? undefined : activeWheelColor.hex}
                              />
                            </button>
                          );
                        })}
                      </div>
                      <p className="swatch-caption">{activeWheel.name} · {activeWheel.priceDelta}</p>
                    </div>
                  </div>
                </div>

                <div className="accordion-group">
                  <button className="accordion-trigger" aria-expanded={openAccordions.wheelColor} onClick={() => toggleAccordion('wheelColor')}>
                    <span>WHEEL COLOR</span>
                    <ChevronDown size={14} className="accordion-chevron" />
                  </button>
                  <div className={`accordion-body ${openAccordions.wheelColor ? 'is-open' : ''}`}>
                    <div className="accordion-inner">
                      <div className="swatch-grid">
                        {WHEEL_COLORS.map((wc) => (
                          <button
                            key={wc.id}
                            className={`swatch-btn ${selectedWheelColorId === wc.id ? 'is-active' : ''}`}
                            style={{ backgroundColor: wc.hex }}
                            title={wc.name}
                            onClick={() => setSelectedWheelColorId(wc.id)}
                          />
                        ))}
                      </div>
                      <p className="swatch-caption">{activeWheelColor.name}</p>
                    </div>
                  </div>
                </div>

                <div className="accordion-group">
                  <button className="accordion-trigger" aria-expanded={openAccordions.interior} onClick={() => toggleAccordion('interior')}>
                    <span>INTERIOR COLOR</span>
                    <ChevronDown size={14} className="accordion-chevron" />
                  </button>
                  <div className={`accordion-body ${openAccordions.interior ? 'is-open' : ''}`}>
                    <div className="accordion-inner">
                      <div className="interior-row">
                        {INTERIOR_COLORS.map((ic) => (
                          <button
                            key={ic.id}
                            className={`interior-swatch ${selectedInteriorId === ic.id ? 'is-active' : ''}`}
                            style={{ backgroundColor: ic.hex }}
                            title={ic.name}
                            onClick={() => setSelectedInteriorId(ic.id)}
                          >
                            {ic.accentHex && (
                              <span className="interior-split" style={{ backgroundColor: ic.accentHex }} />
                            )}
                          </button>
                        ))}
                      </div>
                      <p className="swatch-caption">{activeInterior.name}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* AI Concierge Spec Wizard + Live Finance / Lease Calculator */}
      <section className="config-extras-section">
        <div className="section-container">
          <div className="config-extras-grid">
            <SpecWizard onApply={handleApplyWizard} />
            <FinanceCalculator
              basePrice={selectedModel.priceNumeric}
              wheelDelta={activeWheel.priceNumeric}
              modelName={selectedModel.shortName}
            />
          </div>
        </div>
      </section>

      {/* Hidden Printable PDF Build Sheet (only shown during print / Save as PDF) */}
      <section className="print-sheet" aria-hidden="true">
        <div className="print-header">
          <div>
            <h2>PORSCHE · TORQUEAUTOS</h2>
            <p>Bespoke Build Sheet — {selectedModel.shortName}</p>
          </div>
          <strong>${(selectedModel.priceNumeric + activeWheel.priceNumeric).toLocaleString()}</strong>
        </div>
        <img src="/assets/config-studio.png" alt="" className="print-img" />
        <table className="print-table">
          <tbody>
            <tr><th>Model</th><td>{selectedModel.name} {selectedModel.shortName}</td></tr>
            <tr><th>Power / 0–100 / Top Speed</th><td>{selectedModel.powerLabel} · {selectedModel.zeroToHundredLabel} · {selectedModel.topSpeedLabel}</td></tr>
            <tr><th>Exterior Paint</th><td>{activePaintName}</td></tr>
            <tr><th>Wheels</th><td>{activeWheel.name} ({activeWheel.priceDelta})</td></tr>
            <tr><th>Wheel Finish</th><td>{activeWheelColor.name}</td></tr>
            <tr><th>Interior Trim</th><td>{activeInterior.name}</td></tr>
            <tr><th>Shareable URL</th><td>{window.location.href}</td></tr>
          </tbody>
        </table>
      </section>

      <ReserveModal
        open={reserveOpen}
        onClose={() => setReserveOpen(false)}
        model={selectedModel}
        paint={activePaint}
        customHex={customHex}
        wheel={activeWheel}
        wheelColor={activeWheelColor}
        interior={activeInterior}
      />
    </div>
  );
};
