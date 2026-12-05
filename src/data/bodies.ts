import { AgendaDay, COOPER_STATION_AGENDA } from './agenda';

export type BodyId =
  | 'station'
  | 'gargantua'
  | 'miller'
  | 'mann'
  | 'edmunds'
  | 'pantagruel';

export interface CelestialBodyData {
  id: BodyId;
  n: string;
  k: string;
  r: number;
  lx: number;
  oa: number;
  oe: number;
  inc?: number;
  P: number;
  tilt: number;
  spin: number;
  station?: boolean;
  disk?: boolean;
  star?: boolean;
  atmoCol?: [number, number, number];
  col: string;
  tag: string;
  diam?: string;
  au?: string;
  per?: string;
  temp?: string;
  moons?: string;
  f?: string[];
  agenda?: AgendaDay[];
}

export const CELESTIAL_BODIES: CelestialBodyData[] = [
  {
    id: 'station',
    n: 'Cooper Station',
    k: 'O’Neill Cylinder Habitat • Docked',
    r: 5.2,
    lx: -56,
    oa: 44,
    oe: 0.01,
    inc: 0.05,
    P: 0.34,
    tilt: 0.18,
    spin: 0.45,
    station: true,
    col: '#38bdf8',
    tag: 'Orbital launch dock & Astroverse Hackathon Command Hub',
    agenda: COOPER_STATION_AGENDA,
  },
  {
    id: 'gargantua',
    n: 'Gargantua',
    k: 'Supermassive Black Hole',
    r: 16.5,
    lx: 0,
    oa: 0,
    oe: 0,
    P: 1,
    tilt: 0.28,
    spin: 0.12,
    disk: true,
    col: '#f5b963',
    tag: 'A 100-million-solar-mass spinning singularity bent in light',
    diam: '≈300,000,000 km (Horizon)',
    au: 'System Barycenter',
    per: '99.8% speed-of-light spin',
    temp: '≈10,000 K (Accretion Disk)',
    moons: '3 Lazarus Worlds + Pantagruel',
    f: [
      'Gargantua spins at nearly the maximum rate allowed by Einstein’s general relativity, dragging spacetime around it.',
      'Gravitational lensing bends light from the far side of its accretion disk over and under the shadow, creating its iconic halo.',
      'Its superheated accretion disk warms the orbiting planets in place of an ordinary main-sequence sun.',
    ],
  },
  {
    id: 'miller',
    n: 'Miller’s Planet',
    k: 'Tidal Ocean World',
    r: 3.1,
    lx: 68,
    oa: 72,
    oe: 0.012,
    P: 0.55,
    tilt: 0.08,
    spin: 0.35,
    atmoCol: [0.35, 0.68, 1.0],
    col: '#4da3ff',
    tag: 'Shallow endless water swept by 1,200-meter tidal mountains',
    diam: '≈16,500 km (1.3× Earth)',
    au: 'Close Inner Orbit (Photon Rim)',
    per: '1.7 hours per wave cycle',
    temp: '18 °C (Tempered by Disk)',
    moons: '0',
    f: [
      'Orbiting deep inside Gargantua’s gravity well, 1 hour on the surface equals 7 years back on Earth.',
      'Covered in a knee-deep global ocean, Gargantua’s tidal pull raises solitary waves over 1.2 km high.',
      'Gravity on the surface is 130% of Earth’s, making every step and thruster burn critical.',
    ],
  },
  {
    id: 'mann',
    n: 'Mann’s Planet',
    k: 'Frozen Cloud World',
    r: 3.3,
    lx: 122,
    oa: 118,
    oe: 0.18,
    inc: 0.08,
    P: 1.45,
    tilt: 0.34,
    spin: 0.28,
    atmoCol: [0.68, 0.82, 0.96],
    col: '#a8c7e8',
    tag: 'A desolate expanse of frozen ammonia clouds and razor ice ridges',
    diam: '≈11,400 km',
    au: 'Eccentric Mid-System Orbit',
    per: '67-hour day / night cycle',
    temp: '−80 °C average',
    moons: '0',
    f: [
      'Its sky is choked with solid, cliff-like formations of frozen clouds suspended in dense cold air.',
      'The atmosphere is rich in ammonia and lethal to humans without sealed life-support helmets.',
      'Dr. Hugh Mann falsified surface habitability telemetry here to lure a rescue mission.',
    ],
  },
  {
    id: 'edmunds',
    n: 'Edmunds’ Planet',
    k: 'Temperate Desert World',
    r: 3.0,
    lx: 178,
    oa: 172,
    oe: 0.035,
    P: 2.8,
    tilt: 0.39,
    spin: 0.44,
    atmoCol: [0.95, 0.74, 0.48],
    col: '#e6b472',
    tag: 'Humanity’s true new home beneath a golden sky',
    diam: '≈12,400 km',
    au: 'Outer Habitable Zone',
    per: '≈390 Earth days',
    temp: '22 °C average',
    moons: '0',
    f: [
      'Possesses a breathable oxygen-nitrogen atmosphere and fertile rocky valleys capable of sustaining life.',
      'Located far enough from Gargantua’s event horizon to avoid extreme relativistic time dilation.',
      'Dr. Wolf Edmunds transmitted genuine "thumbs-up" habitability data before a rockslide buried his pod.',
    ],
  },
  {
    id: 'pantagruel',
    n: 'Pantagruel',
    k: 'Companion Neutron Star',
    r: 4.6,
    lx: 236,
    oa: 228,
    oe: 0.06,
    inc: -0.06,
    P: 5.2,
    tilt: 0.15,
    spin: 0.9,
    star: true,
    col: '#b8dcff',
    tag: 'The luminous companion star anchoring the outer Gargantua system',
    diam: '≈28 km (Remnant Core)',
    au: 'Outer Binary Orbit',
    per: '≈12 Earth years',
    temp: '600,000 K surface',
    moons: 'Outer Debris Belt',
    f: [
      'Pantagruel is the companion star in the Gargantua system described in Kip Thorne’s "The Science of Interstellar".',
      'Its gravitational influence allowed the Endurance to execute complex orbital slingshots without burning scarce fuel.',
      'Together with Gargantua, it illuminates the outer reaches of the Lazarus expedition sector.',
    ],
  },
];