import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.genshai.chunksec',
  appName: 'Chunks EC',
  webDir: 'dist',
  server: {
    // Required for getUserMedia to work in Android WebView
    androidScheme: 'https',
  },
  plugins: {
    SplashScreen: {
      launchAutoHide: true,
      launchShowDuration: 2000,
      backgroundColor: '#0a0d14',
      showSpinner: false,
    },
    Keyboard: {
      resize: 'none',
      resizeOnFullScreen: false,
    },
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#0a0d14',
    },
  },
};

export default config;
