import { useEffect, useRef, useState } from 'react';
import { CELESTIAL_BODIES } from '../data/bodies';
import { useAppStore } from '../store/useAppStore';
import { AgendaPanel } from './AgendaPanel';
import { PlanetInfoCard } from './PlanetInfoCard';
import { soundEngine } from '../audio/soundEngine';

export function HudDrawer() {
  const selectedBodyId = useAppStore((s) => s.selectedBodyId);
  const selectBody = useAppStore((s) => s.selectBody);
  const drawerSize = useAppStore((s) => s.drawerSize);
  const cycleDrawerSize = useAppStore((s) => s.cycleDrawerSize);

  const drawerRef = useRef<HTMLElement>(null);
  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 960);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 960);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (drawerRef.current) drawerRef.current.scrollTop = 0;
  }, [selectedBodyId]);

  const idx = CELESTIAL_BODIES.findIndex((b) => b.id === selectedBodyId);
  const body = idx >= 0 ? CELESTIAL_BODIES[idx] : null;
  const prevBody = idx > 0 ? CELESTIAL_BODIES[idx - 1] : null;
  const nextBody =
    idx >= 0 && idx < CELESTIAL_BODIES.length - 1
      ? CELESTIAL_BODIES[idx + 1]
      : null;

  const isOpen = Boolean(body);

  const resizeTitle =
    drawerSize === 'default'
      ? 'Expand panel'
      : drawerSize === 'expanded'
        ? 'Minimize panel'
        : 'Restore standard size';

  const desktopStyle: React.CSSProperties = {
    position: 'fixed',
    zIndex: 6,
    right: 'calc(16px + env(safe-area-inset-right, 0px))',
    top: 'calc(78px + env(safe-area-inset-top, 0px))',
    bottom: drawerSize === 'compact' ? 'auto' : 'calc(20px + env(safe-area-inset-bottom, 0px))',
    width:
      drawerSize === 'expanded'
        ? 'min(560px, 52vw)'
        : drawerSize === 'compact'
          ? 'min(320px, 28vw)'
          : 'min(390px, 36vw)',
    minWidth: drawerSize === 'compact' ? '260px' : '310px',
    maxHeight: drawerSize === 'compact' ? '220px' : undefined,
    borderRadius: '22px',
    padding: '24px 24px 18px',
    overflowY: drawerSize === 'compact' ? 'hidden' : 'auto',
    transform: isOpen ? 'none' : 'translateX(118%)',
    opacity: isOpen ? 1 : 0,
    pointerEvents: isOpen ? 'auto' : 'none',
    transition:
      'transform 0.55s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.4s, width 0.35s cubic-bezier(0.2, 0.8, 0.2, 1), max-height 0.35s cubic-bezier(0.2, 0.8, 0.2, 1)',
    scrollbarWidth: 'thin',
  };

  const mobileStyle: React.CSSProperties = {
    position: 'fixed',
    zIndex: 6,
    top: 'auto',
    bottom: 'calc(12px + env(safe-area-inset-bottom, 0px))',
    left: '12px',
    right: '12px',
    width: 'auto',
    minWidth: 0,
    maxHeight:
      drawerSize === 'compact'
        ? '155px'
        : drawerSize === 'expanded'
          ? '82dvh'
          : '48dvh',
    borderRadius: '22px',
    padding: '18px 18px 16px',
    overflowY: drawerSize === 'compact' ? 'hidden' : 'auto',
    transform: isOpen ? 'none' : 'translateY(120%)',
    opacity: isOpen ? 1 : 0,
    pointerEvents: isOpen ? 'auto' : 'none',
    transition:
      'transform 0.55s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.4s, max-height 0.35s cubic-bezier(0.2, 0.8, 0.2, 1)',
    scrollbarWidth: 'thin',
  };

  return (
    <aside
      ref={drawerRef}
      className="glass"
      aria-live="polite"
      aria-hidden={!isOpen}
      style={isMobile ? mobileStyle : desktopStyle}
    >
      {body && (
        <>
          {/* Top-right action cluster: Resize button (⤢/⤡) to the left of Close (×) */}
          <div
            style={{
              position: 'absolute',
              top: '14px',
              right: '14px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              zIndex: 2,
            }}
          >
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick(640);
                cycleDrawerSize();
              }}
              title={resizeTitle}
              aria-label="Resize info panel"
              style={{
                width: '30px',
                height: '30px',
                borderRadius: '50%',
                color: 'var(--dim)',
                fontSize: '16px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {drawerSize === 'expanded' ? '⤡' : '⤢'}
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick(540);
                selectBody(null);
              }}
              aria-label="Close panel"
              style={{
                width: '30px',
                height: '30px',
                borderRadius: '50%',
                color: 'var(--dim)',
                fontSize: '18px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              ×
            </button>
          </div>

          <div
            style={{
              fontSize: '10px',
              letterSpacing: '0.3em',
              color: 'var(--dim)',
              textTransform: 'uppercase',
              paddingRight: '68px',
            }}
          >
            {body.agenda
              ? body.k
              : `${body.k} • ${idx} / ${CELESTIAL_BODIES.length - 1}`}
          </div>

          <h2
            style={{
              fontFamily: 'var(--serif)',
              fontWeight: 400,
              fontSize: 'clamp(30px, 3.6vw, 44px)',
              letterSpacing: '0.14em',
              margin: '8px 0 6px',
              lineHeight: 1.05,
            }}
          >
            {body.n.toUpperCase()}
          </h2>

          <p
            style={{
              fontFamily: 'var(--serif)',
              fontStyle: 'italic',
              fontSize: 'clamp(15px, 1.5vw, 17px)',
              color: '#b4bbcd',
              margin: '0 0 16px',
              lineHeight: 1.35,
            }}
          >
            {body.tag}
          </p>

          {body.agenda ? (
            <AgendaPanel agenda={body.agenda} />
          ) : (
            <PlanetInfoCard body={body} />
          )}

          {/* Previous / Next Navigation Buttons */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: '8px',
              marginTop: '16px',
            }}
          >
            <button
              type="button"
              disabled={!prevBody}
              onClick={() => prevBody && selectBody(prevBody.id)}
              style={{
                flex: 1,
                padding: '10px 12px',
                borderRadius: '999px',
                border: '1px solid var(--line)',
                background: 'rgba(255, 255, 255, 0.04)',
                fontSize: '11px',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--ink)',
                opacity: prevBody ? 1 : 0.3,
                cursor: prevBody ? 'pointer' : 'default',
              }}
            >
              ← {body.agenda ? 'Docked' : prevBody ? prevBody.n : 'Start'}
            </button>

            <button
              type="button"
              disabled={!nextBody}
              onClick={() => nextBody && selectBody(nextBody.id)}
              style={{
                flex: 1,
                padding: '10px 12px',
                borderRadius: '999px',
                border: '1px solid var(--line)',
                background: 'rgba(255, 255, 255, 0.04)',
                fontSize: '11px',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--ink)',
                opacity: nextBody ? 1 : 0.3,
                cursor: nextBody ? 'pointer' : 'default',
              }}
            >
              {body.agenda && nextBody
                ? `Launch to ${nextBody.n}`
                : nextBody
                  ? nextBody.n
                  : 'End'}{' '}
              →
            </button>
          </div>
        </>
      )}
    </aside>
  );
}