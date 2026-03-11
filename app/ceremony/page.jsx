'use client';

import { useState } from 'react';

const previewSections = [
  {
    title: 'Intention Setting',
    preview: 'Define your purpose for the journey \u2014 healing, creativity, spiritual growth, or self-discovery.',
    icon: '\u2726',
  },
  {
    title: 'Space Preparation',
    preview: 'Step-by-step checklist to create a safe, sacred space for your ceremony.',
    icon: '\u2302',
  },
  {
    title: 'Curated Playlists',
    preview: '6\u20138 hour playlists designed for each phase: onset, peak, plateau, and return.',
    icon: '\u266B',
  },
  {
    title: 'Integration Journal',
    preview: 'Guided prompts and templates for processing your experience in the days and weeks after.',
    icon: '\u270E',
  },
];

const fullContent = {
  'Intention Setting': {
    intro: 'Your intention is your compass. Before the journey begins, take time to clarify what you\u2019re seeking.',
    checklist: [
      'Find a quiet space and sit with your thoughts for 10 minutes',
      'Write down 1\u20133 intentions (e.g., "I want to understand my anxiety")',
      'Phrase intentions as open inquiries, not demands',
      'Share your intentions with your sitter',
      'Revisit your intentions just before ingestion',
      'Release attachment to specific outcomes',
    ],
    tip: 'The mushroom doesn\u2019t always give you what you want \u2014 it gives you what you need. Hold your intention lightly.',
  },
  'Space Preparation': {
    intro: 'Your environment directly shapes the experience. Prepare your space the day before.',
    checklist: [
      'Clean and declutter your ceremony space',
      'Set comfortable temperature (slightly warm is ideal)',
      'Prepare a nest: blankets, pillows, eye mask',
      'Remove screens and digital distractions',
      'Place water and light snacks within reach',
      'Set up speakers for music (avoid headphones if with a sitter)',
      'Have a journal and pen nearby',
      'Prepare a bucket (just in case of nausea)',
      'Ensure bathroom is easily accessible',
      'Place meaningful objects nearby: crystals, photos, flowers',
      'Lock doors \u2014 no unexpected visitors',
      'Turn off phone notifications',
    ],
    tip: 'Nature is the original ceremony room. If outdoors, choose a private, familiar spot with shelter nearby.',
  },
  'Curated Playlists': {
    intro: 'Music is the rudder of a psychedelic experience. The right soundtrack can guide you through difficult moments and amplify beautiful ones.',
    checklist: [
      'Phase 1 \u2014 Onset (0\u201360 min): Ambient, gentle acoustic. No lyrics.',
      'Phase 2 \u2014 Ascent (1\u20132 hrs): Slowly building instrumental. World music, classical.',
      'Phase 3 \u2014 Peak (2\u20134 hrs): Expansive, emotional. Strings, choral, sacred music.',
      'Phase 4 \u2014 Plateau (4\u20135 hrs): Warm, grounding. Nature sounds, soft piano.',
      'Phase 5 \u2014 Return (5\u20136+ hrs): Familiar favorites. Gentle songs with meaning to you.',
      'Download playlists offline \u2014 don\'t rely on WiFi',
    ],
    tip: 'The Johns Hopkins Psilocybin Research playlist on Spotify is a well-tested starting point. Customize from there.',
  },
  'Integration Journal': {
    intro: 'The experience is just the beginning. Integration is where lasting change happens.',
    checklist: [
      'Day 1: Write down everything you remember, no filtering',
      'Day 2\u20133: What emotions are surfacing? What feels different?',
      'Week 1: What patterns or habits do you want to change?',
      'Week 2: What insights are still resonating? What has faded?',
      'Month 1: What concrete changes have you made?',
      'Ongoing: Revisit your original intentions \u2014 were they answered?',
    ],
    tip: 'Consider finding an integration circle or therapist. Speaking your experience aloud solidifies the lessons.',
  },
};

