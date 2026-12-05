import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CREW_SLOTS,
  CrewManifest,
  EMAIL_REGEX,
  MISSION_SECTORS,
} from '../data/registerSchema';
import { loadSavedManifest, submitCrewManifest } from '../data/submission';
import { FormField } from '../ui/FormField';
import { SectionReveal } from '../ui/SectionReveal';
import { soundEngine } from '../audio/soundEngine';

export function RegisterPage() {
  const [teamName, setTeamName] = useState('');
  const [missionSector, setMissionSector] = useState<string>(MISSION_SECTORS[1]);
  const [members, setMembers] = useState([
    { name: '', email: '', role: CREW_SLOTS[0].defaultRole as string },
    { name: '', email: '', role: CREW_SLOTS[1].defaultRole as string },
    { name: '', email: '', role: CREW_SLOTS[2].defaultRole as string },
  ]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState<CrewManifest | null>(null);

  useEffect(() => {
    const saved = loadSavedManifest();
    if (!saved) return;
    if (saved.teamName) setTeamName(saved.teamName);
    if (saved.missionSector) setMissionSector(saved.missionSector);
    if (saved.members?.length === 3) {
      setMembers(
        saved.members.map((m) => ({
          name: m.name || '',
          email: m.email || '',
          role: m.role || '',
        })),
      );
    }
  }, []);

  const validateAll = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!teamName.trim()) {
      nextErrors.teamName = 'Callsign required for telemetry clearance.';
    }

    members.forEach((m, i) => {
      if (!m.name.trim()) {
        nextErrors[`m${i}Name`] = CREW_SLOTS[i].nameRequiredMsg;
      }
      if (!m.email.trim() || !EMAIL_REGEX.test(m.email.trim())) {
        nextErrors[`m${i}Email`] = 'Valid email required.';
      }
    });

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playClick(700);
    if (!validateAll()) return;

    const saved = submitCrewManifest({
      teamName,
      missionSector,
      registeredAt: new Date().toISOString(),
      members: members.map((m, idx) => ({
        unit: `0${idx + 1}`,
        name: m.name.trim(),
        email: m.email.trim(),
        role: m.role,
      })),
    });

    soundEngine.playQuizTone(true);
    setConfirmed(saved);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      style={{
        position: 'relative',
        zIndex: 10,
        minHeight: 'calc(100dvh - 68px)',
        fontFamily: 'var(--mono)',
      }}
    >
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: -1,
          background:
            'linear-gradient(180deg, rgba(5,7,13,0.84) 0%, rgba(5,7,13,0.74) 50%, rgba(5,7,13,0.92) 100%)',
          pointerEvents: 'none',
        }}
      />

      <main
        style={{
          width: '100%',
          maxWidth: '1320px',
          margin: '0 auto',
          padding: '32px clamp(20px, 4vw, 48px) 48px',
        }}
      >
        <SectionReveal>
          <div
            style={{
              textAlign: 'center',
              maxWidth: '640px',
              margin: '0 auto 36px',
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '10px',
                letterSpacing: '0.34em',
                color: '#fbbf24',
                textTransform: 'uppercase',
                marginBottom: '10px',
              }}
            >
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: '#fbbf24',
                  animation: 'pulseDot 1.5s infinite',
                }}
              />
              <span>ENDURANCE CREW REGISTRATION</span>
            </div>

            <h1
              className="interstellar-title"
              style={{
                fontSize: 'clamp(26px, 4vw, 46px)',
                color: '#ffffff',
                margin: 0,
              }}
            >
              CREW MANIFEST
            </h1>

            <div
              style={{
                margin: '16px auto 0',
                height: '1px',
                width: '180px',
                background:
                  'linear-gradient(90deg, transparent, rgba(251,191,36,0.8), transparent)',
              }}
            />

            <p
              style={{
                marginTop: '16px',
                fontSize: '12px',
                lineHeight: 1.6,
                letterSpacing: '0.12em',
                color: 'rgba(203, 213, 225, 0.85)',
                textTransform: 'uppercase',
              }}
            >
              Register a 3-specialist expedition squad for deep-space solar reconnaissance.
            </p>
          </div>

          {!confirmed ? (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="hud-panel"
              style={{ padding: 'clamp(20px, 3.5vw, 40px)' }}
            >
              {/* Squadron Metadata */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                  gap: '22px',
                  paddingBottom: '28px',
                  marginBottom: '28px',
                  borderBottom: '1px solid rgba(51, 65, 85, 0.6)',
                }}
              >
                <FormField
                  id="teamName"
                  label="00 // SQUADRON CALLSIGN"
                  required
                  error={errors.teamName}
                >
                  <input
                    id="teamName"
                    type="text"
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    placeholder="e.g. LAZARUS-04"
                    className={`hud-input ${errors.teamName ? 'invalid' : ''}`}
                  />
                </FormField>

                <FormField
                  id="missionSector"
                  label="00 // PRIMARY TARGET VECTOR"
                  required
                >
                  <select
                    id="missionSector"
                    value={missionSector}
                    onChange={(e) => setMissionSector(e.target.value)}
                    className="hud-input"
                  >
                    {MISSION_SECTORS.map((sec) => (
                      <option key={sec} value={sec}>
                        {sec}
                      </option>
                    ))}
                  </select>
                </FormField>
              </div>

              {/* 3 Crew Members */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
                  gap: '22px',
                }}
              >
                {CREW_SLOTS.map((slot, i) => (
                  <section
                    key={slot.index}
                    className="hud-card"
                    style={{ padding: '20px' }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        borderBottom: '1px solid rgba(51, 65, 85, 0.6)',
                        paddingBottom: '12px',
                        marginBottom: '16px',
                      }}
                    >
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: 700,
                          letterSpacing: '0.24em',
                          color: '#fbbf24',
                        }}
                      >
                        {slot.unitLabel}
                      </span>
                      <span
                        style={{
                          fontSize: '10px',
                          letterSpacing: '0.2em',
                          color: '#94a3b8',
                        }}
                      >
                        {slot.badge}
                      </span>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '16px',
                      }}
                    >
                      <FormField
                        id={`m${slot.index}Name`}
                        label="Full Name"
                        required
                        error={errors[`m${i}Name`]}
                      >
                        <input
                          id={`m${slot.index}Name`}
                          type="text"
                          value={members[i].name}
                          onChange={(e) => {
                            const copy = [...members];
                            copy[i] = { ...copy[i], name: e.target.value };
                            setMembers(copy);
                          }}
                          placeholder={slot.namePlaceholder}
                          className={`hud-input ${errors[`m${i}Name`] ? 'invalid' : ''}`}
                        />
                      </FormField>

                      <FormField
                        id={`m${slot.index}Email`}
                        label="Comm Channel (Email)"
                        required
                        error={errors[`m${i}Email`]}
                      >
                        <input
                          id={`m${slot.index}Email`}
                          type="email"
                          value={members[i].email}
                          onChange={(e) => {
                            const copy = [...members];
                            copy[i] = { ...copy[i], email: e.target.value };
                            setMembers(copy);
                          }}
                          placeholder={slot.emailPlaceholder}
                          className={`hud-input ${errors[`m${i}Email`] ? 'invalid' : ''}`}
                        />
                      </FormField>

                      <FormField
                        id={`m${slot.index}Role`}
                        label="Mission Specialty"
                      >
                        <select
                          id={`m${slot.index}Role`}
                          value={members[i].role}
                          onChange={(e) => {
                            const copy = [...members];
                            copy[i] = { ...copy[i], role: e.target.value };
                            setMembers(copy);
                          }}
                          className="hud-input"
                        >
                          {slot.roles.map((r) => (
                            <option key={r} value={r}>
                              {r}
                            </option>
                          ))}
                        </select>
                      </FormField>
                    </div>
                  </section>
                ))}
              </div>

              {/* Actions */}
              <div
                style={{
                  marginTop: '32px',
                  paddingTop: '24px',
                  borderTop: '1px solid rgba(51, 65, 85, 0.6)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                }}
              >
                <p
                  style={{
                    fontSize: '10px',
                    letterSpacing: '0.2em',
                    color: '#94a3b8',
                    textTransform: 'uppercase',
                    margin: 0,
                  }}
                >
                  ALL 3 CREW SLOTS REQUIRED FOR LAUNCH AUTHORIZATION
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
                  <Link
                    to="/"
                    onClick={() => soundEngine.playClick(540)}
                    className="btn-endurance btn-secondary-hud"
                  >
                    Abort
                  </Link>
                  <button
                    type="submit"
                    className="btn-endurance btn-primary-hud"
                  >
                    Authorize Crew &amp; Launch
                  </button>
                </div>
              </div>
            </form>
          ) : (
            <section
              className="hud-panel"
              style={{
                padding: 'clamp(24px, 4vw, 40px)',
                maxWidth: '720px',
                margin: '0 auto',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '4px 12px',
                  border: '1px solid rgba(52, 211, 153, 0.4)',
                  background: 'rgba(16, 185, 129, 0.1)',
                  color: '#6ee7b7',
                  fontSize: '10px',
                  letterSpacing: '0.28em',
                  textTransform: 'uppercase',
                  marginBottom: '16px',
                }}
              >
                <span>TELEMETRY LOCKED // CLEARANCE GRANTED</span>
              </div>

              <h2
                className="interstellar-title"
                style={{ fontSize: 'clamp(24px, 3.5vw, 38px)', margin: 0 }}
              >
                {confirmed.teamName}
              </h2>
              <p
                style={{
                  marginTop: '12px',
                  fontSize: '12px',
                  letterSpacing: '0.2em',
                  color: '#fcd34d',
                  textTransform: 'uppercase',
                }}
              >
                VECTOR // {confirmed.missionSector}
              </p>

              <div
                style={{
                  marginTop: '24px',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                  gap: '12px',
                  textAlign: 'left',
                }}
              >
                {confirmed.members.map((m) => (
                  <div
                    key={m.unit}
                    className="hud-card"
                    style={{ padding: '14px' }}
                  >
                    <div
                      style={{
                        fontSize: '9px',
                        letterSpacing: '0.22em',
                        color: '#fbbf24',
                      }}
                    >
                      UNIT {m.unit}
                    </div>
                    <div
                      style={{
                        marginTop: '4px',
                        fontSize: '12px',
                        fontWeight: 700,
                        color: '#fff',
                      }}
                    >
                      {m.name}
                    </div>
                    <div
                      style={{
                        marginTop: '2px',
                        fontSize: '10px',
                        color: '#cbd5e1',
                      }}
                    >
                      {m.role}
                    </div>
                    <div
                      style={{
                        marginTop: '4px',
                        fontSize: '10px',
                        color: '#94a3b8',
                      }}
                    >
                      {m.email}
                    </div>
                  </div>
                ))}
              </div>

              <div
                style={{
                  marginTop: '32px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                  gap: '16px',
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick(580);
                    setConfirmed(null);
                  }}
                  className="btn-endurance btn-secondary-hud"
                >
                  Modify Manifest
                </button>
                <Link
                  to="/astroverse"
                  onClick={() => soundEngine.playWarp(1.0)}
                  className="btn-endurance btn-primary-hud"
                >
                  Enter Astroverse →
                </Link>
              </div>
            </section>
          )}
        </SectionReveal>
      </main>
    </div>
  );
}