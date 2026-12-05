import { CelestialBodyData } from '../data/bodies';

interface PlanetInfoCardProps {
  body: CelestialBodyData;
}

export function PlanetInfoCard({ body }: PlanetInfoCardProps) {
  const stats = [
    ['Diameter', body.diam],
    ['Orbit / Location', body.au],
    ['Cycle / Period', body.per],
    ['Temperature', body.temp],
    ['Satellites', body.moons],
  ];

  return (
    <>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(135px, 1fr))',
          gap: '0 16px',
          marginBottom: '16px',
        }}
      >
        {stats.map(([label, val]) => (
          <div
            key={label}
            style={{
              padding: '9px 0',
              borderBottom: '1px solid var(--line)',
            }}
          >
            <span
              style={{
                display: 'block',
                fontSize: '10px',
                letterSpacing: '0.2em',
                color: 'var(--dim)',
                textTransform: 'uppercase',
                marginBottom: '3px',
              }}
            >
              {label}
            </span>
            <b style={{ fontWeight: 400, fontSize: '13px', lineHeight: 1.35 }}>
              {val}
            </b>
          </div>
        ))}
      </div>

      {body.f && (
        <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
          {body.f.map((fact, idx) => (
            <li
              key={idx}
              style={{
                fontSize: '13px',
                lineHeight: 1.55,
                color: '#cdd2e0',
                padding: '10px 0 10px 18px',
                borderBottom: '1px solid var(--line)',
                position: 'relative',
              }}
            >
              <span
                style={{
                  position: 'absolute',
                  left: '2px',
                  top: '18px',
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: body.col,
                }}
              />
              {fact}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}