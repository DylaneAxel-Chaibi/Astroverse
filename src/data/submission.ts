import { CrewManifest } from './registerSchema';

const STORAGE_KEY = 'astroverse_crew_manifest';

export function loadSavedManifest(): CrewManifest | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as CrewManifest;
  } catch {
    return null;
  }
}

export function submitCrewManifest(manifest: CrewManifest): CrewManifest {
  const normalized: CrewManifest = {
    ...manifest,
    teamName: manifest.teamName.trim().toUpperCase(),
    registeredAt: new Date().toISOString(),
  };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
  } catch {
    // Ignore storage quota errors in restricted mobile contexts
  }

  return normalized;
}