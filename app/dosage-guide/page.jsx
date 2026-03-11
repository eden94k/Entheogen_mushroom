import Link from 'next/link';

const doses = [
  {
    id: 'micro',
    level: 'Level 1',
    name: 'Microdose',
    range: '0.1g \u2013 0.3g',
    color: '#81c784',
    duration: '4\u20136 hours (subtle)',
    effects: [
      'Sub-perceptual effects',
      'Enhanced mood and focus',
      'Increased creativity',
      'Subtle energy boost',
      'No visual changes',
    ],
  },
  {
    id: 'low',
    level: 'Level 2',
    name: 'Low Dose',
    range: '0.5g \u2013 1.0g',
    color: '#66bb6a',
    duration: '3\u20134 hours',
    effects: [
      'Mild mood elevation',
      'Slight visual enhancement',
      'Colors appear brighter',
      'Gentle body sensations',
      'Increased music appreciation',
    ],
  },
  {
    id: 'moderate',
    level: 'Level 3',
    name: 'Moderate Dose',
    range: '1.5g \u2013 2.5g',
    color: '#ffa726',
    duration: '4\u20136 hours',
    effects: [
      'Clear visual distortions',
      'Deep introspection',
      'Emotional waves',
      'Enhanced pattern recognition',
      'Strong nature connection',
    ],
  },
  {
    id: 'heroic',
    level: 'Level 4',
    name: 'Heroic Dose',
    range: '3.5g \u2013 5.0g',
    color: '#ef5350',
    duration: '6\u20138 hours',
    effects: [
      'Ego dissolution',
      'Intense visual phenomena',
      'Profound spiritual insights',
      'Time distortion',
      'Life-changing perspective shifts',
    ],
  },
];

const safety = [
  {
    title: 'Set',
    desc: 'Your mindset going in. Be in a positive, open mental state. Avoid tripping when anxious, depressed, or during emotional turmoil. Intention matters.',
  },
  {
    title: 'Setting',
    desc: 'Your physical environment. Choose a safe, comfortable, familiar space. Nature or a cozy room with good music. Avoid crowds and unfamiliar places.',
  },
  {
    title: 'Sitter',
    desc: 'A trusted, sober companion. Especially important for doses above 2g. They provide grounding, reassurance, and practical help if needed.',
  },
];

export default function DosageGuide() {
  return (
    <div className="container" style={{ paddingTop: 40, paddingBottom: 60 }}>
      <h1 className="section-title">
        Dosage <span style={{ color: 'var(--text-secondary)', fontWeight: 'normal' }}>Guide</span>
      </h1>
      <p className="text-center mb-4" style={{ color: 'var(--text-secondary)' }}>
        Understanding psilocybin mushroom dose levels (dried <em>Psilocybe cubensis</em>)
      </p>

      <div className="grid-4 mb-4">
        {doses.map(d => (
          <div key={d.id} className="card" style={{ borderTop: `3px solid ${d.color}`, textAlign: 'center' }}>
            <p style={{ fontSize: '0.75em', textTransform: 'uppercase', letterSpacing: 2, color: 'var(--text-secondary)', marginBottom: 6 }}>
              {d.level}
            </p>
            <h3 style={{ color: 'var(--accent)', fontSize: '1.3em', marginBottom: 6 }}>{d.name}</h3>
            <p style={{ fontSize: '1.5em', fontWeight: 'bold', color: '#fff', marginBottom: 16 }}>{d.range}</p>
            <hr style={{ borderColor: 'var(--border-subtle)', marginBottom: 16 }} />
            <ul style={{ listStyle: 'none', textAlign: 'left', padding: 0, fontSize: '0.9em' }}>
              {d.effects.map((e, i) => (
                <li key={i} style={{ padding: '4px 0', color: 'var(--text-secondary)' }}>
                  <span style={{ color: 'var(--accent)', marginRight: 8 }}>&bull;</span>{e}
                </li>
              ))}
            </ul>
            <p style={{ marginTop: 16, fontSize: '0.8em', fontStyle: 'italic', color: 'var(--text-secondary)' }}>
              Duration: {d.duration}
            </p>
          </div>
        ))}
      </div>

      <h2 className="section-title" style={{ marginTop: 48 }}>Safety Guidelines</h2>
      <div className="grid-3 mb-4">
        {safety.map(s => (
          <div key={s.title} className="card">
            <h4 style={{ color: 'var(--accent)', fontSize: '1.3em', marginBottom: 12 }}>{s.title}</h4>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{s.desc}</p>
          </div>
        ))}
      </div>

      <div className="text-center mt-4">
        <Link href="/dose-generator" className="btn btn-solid" style={{ fontSize: '1.1em' }}>
          Find Your Dose
        </Link>
      </div>
    </div>
  );
}
