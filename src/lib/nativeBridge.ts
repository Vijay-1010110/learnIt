import { Capacitor } from '@capacitor/core';
import { Haptics, ImpactStyle } from '@capacitor/haptics';

/**
 * Utility to check if the app is currently running inside the native Capacitor iOS/Android shell.
 */
export const isNativeApp = () => {
  // Safe check for SSR (Server Side Rendering)
  if (typeof window === 'undefined') return false;
  return Capacitor.isNativePlatform();
};

/**
 * Triggers a light haptic "pop" for minor interactions (button clicks, tool adjustments)
 */
export const triggerHapticLight = async () => {
  if (isNativeApp()) {
    try {
      await Haptics.impact({ style: ImpactStyle.Light });
    } catch (e) {
      console.warn("Haptics not available", e);
    }
  }
};

/**
 * Triggers a heavy haptic vibration for major events (Lesson Completion, Errors)
 */
export const triggerHapticHeavy = async () => {
  if (isNativeApp()) {
    try {
      await Haptics.impact({ style: ImpactStyle.Heavy });
    } catch (e) {
      console.warn("Haptics not available", e);
    }
  }
};
