import { useSoundEngine } from '../audio/useSoundEngine';

export function MuteButton() {
  const { enabled, playing, toggle } = useSoundEngine();

  const label = playing
    ? 'AUDIO // ACTIVE'
    : !enabled
      ? 'AUDIO // MUTED'
      : 'AUDIO // STANDBY';

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        toggle();
      }}
      aria-label="Toggle background music"
      aria-pressed={enabled}
      className={`${playing ? '' : 'eq-paused'} glass`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '10px',
        padding: '8px 13px',
        borderRadius: '999px',
        fontFamily: 'var(--mono)',
        fontSize: '10px',
        letterSpacing: '0.22em',
        color: '#e2e8f0',
        textTransform: 'uppercase',
      }}
    >
      <span
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          gap: '2px',
          height: '10px',
          flexShrink: 0,
        }}
      >
        <i
          className="eq-bar"
          style={{
            display: 'block',
            width: '2px',
            height: '100%',
            background: '#fbbf24',
            animationDelay: '0s',
          }}
        />
        <i
          className="eq-bar"
          style={{
            display: 'block',
            width: '2px',
            height: '100%',
            background: '#fbbf24',
            animationDelay: '0.25s',
          }}
        />
        <i
          className="eq-bar"
          style={{
            display: 'block',
            width: '2px',
            height: '100%',
            background: '#fbbf24',
            animationDelay: '0.5s',
          }}
        />
      </span>
      <span>{label}</span>
    </button>
  );
}