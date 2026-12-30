import React from 'react';

interface Milestone {
  year: string;
  era: string;
  title: string;
  summary: string;
  spec: string;
}

const MILESTONES: Milestone[] = [
  {
    year: '1973',
    era: 'ORIGIN',
    title: '911 Carrera RS 2.7',
    summary:
      'The iconic ducktail lightweight homologation special that defined the RS bloodline — pure analog feedback, stripped cabin, and unmistakable stance.',
    spec: '210 PS · 975 kg',
  },
  {
    year: '2003',
    era: 'MODERN RS',
    title: '996 GT3 RS',
    summary:
      'Reviving the Rennsport badge with a Mezger flat-six, polycarbonate rear window, and track-focused carbon aerodynamics built directly for motorsport.',
    spec: '381 PS · 8,200 rpm',
  },
  {
    year: '2016',
    era: 'AERO ERA',
    title: '991 GT3 RS',
    summary:
      'Magnesium roof, vented front fenders, and wide Turbo-body haunches unlocked a generational leap in cornering speed and Nürburgring lap times.',
    spec: '500 PS · 4.0L Flat-6',
  },
  {
    year: '2026',
    era: 'PINNACLE',
    title: '992 Sakura Edition',
    summary:
      'Hydraulic DRS swan-neck wing, 860 kg of peak downforce, and a bespoke TorqueAutos Sakura Blush Metallic finish fusing raw track violence with gallery art.',
    spec: '650 PS · 860 kg DF',
  },
];

export const HeritageSection: React.FC = () => {
  return (
    <section id="heritage" className="heritage-section" aria-label="About Company and Heritage">
      <div className="section-container">
        <div className="section-header-center">
          <span className="section-eyebrow">ABOUT COMPANY · RS BLOODLINE</span>
          <h2 className="section-title">
            Legacy of <span>911</span>
          </h2>
          <p className="section-desc">
            For over five decades, every Rennsport evolution has pursued one obsession:
            removing everything unnecessary until only precision, emotion, and silhouette remain.
          </p>
        </div>

        <div className="timeline-wrap">
          <div className="timeline-track" aria-hidden="true">
            <div className="timeline-progress" />
          </div>

          <div className="timeline-grid">
            {MILESTONES.map((m, idx) => (
              <article className={`timeline-item ${idx % 2 === 1 ? 'is-offset' : ''}`} key={m.year}>
                <div className="timeline-node" aria-hidden="true" />
                <div className="timeline-year-bg" aria-hidden="true">{m.year}</div>
                <span className="bento-kicker">{m.year} · {m.era}</span>
                <h3 className="timeline-title">{m.title}</h3>
                <p className="timeline-text">{m.summary}</p>
                <span className="timeline-spec">{m.spec}</span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
