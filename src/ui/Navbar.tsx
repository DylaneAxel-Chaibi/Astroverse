import { Link, useLocation } from 'react-router-dom';
import { MuteButton } from './MuteButton';
import { soundEngine } from '../audio/soundEngine';

export function Navbar() {
  const { pathname } = useLocation();
  const isAstroverse = pathname === '/astroverse';

  // Astroverse has its own specialized telemetry HUD bar
  if (isAstroverse) return null;

  const isRegister = pathname === '/register';

  return (
    <header
      style={{
        position: 'relative',
        zIndex: 20,
        width: '100%',
        maxWidth: '1380px',
        margin: '0 auto',
        padding: '20px clamp(20px, 4vw, 48px) 0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '12px',
        fontFamily: 'var(--mono)',
        fontSize: '10px',
        letterSpacing: '0.24em',
        color: '#cbd5e1',
        textTransform: 'uppercase',
      }}
    >
      {isRegister ? (
        <Link
          to="/"
          onClick={() => soundEngine.playClick(620)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            color: '#e2e8f0',
            textDecoration: 'none',
            padding: '6px 0',
          }}
        >
          <span style={{ color: '#fbbf24' }}>←</span>
          <span>RETURN // MISSION PORTAL</span>
        </Link>
      ) : (
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span
            style={{
              display: 'inline-block',
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: '#fbbf24',
              animation: 'pulseDot 1.6s ease-in-out infinite',
            }}
          />
          <span>ENDURANCE // ORBITAL TELEMETRY</span>
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
        <span
          style={{
            color: '#94a3b8',
            display: window.innerWidth < 860 ? 'none' : 'inline',
          }}
        >
          {isRegister
            ? 'LAZARUS PROTOCOL • 3-CREW MANIFEST'
            : 'GARGANTUA PROXIMITY • 1.04 AU'}
        </span>
        <MuteButton />
      </div>
    </header>
  );
}