export default function CeremonyPlanner() {
  const [unlocked, setUnlocked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeSection, setActiveSection] = useState(null);

  async function handlePurchase() {
    setLoading(true);
    try {
      const res = await fetch('/api/checkout', { method: 'POST' });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert('Checkout is not configured yet. Set your Stripe keys in .env.local to enable payments.');
        setUnlocked(true);
      }
    } catch {
      alert('Checkout is not configured yet. Set your Stripe keys in .env.local to enable payments.');
      setUnlocked(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container" style={{ paddingTop: 40, paddingBottom: 60 }}>
      <h1 className="section-title">Ceremony Planner</h1>
      <p className="text-center mb-4" style={{ color: 'var(--text-secondary)', maxWidth: 600, margin: '0 auto 32px' }}>
        A complete toolkit for planning a safe, intentional, and transformative mushroom ceremony.
      </p>

      {/* Preview cards - always visible */}
      <div className="grid-2 mb-4">
        {previewSections.map(s => (
          <div
            key={s.title}
            className="card"
            style={{ cursor: unlocked ? 'pointer' : 'default', textAlign: 'center' }}
            onClick={() => unlocked && setActiveSection(activeSection === s.title ? null : s.title)}
          >
            <div style={{ fontSize: '2em', marginBottom: 12 }}>{s.icon}</div>
            <h3 style={{ color: 'var(--accent)', fontSize: '1.2em', marginBottom: 8 }}>{s.title}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9em', lineHeight: 1.6 }}>{s.preview}</p>

            {unlocked && (
              <p style={{ color: 'var(--accent)', fontSize: '0.85em', marginTop: 12 }}>
                {activeSection === s.title ? '\u25B2 Collapse' : '\u25BC Expand'}
              </p>
            )}

            {unlocked && activeSection === s.title && fullContent[s.title] && (
              <div style={{ textAlign: 'left', marginTop: 16, borderTop: '1px solid var(--border-subtle)', paddingTop: 16 }}>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 16 }}>
                  {fullContent[s.title].intro}
                </p>
                <h4 style={{ color: '#fff', fontSize: '1em', marginBottom: 12 }}>Checklist</h4>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {fullContent[s.title].checklist.map((item, i) => (
                    <ChecklistItem key={i} text={item} />
                  ))}
                </ul>
                <div style={{
                  marginTop: 16,
                  padding: '12px 16px',
                  background: 'rgba(126,200,126,0.08)',
                  borderLeft: '3px solid var(--accent)',
                  borderRadius: '0 8px 8px 0',
                }}>
                  <strong style={{ color: 'var(--accent)' }}>Tip:</strong>{' '}
                  <span style={{ color: 'var(--text-secondary)' }}>{fullContent[s.title].tip}</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Paywall or unlock */}
      {!unlocked && (
        <div className="card text-center" style={{ maxWidth: 500, margin: '0 auto' }}>
          <h3 style={{ color: '#fff', marginBottom: 8 }}>Unlock the Full Ceremony Planner</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 4, fontSize: '0.9em' }}>
            Detailed checklists, curated playlists, integration journal prompts, and more.
          </p>
          <p style={{ fontSize: '2em', color: 'var(--accent)', fontWeight: 'bold', margin: '16px 0' }}>
            $9.99
          </p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.8em', marginBottom: 20 }}>
            One-time purchase &bull; Lifetime access
          </p>
          <button className="btn btn-solid" onClick={handlePurchase} disabled={loading}>
            {loading ? 'Loading...' : 'Get Full Access'}
          </button>
        </div>
      )}

      {unlocked && (
        <p className="text-center" style={{ color: 'var(--accent)', fontStyle: 'italic' }}>
          Full access unlocked. Click any section above to expand.
        </p>
      )}
    </div>
  );
}

function ChecklistItem({ text }) {
  const [checked, setChecked] = useState(false);
  return (
    <li
      onClick={() => setChecked(!checked)}
      style={{
        padding: '8px 0',
        cursor: 'pointer',
        color: checked ? 'var(--accent)' : 'var(--text-secondary)',
        textDecoration: checked ? 'line-through' : 'none',
        display: 'flex',
        alignItems: 'flex-start',
        gap: 10,
        userSelect: 'none',
      }}
    >
      <span style={{
        width: 20,
        height: 20,
        border: '2px solid var(--accent)',
        borderRadius: 4,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        fontSize: '0.8em',
        marginTop: 2,
        background: checked ? 'var(--accent)' : 'transparent',
        color: checked ? '#0d0d1a' : 'transparent',
      }}>
        {checked ? '\u2713' : ''}
      </span>
      {text}
    </li>
  );
}
