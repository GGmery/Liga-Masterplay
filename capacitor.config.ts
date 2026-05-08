import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.betssoccer.app',
  appName: 'Bets Soccer PWA',
  webDir: 'www',
  server: {
    androidScheme: 'https'
  }
};

export default config;
