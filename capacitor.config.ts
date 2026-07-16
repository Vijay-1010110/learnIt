import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.learnit.app',
  appName: 'LearnIt',
  webDir: 'public',
  server: {
    // Using localhost:3000 for local development. 
    // Change this to your production URL (e.g. https://learnit.com) for production builds.
    // For Android emulator, you may need to use http://10.0.2.2:3000
    url: 'http://localhost:3000',
    cleartext: true
  },
  plugins: {
    PushNotifications: {
      presentationOptions: ["badge", "sound", "alert"],
    },
  },
};

export default config;
