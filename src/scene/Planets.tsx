import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CelestialBodyData } from '../data/bodies';
import { getPlanetTextures } from './proceduralTextures';
import { useAppStore } from '../store/useAppStore';

interface PlanetProps {
  data: CelestialBodyData;
  onSelect: () => void;
}

export function Planet({ data, onSelect }: PlanetProps) {
  const speed = useAppStore((s) => s.speed);
  const surfaceRef = useRef<THREE.Mesh>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);

  const textures = useMemo(() => getPlanetTextures(data.id), [data.id]);

  const atmoShader = useMemo(() => {
    if (!data.atmoCol) return null;
    return new THREE.ShaderMaterial({
      transparent: true,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      uniforms: {
        uCol: {
          value: new THREE.Vector3(data.atmoCol[0], data.atmoCol[1], data.atmoCol[2]),
        },
      },
      vertexShader:
        'varying vec3 vN;void main(){vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
      fragmentShader:
        'uniform vec3 uCol;varying vec3 vN;void main(){float i=pow(max(0.72-dot(vN,vec3(0.,0.,1.)),0.),3.);gl_FragColor=vec4(uCol,1.)*min(i*1.5,1.);}',
    });
  }, [data.atmoCol]);

  const starGlowTex = useMemo(() => {
    if (!data.star) return null;
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d')!;
    const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, 'rgba(220,240,255,1)');
    g.addColorStop(0.28, 'rgba(130,190,255,0.55)');
    g.addColorStop(0.62, 'rgba(70,130,240,0.14)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(c);
  }, [data.star]);

  useFrame((_, delta) => {
    const ds = Math.min(delta, 0.1) * speed;
    if (surfaceRef.current) surfaceRef.current.rotation.y += data.spin * ds;
    if (cloudsRef.current) cloudsRef.current.rotation.y += data.spin * 1.25 * ds;
  });

  return (
    <group>
      <group rotation={[0, 0, data.tilt]}>
        <mesh ref={surfaceRef}>
          <sphereGeometry args={[data.r, 64, 48]} />
          {data.star ? (
            <meshBasicMaterial map={textures.map} toneMapped={false} />
          ) : (
            <meshStandardMaterial
              map={textures.map}
              bumpMap={textures.bumpMap}
              bumpScale={data.id === 'edmunds' ? 0.14 : 0.09}
              roughnessMap={textures.roughnessMap}
              roughness={0.85}
              metalness={0.05}
            />
          )}
        </mesh>

        {textures.cloudMap && (
          <mesh ref={cloudsRef}>
            <sphereGeometry args={[data.r * 1.018, 64, 48]} />
            <meshStandardMaterial
              map={textures.cloudMap}
              transparent
              depthWrite={false}
              roughness={1}
            />
          </mesh>
        )}
      </group>

      {atmoShader && (
        <mesh material={atmoShader}>
          <sphereGeometry args={[data.r * 1.14, 48, 32]} />
        </mesh>
      )}

      {data.star && starGlowTex && (
        <>
          <sprite scale={[28, 28, 1]}>
            <spriteMaterial
              map={starGlowTex}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              transparent
              opacity={0.95}
            />
          </sprite>
          <sprite scale={[60, 60, 1]}>
            <spriteMaterial
              map={starGlowTex}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              transparent
              opacity={0.36}
            />
          </sprite>
        </>
      )}

      {/* Raycast Hit Target */}
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onSelect();
        }}
        onPointerOver={() => (document.body.style.cursor = 'pointer')}
        onPointerOut={() => (document.body.style.cursor = 'auto')}
      >
        <sphereGeometry args={[Math.max(data.r * 1.38, 2.8), 12, 10]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  );
}