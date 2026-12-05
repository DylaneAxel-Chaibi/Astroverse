import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { mulberry } from './proceduralTextures';

const TAU = Math.PI * 2;

export function Starfield() {
  const pointsRef = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const N = 8500;
    const positions = new Float32Array(N * 3);
    const colors = new Float32Array(N * 3);
    const rand = mulberry(5);

    for (let i = 0; i < N; i++) {
      const R = 1100 + rand() * 1400;
      const th = rand() * TAU;
      const ph = Math.acos(2 * rand() - 1);

      positions[i * 3] = R * Math.sin(ph) * Math.cos(th);
      positions[i * 3 + 1] = R * Math.cos(ph);
      positions[i * 3 + 2] = R * Math.sin(ph) * Math.sin(th);

      const t = rand();
      const b = 0.52 + 0.48 * rand();
      if (t < 0.6) {
        colors.set([b, b, b], i * 3);
      } else if (t < 0.82) {
        colors.set([0.72 * b, 0.82 * b, b], i * 3);
      } else {
        colors.set([b, 0.82 * b, 0.62 * b], i * 3);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return geo;
  }, []);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.0025;
    }
  });

  return (
    <points ref={pointsRef} geometry={geometry} frustumCulled={false}>
      <pointsMaterial
        size={1.55}
        sizeAttenuation={false}
        vertexColors
        transparent
        opacity={0.92}
        depthWrite={false}
      />
    </points>
  );
}