import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LANDING_DATA } from '../data/landing';
import { SectionReveal } from '../ui/SectionReveal';
import { soundEngine } from '../audio/soundEngine';

export function LandingPage() {
  const navigate = useNavigate();
  const [warpingTo, setWarpingTo] = useState<string | null>(null);

  const handleNavigate = (to: string) => {
    if (warpingTo) return;
    setWarpingTo(to);
    soundEngine.playWarp(0.9);
    window.setTimeout(() => {
      navigate(to);
    }, 450);
  };

  return (
    <div
      style={{
        position: 'relative',
        zIndex: 10,
        minHeight: 'calc(100dvh - 68px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        fontFamily: 'var(--mono)',
      }}
    >
      {/* Subtle Gradient Readability Veil over Live 3D Gargantua Backdrop */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: -1,
          background:
            'linear-gradient(90deg, rgba(5,7,13,0.82) 0%, rgba(5,7,13,0.42) 55%, rgba(5,7,13,0.2) 100%)',
          pointerEvents: 'none',
        }}
      />

      <main
        style={{
          flex: 1,
          width: '100%',
          maxWidth: '1380px',
          margin: '0 auto',
          padding: '48px clamp(20px, 4vw, 48px)',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <SectionReveal style={{ maxWidth: '580px' }}>
          <p
            style={{
              fontSize: '11px',
              letterSpacing: '0.34em',
              color: 'rgba(251, 191, 36, 0.92)',
              textTransform: 'uppercase',
              marginBottom: '12px',
            }}
          >
            {LANDING_DATA.kicker}
          </p>

          <h1
            className="interstellar-title"
            style={{
              fontSize: 'clamp(36px, 5.4vw, 64px)',
              color: '#ffffff',
              margin: 0,
              textShadow: '0 0 30px rgba(255,255,255,0.2)',
            }}
          >
            {LANDING_DATA.title}
          </h1>

          <div
            style={{
              marginTop: '18px',
              height: '1px',
              width: '180px',
              background:
                'linear-gradient(90deg, rgba(251,191,36,0.85), rgba(148,163,184,0.35), transparent)',
            }}
          />

          <p
            style={{
              marginTop: '20px',
              fontSize: '13px',
              lineHeight: 1.65,
              letterSpacing: '0.14em',
              color: 'rgba(226, 232, 240, 0.92)',
              textTransform: 'uppercase',
              maxWidth: '460px',
              textShadow: '0 2px 10px rgba(0,0,0,0.85)',
            }}
          >
            {LANDING_DATA.subtitle}
          </p>

          <div
            style={{
              marginTop: '32px',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '16px',
            }}
          >
            <button
              type="button"
              onClick={() => handleNavigate(LANDING_DATA.ctas.explore.to)}
              className="btn-endurance btn-primary-hud"
            >
              {LANDING_DATA.ctas.explore.label}
            </button>

            <button
              type="button"
              onClick={() => handleNavigate(LANDING_DATA.ctas.register.to)}
              className="btn-endurance btn-secondary-hud"
            >
              {LANDING_DATA.ctas.register.label}
            </button>
          </div>
        </SectionReveal>
      </main>

      <footer
        style={{
          width: '100%',
          maxWidth: '1380px',
          margin: '0 auto',
          padding: '0 clamp(20px, 4vw, 48px) 24px',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: '10px',
          fontSize: '10px',
          letterSpacing: '0.24em',
          color: '#94a3b8',
          textTransform: 'uppercase',
          pointerEvents: 'none',
        }}
      >
        <span>{LANDING_DATA.footerLeft}</span>
        <span>{LANDING_DATA.footerRight}</span>
      </footer>
    </div>
  );
}