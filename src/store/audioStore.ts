import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AudioState {
  sfxEnabled: boolean;
  sfxVolume: number; // 0 to 1
  bgmEnabled: boolean;
  bgmVolume: number; // 0 to 1
  bgmDualChannel: boolean;
  
  setSfxEnabled: (enabled: boolean) => void;
  setSfxVolume: (vol: number) => void;
  setBgmEnabled: (enabled: boolean) => void;
  setBgmVolume: (vol: number) => void;
  setBgmDualChannel: (enabled: boolean) => void;
}

export const useAudioStore = create<AudioState>()(
  persist(
    (set) => ({
      sfxEnabled: true,
      sfxVolume: 0.8,
      bgmEnabled: false,
      bgmVolume: 0.3,
      bgmDualChannel: false,

      setSfxEnabled: (enabled) => set({ sfxEnabled: enabled }),
      setSfxVolume: (vol) => set({ sfxVolume: Math.max(0, Math.min(1, vol)) }),
      setBgmEnabled: (enabled) => set({ bgmEnabled: enabled }),
      setBgmVolume: (vol) => set({ bgmVolume: Math.max(0, Math.min(1, vol)) }),
      setBgmDualChannel: (enabled) => set({ bgmDualChannel: enabled }),
    }),
    {
      name: 'learnit-audio-storage',
    }
  )
);
