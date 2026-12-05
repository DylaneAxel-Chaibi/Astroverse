import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { useQuizStore } from '../store/useQuizStore';
import { useSoundEngine } from '../audio/useSoundEngine';
import { HudDrawer } from '../ui/HudDrawer';
import { QuizPanel } from '../ui/QuizPanel';
import { Loader } from '../ui/Loader';

export function AstroversePage() {
  const {
    selectedBodyId,
    selectBody,
    stepBody,
    exploreMode,
    setExploreMode,
    speed,
    setSpeed,
    guidesVisible,
    toggleGuides,
  } = useAppStore();

  const isQuizOpen = useQuizStore((s) => s.isOpen);
  const openQuiz = useQuizStore((s) => s.openQuiz);
  const { enabled: soundEnabled, toggle: toggleSound, playClick } = useSoundEngine();

  // Dock at Cooper Station on initial entry to show the Event Agenda
  useEffect(() => {
    if (!selectedBodyId) {
      selectBody('station');
    }
  }, []);

  // Keyboard Navigation (Escape, Left/Right Arrows)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isQuizOpen) return;
      if (e.key === 'Escape' && selectedBodyId) {
        selectBody(null);
      } else if (e.key === 'ArrowRight') {
        stepBody(1);
      } else if (e.key === 'ArrowLeft') {
        stepBody(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isQuizOpen, selectedBodyId, selectBody, stepBody]);

  const chipStyle = (active: boolean): React.CSSProperties => ({
    padding: '7px 12px',
    borderRadius: '999px',
    fontSize: '11.5px',
    letterSpacing: '0.14em',
    color: active ? '#fff' : 'var(--dim)',
    background: active ? 'rgba(245, 185, 99, 0.22)' : 'transparent',
    transition: 'background 0.2s, color 0.2s',
    whiteSpace: 'nowrap',
  });

  const barStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '2px',
    padding: '4px',
    borderRadius: '999px',
  };

  return (
    <>
      <Loader />

      {/* Top Interactive HUD Bar */}
      <header
        style={{
          position: 'fixed',
          zIndex: 8,
          top: 'calc(14px + env(safe-area-inset-top, 0px))',
          left: 'calc(16px + env(safe-area-inset-left, 0px))',
          right: 'calc(16px + env(safe-area-inset-right, 0px))',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '10px',
          pointerEvents: 'none',
          flexWrap: 'wrap',
        }}
      >
        <Link
          to="/"
          onClick={() => playClick(620)}
          style={{
            pointerEvents: 'auto',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            letterSpacing: '0.34em',
            fontSize: 'clamp(11px, 1.4vw, 13px)',
            fontWeight: 400,
            padding: '6px 4px',
            color: 'var(--ink)',
            textDecoration: 'none',
          }}
        >
          <svg
            width="26"
            height="20"
            viewBox="0 0 26 20"
            fill="none"
            stroke="#e9ecf5"
            strokeWidth="1.3"
          >
            <ellipse
              cx="13"
              cy="10"
              rx="11.5"
              ry="6"
              transform="rotate(-18 13 10)"
            />
            <circle cx="12" cy="10" r="4.2" />
          </svg>
          ASTROVERSE
        </Link>

        <div
          style={{
            pointerEvents: 'auto',
            display: 'flex',
            gap: '8px',
            flexWrap: 'wrap',
            justifyContent: 'flex-end',
          }}
        >
          {/* Mode Selector */}
          <div className="glass" style={barStyle} role="group" aria-label="Layout mode">
            {(['linear', 'orbit'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  playClick(680);
                  setExploreMode(m);
                }}
                style={chipStyle(exploreMode === m)}
              >
                {m === 'linear' ? 'Linear' : 'Orbit'}
              </button>
            ))}
          </div>

          {/* Time Speed */}
          <div className="glass" style={barStyle} role="group" aria-label="Time speed">
            {[
              { label: 'Pause', val: 0 },
              { label: '1×', val: 1 },
              { label: '5×', val: 5 },
            ].map((s) => (
              <button
                key={s.val}
                type="button"
                onClick={() => {
                  playClick(620);
                  setSpeed(s.val);
                }}
                style={chipStyle(speed === s.val)}
              >
                {s.label}
              </button>
            ))}
          </div>

          {/* Station Agenda, Overview, Guides, Sound & Quiz */}
          <div className="glass" style={barStyle}>
            <button
              type="button"
              onClick={() => {
                playClick(680);
                selectBody('station');
              }}
              style={chipStyle(selectedBodyId === 'station')}
            >
              Agenda
            </button>

            <button
              type="button"
              onClick={() => {
                playClick(600);
                selectBody(null);
              }}
              style={chipStyle(selectedBodyId === null)}
            >
              Overview
            </button>

            <button
              type="button"
              onClick={() => {
                playClick(640);
                toggleGuides();
              }}
              aria-pressed={guidesVisible}
              style={chipStyle(guidesVisible)}
            >
              Guides
            </button>

            <button
              type="button"
              onClick={() => toggleSound()}
              aria-pressed={soundEnabled}
              style={chipStyle(soundEnabled)}
            >
              Sound
            </button>

            <button
              type="button"
              onClick={() => {
                playClick(720);
                openQuiz();
              }}
              style={chipStyle(isQuizOpen)}
            >
              Quiz
            </button>
          </div>
        </div>
      </header>

      <HudDrawer />
      <QuizPanel />
    </>
  );
}