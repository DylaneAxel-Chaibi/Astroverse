import { create } from 'zustand';

interface AudioState {
  enabled: boolean;
  playing: boolean;
  unlocked: boolean;
  volume: number;
  setEnabled: (enabled: boolean) => void;
  setPlaying: (playing: boolean) => void;
  setUnlocked: (unlocked: boolean) => void;
}

export const useAudioStore = create<AudioState>((set) => ({
  enabled: true,
  playing: false,
  unlocked: false,
  volume: 0.22,
  setEnabled: (enabled) => set({ enabled }),
  setPlaying: (playing) => set({ playing }),
  setUnlocked: (unlocked) => set({ unlocked }),
}));