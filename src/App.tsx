import { Routes, Route, Navigate } from 'react-router-dom';
import { useMountSoundLifecycle } from './audio/useSoundEngine';
import { SharedBackdrop } from './scene/SharedBackdrop';
import { Navbar } from './ui/Navbar';
import { LandingPage } from './pages/LandingPage';
import { RegisterPage } from './pages/RegisterPage';
import { AstroversePage } from './pages/AstroversePage';

export function App() {
  // Mount global audio engine & mobile/Instagram visibilitychange pause lifecycle once
  useMountSoundLifecycle();

  return (
    <>
      <SharedBackdrop />
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/astroverse" element={<AstroversePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}