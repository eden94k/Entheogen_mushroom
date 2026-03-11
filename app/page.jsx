'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const [portalOpen, setPortalOpen] = useState(false);

  return (
    <>
      <section className="hero">
        <div className="hero-bg" style={{ backgroundImage: 'url(/frstbck.jpg)' }} />
        <div className="hero-content">
          <h1>Entheogenic Mushrooms</h1>
          <p>Ancient wisdom meets modern science. Explore the world of psilocybin
          with intention, respect, and knowledge.</p>

          {!portalOpen && (
            <div className="portal-section">
              <p style={{ color: 'rgba(255,255,255,0.5)', marginTop: 24, fontStyle: 'italic' }}>
                Enter the portal to learn more...
              </p>
              <button
                onClick={() => setPortalOpen(true)}
                className="portal-btn"
                aria-label="Open portal"
              >
                <img
                  src="https://media3.giphy.com/media/xT9Igxd55wWItqwcbC/giphy.gif?cid=790b761192362cf7798f9e149705a1daebf124e4c7c1321b&rid=giphy.gif&ct=g"
                  alt="Portal"
                  width={96}
                  height={96}
                />
              </button>
            </div>
          )}

          {portalOpen && (
            <div style={{ marginTop: 32, display: 'flex', flexDirection: 'column', gap: 24 }}>
              <Link href="/dose-generator" className="btn btn-solid" style={{ fontSize: '1.1em' }}>
                Find Your Dose
              </Link>
              <Link href="/dosage-guide" className="btn">
                Dosage Guide
              </Link>
            </div>
          )}
        </div>
      </section>

      {portalOpen && (
        <section className="container" style={{ paddingTop: 60, paddingBottom: 60 }}>
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div>
              <h2 style={{ fontSize: '2em', color: '#fff', marginBottom: 16 }}>
                What Are Entheogenic Mushrooms?
              </h2>
              <p style={{ lineHeight: 1.8, color: 'var(--text-secondary)', marginBottom: 16 }}>
                Entheogenic mushrooms, commonly known as &ldquo;magic mushrooms,&rdquo; contain
                naturally occurring psychoactive compounds such as psilocybin and psilocin.
                Used for thousands of years in spiritual and healing ceremonies by indigenous
                cultures across the Americas, these fungi are experiencing a modern renaissance
                in clinical research for treating depression, PTSD, anxiety, and addiction.
              </p>
              <p style={{ lineHeight: 1.8, color: 'var(--text-secondary)' }}>
                The word <em>entheogen</em> comes from the Greek <em>entheos</em> (full of god)
                and <em>genesthai</em> (to come into being) &mdash; meaning
                &ldquo;generating the divine within.&rdquo;
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <Image
                src="/Mushie.jpg"
                alt="Entheogenic mushroom specimens and botanicals"
                width={500}
                height={585}
                style={{ borderRadius: 12, maxWidth: '100%', height: 'auto' }}
              />
            </div>
          </div>
        </section>
      )}

      <style jsx>{`
        .portal-section {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .portal-btn {
          background: none;
          border: none;
          cursor: pointer;
          opacity: 0.6;
          transition: opacity 0.3s, transform 0.3s;
          border-radius: 50%;
          overflow: hidden;
          margin-top: 12px;
        }
        .portal-btn:hover {
          opacity: 1;
          transform: scale(1.1);
        }
      `}</style>
    </>
  );
}
