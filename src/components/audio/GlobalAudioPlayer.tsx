'use client';

import { useEffect, useRef, useState } from 'react';
import { useAudioStore } from '@/store/audioStore';

export default function GlobalAudioPlayer() {
  const { bgmEnabled, bgmVolume, bgmDualChannel } = useAudioStore();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const pannerRef = useRef<StereoPannerNode | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;
    
    // Initialize Audio Element
    const audio = new Audio('/assets/audio/focus-bg.mp3');
    audio.loop = true;
    audio.crossOrigin = "anonymous";
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = '';
    };
  }, [isClient]);

  useEffect(() => {
    if (!isClient) return;
    
    const audio = audioRef.current;
    if (!audio) return;

    if (bgmEnabled) {
      audio.volume = bgmVolume;
      audio.play().catch(e => console.log("BGM play failed (needs interaction)", e));
    } else {
      audio.pause();
    }
  }, [bgmEnabled, bgmVolume, isClient]);

  useEffect(() => {
    if (!isClient) return;
    
    if (!audioRef.current) return;
    
    // Lazy initialize AudioContext on user interaction/enable
    if (bgmEnabled && !audioContextRef.current) {
      try {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioContextClass) {
          audioContextRef.current = new AudioContextClass();
          sourceRef.current = audioContextRef.current.createMediaElementSource(audioRef.current);
          pannerRef.current = audioContextRef.current.createStereoPanner();
          
          sourceRef.current.connect(pannerRef.current);
          pannerRef.current.connect(audioContextRef.current.destination);
        }
      } catch (e) {
        console.warn("AudioContext init failed", e);
      }
    }

    // Apply dual channel effect if enabled
    if (pannerRef.current) {
      if (bgmDualChannel) {
        // Apply slight panning for dual channel focus effect (can be replaced by an LFO for true binaural)
        pannerRef.current.pan.value = 0.5; 
      } else {
        pannerRef.current.pan.value = 0; // Center
      }
    }
  }, [bgmEnabled, bgmDualChannel, isClient]);

  return null; // Silent component
}
