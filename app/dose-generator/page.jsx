'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const questions = {
  q1: {
    step: '1 of 4',
    text: 'Have you ever taken psilocybin mushrooms before?',
    yes: 'q2-exp',
    no: 'q2-new',
  },
  'q2-new': {
    step: '2 of 4',
    text: 'Are you currently taking any SSRIs or psychiatric medications?',
    yes: 'q3-med-warning',
    no: 'q3-setting',
  },
  'q2-exp': {
    step: '2 of 4',
    text: 'Was your last experience positive and comfortable?',
    yes: 'q3-deeper',
    no: 'q3-difficult',
  },
  'q3-med-warning': {
    step: 'Important',
    text: 'SSRIs and other psychiatric medications can interact with psilocybin. Please consult with a healthcare professional before proceeding.',
    yes: 'q3-setting',
    yesLabel: 'I understand, continue',
  },
  'q3-setting': {
    step: '3 of 4',
    text: 'Are you in a calm, safe, and comfortable environment with a trusted sitter?',
    yes: 'result-low',
    no: 'result-wait',
  },
  'q3-deeper': {
    step: '3 of 4',
    text: 'Are you looking for a deeper, more intense experience this time?',
    yes: 'q4-time',
    no: 'result-moderate',
  },
  'q3-difficult': {
    step: '3 of 4',
    text: 'Do you feel mentally and emotionally ready to try again at a lower dose?',
    yes: 'result-micro',
    no: 'result-not-ready',
  },
  'q4-time': {
    step: '4 of 4',
    text: 'Do you have 6+ hours free with no responsibilities?',
    yes: 'result-heroic',
    no: 'result-moderate',
  },
};

const results = {
  'result-micro': {
    title: 'Microdose',
    amount: '0.1g \u2013 0.3g dried',
    desc: 'A sub-perceptual dose. You won\'t feel "high" but may notice improved mood, creativity, and focus. Perfect for beginners or those wanting subtle benefits. Can be taken every 3 days.',
  },
  'result-low': {
    title: 'Low Dose',
    amount: '0.5g \u2013 1.0g dried',
    desc: 'A gentle introduction. Expect mild visual enhancement, heightened emotions, and a sense of wonder. Good for first-timers in a comfortable setting. Effects last 3\u20134 hours.',
  },
  'result-moderate': {
    title: 'Moderate Dose',
    amount: '1.5g \u2013 2.5g dried',
    desc: 'The classic "museum dose." Clear visual distortions, deep introspection, emotional waves, and a strong connection to nature and music. Set aside 4\u20136 hours. Have a sitter present.',
  },
  'result-heroic': {
    title: 'Heroic Dose',
    amount: '3.5g \u2013 5.0g dried',
    desc: 'A profound, ego-dissolving experience. Intense visuals, deep spiritual insights, and potential for life-changing perspective shifts. Only for experienced users with a trusted sitter. Allow 6\u20138 hours.',
  },
  'result-wait': {
    title: 'Wait',
    amount: 'Not right now',
    desc: 'Set and setting are everything. Find a safe, comfortable environment with a trusted sitter and no pressing obligations. There\u2019s no rush.',
  },
  'result-not-ready': {
    title: 'Take More Time',
    amount: 'Integration first',
    desc: 'If your last experience was difficult, take time to integrate and process. Consider journaling, meditation, or speaking with an integration therapist. When ready, start with a microdose.',
  },
};

export default function DoseGenerator() {
  const [current, setCurrent] = useState('q1');

  const q = questions[current];
  const r = results[current];

  return (
    <div className="container" style={{ paddingTop: 40, paddingBottom: 60 }}>
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <Image
          src="/Mushie.jpg"
          alt="Entheogenic mushroom specimens"
          width={160}
          height={187}
          style={{ borderRadius: '50%', objectFit: 'cover', width: 160, height: 160 }}
        />
      </div>

      <h1 className="section-title">Dosage Decision Tree</h1>
      <p className="text-center mb-4" style={{ color: 'var(--text-secondary)' }}>
        Answer the questions below to find your recommended dose level.
      </p>

      <div style={{ maxWidth: 600, margin: '0 auto' }}>
        {q && (
          <div className="card" style={{ textAlign: 'center' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85em', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 12 }}>
              {q.step.startsWith('Important') ? 'Important Notice' : `Question ${q.step}`}
            </p>
            <h2 style={{ fontSize: '1.3em', color: '#fff', marginBottom: 24, lineHeight: 1.5 }}>
              {q.text}
            </h2>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              <button className="btn btn-solid" onClick={() => setCurrent(q.yes)}>
                {q.yesLabel || 'Yes'}
              </button>
              {q.no && (
                <button className="btn" onClick={() => setCurrent(q.no)}>
                  {q.noLabel || 'No'}
                </button>
              )}
            </div>
          </div>
        )}

        {r && (
          <div className="card" style={{ textAlign: 'center' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85em', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8 }}>
              Recommended
            </p>
            <h2 style={{ fontSize: '1.8em', color: 'var(--accent)', marginBottom: 8 }}>{r.title}</h2>
            <p style={{ fontSize: '1.4em', color: '#fff', fontWeight: 'bold', marginBottom: 20 }}>{r.amount}</p>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 24 }}>{r.desc}</p>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/dosage-guide" className="btn btn-solid">Full Dosage Guide</Link>
              <button className="btn" onClick={() => setCurrent('q1')}>Start Over</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
