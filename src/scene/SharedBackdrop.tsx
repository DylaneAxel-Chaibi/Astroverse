import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { useLocation } from 'react-router-dom';
import { Experience } from './Experience';

interface BoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends React.Component<
  { children: React.ReactNode },
  BoundaryState
> {
  state: BoundaryState = { hasError: false };

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background:
              'radial-gradient(circle at 68% 45%, rgba(245, 158, 11, 0.16), rgba(2, 3, 10, 1) 62%)',
          }}
        />
      );
    }
    return this.props.children;
  }
}

export function SharedBackdrop() {
  const { pathname } = useLocation();
  const isInteractiveRoute = pathname === '/astroverse';

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: isInteractiveRoute ? 'auto' : 'none',
      }}
    >
      <WebGLErrorBoundary>
        <Canvas
          dpr={[1, 1.25]}
          camera={{ fov: 45, near: 0.05, far: 5000, position: [-56, 4, 24] }}
          gl={{
            antialias: false,
            powerPreference: 'default',
            toneMapping: 4,
            toneMappingExposure: 1.15,
          }}
        >
          <Suspense fallback={null}>
            <Experience isInteractiveRoute={isInteractiveRoute} />
          </Suspense>
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}