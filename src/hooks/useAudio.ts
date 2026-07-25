'use client';
import { useAudioStore } from '@/store/audioStore';

export const useAudio = () => {
  const { sfxEnabled, sfxVolume } = useAudioStore();

  const playSound = (src: string) => {
    if (!sfxEnabled) return;
    try {
      const audio = new Audio(src);
      audio.volume = sfxVolume;
      audio.play().catch((e) => console.log('Audio play failed:', e));
    } catch(e) {
      console.log('Audio error:', e);
    }
  };

  const playSuccess = () => playSound('/assets/audio/success.mp3');
  const playError = () => playSound('/assets/audio/error.mp3');
  const playComplete = () => playSound('/assets/audio/complete.mp3');

  return { playSuccess, playError, playComplete };
};
