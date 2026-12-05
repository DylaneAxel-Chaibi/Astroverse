export interface CrewMemberData {
  unit: string;
  name: string;
  email: string;
  role: string;
}

export interface CrewManifest {
  teamName: string;
  missionSector: string;
  registeredAt: string;
  members: CrewMemberData[];
}

export const MISSION_SECTORS = [
  'Inner Terrestrial (Mercury – Mars)',
  'Jovian & Saturnian Systems',
  'Outer Ice Giants & Kuiper Belt',
  'Full Solar System Reconnaissance',
] as const;

export const CREW_SLOTS = [
  {
    index: 1,
    unitLabel: 'UNIT 01 // COMMANDER',
    badge: 'LEAD',
    namePlaceholder: 'Joseph Cooper',
    emailPlaceholder: 'cooper@endurance.space',
    nameRequiredMsg: 'Commander name required.',
    defaultRole: 'Mission Commander & Pilot',
    roles: [
      'Mission Commander & Pilot',
      'Astrophysicist',
      'Flight Systems Engineer',
      'Exobiologist',
    ],
  },
  {
    index: 2,
    unitLabel: 'UNIT 02 // SPECIALIST',
    badge: 'CREW',
    namePlaceholder: 'Amelia Brand',
    emailPlaceholder: 'brand@endurance.space',
    nameRequiredMsg: 'Specialist 02 name required.',
    defaultRole: 'Chief Science Officer',
    roles: [
      'Chief Science Officer',
      'Orbital Navigator',
      'Flight Systems Engineer',
      'Planetary Geologist',
    ],
  },
  {
    index: 3,
    unitLabel: 'UNIT 03 // SPECIALIST',
    badge: 'CREW',
    namePlaceholder: 'Nikolai Romilly',
    emailPlaceholder: 'romilly@endurance.space',
    nameRequiredMsg: 'Specialist 03 name required.',
    defaultRole: 'Relativity & Telemetry Specialist',
    roles: [
      'Relativity & Telemetry Specialist',
      'Orbital Navigator',
      'Flight Systems Engineer',
      'Tactical Robotics (TARS/CASE)',
    ],
  },
] as const;

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;