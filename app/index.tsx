import { Routes } from '@/src/routes';
import { StatusBar } from 'expo-status-bar';
import * as SystemUI from 'expo-system-ui';
import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function App() {
  useEffect(() => {
    SystemUI.setBackgroundColorAsync('#000');
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar style="light" backgroundColor="#000" />
      <Routes />
    </SafeAreaProvider>
  );
}
