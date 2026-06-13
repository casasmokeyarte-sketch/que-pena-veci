import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.quepenaveci.app',
  appName: 'Que Pena Veci',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
};

export default config;