import React, { useState } from 'react';
import { Sparkles, Check, ArrowRight, RotateCcw } from 'lucide-react';

export interface WizardRecommendation {
  modelId: string;
  paintId: string;
  wheelId: string;
  wheelColorId: string;
  interiorId: string;
  title: string;
  rationale: string;
}

interface SpecWizardProps {
  onApply: (rec: WizardRecommendation) => void;
}

const QUESTIONS = [
  {
    key: 'intent',
    prompt: 'How will you primarily drive your 911 GT3 RS?',
    options: [
      { id: 'street', label: 'Grand Touring & Night Drives', sub: 'Balance presence & comfort' },
      { id: 'track', label: 'Circuit Attack & Lap Times', sub: 'Maximum downforce & response' },
      { id: 'collector', label: 'Private Vault & Collection', sub: 'Rare bespoke studio spec' },
    ],
  },
  {
    key: 'mood',
    prompt: 'Which visual character matches your garage?',
    options: [
      { id: 'signature', label: 'Signature Sakura Blush', sub: 'Iconic rose-pink metallic' },
      { id: 'subtle', label: 'Stealth Monochrome', sub: 'Obsidian black or chalk white' },
      { id: 'bold', label: 'Motorsport Contrast', sub: 'Shark blue or berry rose' },
    ],
  },
  {
    key: 'budget',
    prompt: 'Select your target investment tier',
    options: [
      { id: 'core', label: '$240k – $260k', sub: 'Pure RS essentials' },
      { id: 'bespoke', label: '$260k – $285k', sub: 'Atelier paint & forged wheels' },
      { id: 'ultimate', label: '$285k+', sub: 'Full Weissach carbon spec' },
    ],
  },
];

function computeRecommendation(answers: Record<string, string>): WizardRecommendation {
  const { intent, mood, budget } = answers;

  if (intent === 'track' || budget === 'ultimate') {
    return {
      modelId: 'weissach',
      paintId: mood === 'signature' ? 'dusty-mauve' : mood === 'bold' ? 'midnight-blue' : 'pearl-white',
      wheelId: 'ceramic-track',
      wheelColorId: mood === 'bold' ? 'pyro-red' : 'aurum-gold',
      interiorId: 'sakura-stitch',
      title: 'Weissach Circuit Edition',
      rationale:
        'Configured for maximum 910 kg downforce, 510 kW high-rev output, center-lock track wheels, and lightweight motorsport accents.',
    };
  }

  if (intent === 'collector' || mood === 'signature') {
    return {
      modelId: 'gt3-rs',
      paintId: 'blush-pink',
      wheelId: 'aero-blade',
      wheelColorId: 'aurum-gold',
      interiorId: 'sakura-stitch',
      title: 'Sakura Atelier Collector Spec',
      rationale:
        'The hero showroom silhouette: Sakura Blush Metallic paired with Aurum Gold forged accents and contrast pink Race-Tex stitching.',
    };
  }

  return {
    modelId: 'shark-blue',
    paintId: mood === 'subtle' ? 'charcoal-black' : 'midnight-blue',
    wheelId: 'split-spoke',
    wheelColorId: budget === 'core' ? 'satin-black' : 'silver-gt',
    interiorId: 'race-tex-black',
    title: 'GT3 RS Touring Spec',
    rationale:
      'Refined night-drive demeanor with crisp naturally aspirated 492 kW response, magnesium split-spoke rims, and understated cabin trim.',
  };
}

export const SpecWizard: React.FC<SpecWizardProps> = ({ onApply }) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [applied, setApplied] = useState(false);

  const isDone = step >= QUESTIONS.length;
  const recommendation = isDone ? computeRecommendation(answers) : null;
  const currentQ = QUESTIONS[Math.min(step, QUESTIONS.length - 1)];

  const choose = (optId: string) => {
    setAnswers((prev) => ({ ...prev, [currentQ.key]: optId }));
    setApplied(false);
    setStep((s) => s + 1);
  };

  const reset = () => {
    setAnswers({});
    setStep(0);
    setApplied(false);
  };

  return (
    <div className="wizard-card">
      <div className="wizard-head">
        <div>
          <span className="section-eyebrow">
            <Sparkles size={12} style={{ marginRight: 6, verticalAlign: '-2px' }} />
            AI CONCIERGE
          </span>
          <h3 className="wizard-title">Spec My <span>911</span></h3>
        </div>
        {step > 0 && (
          <button className="wizard-reset" onClick={reset}>
            <RotateCcw size={13} />
            <span>Restart</span>
          </button>
        )}
      </div>

      {!isDone ? (
        <div className="wizard-body">
          <div className="wizard-progress">
            {QUESTIONS.map((q, i) => (
              <span key={q.key} className={`wizard-dot ${i <= step ? 'is-active' : ''}`} />
            ))}
          </div>
          <p className="wizard-prompt">{currentQ.prompt}</p>
          <div className="wizard-options">
            {currentQ.options.map((opt) => (
              <button
                key={opt.id}
                className={`wizard-opt ${answers[currentQ.key] === opt.id ? 'is-active' : ''}`}
                onClick={() => choose(opt.id)}
              >
                <strong>{opt.label}</strong>
                <span>{opt.sub}</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        recommendation && (
          <div className="wizard-result">
            <span className="bento-kicker">RECOMMENDED BUILD</span>
            <h4 className="wizard-rec-title">{recommendation.title}</h4>
            <p className="wizard-rec-text">{recommendation.rationale}</p>
            <button
              className="pill-btn pill-btn-accent"
              onClick={() => {
                onApply(recommendation);
                setApplied(true);
              }}
            >
              {applied ? (
                <>
                  <Check size={14} />
                  <span>Applied to Configurator</span>
                </>
              ) : (
                <>
                  <span>Apply This Spec</span>
                  <ArrowRight size={14} />
                </>
              )}
            </button>
          </div>
        )
      )}
    </div>
  );
};
