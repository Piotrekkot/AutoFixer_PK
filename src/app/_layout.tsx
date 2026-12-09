import { HostGrotesk_400Regular } from '@expo-google-fonts/host-grotesk/400Regular';
import { HostGrotesk_600SemiBold } from '@expo-google-fonts/host-grotesk/600SemiBold';
import { HostGrotesk_800ExtraBold } from '@expo-google-fonts/host-grotesk/800ExtraBold';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { colors } from '@/constants/theme';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    HostGrotesk_400Regular,
    HostGrotesk_600SemiBold,
    HostGrotesk_800ExtraBold,
  });

  useEffect(() => {
    if (loaded || error) SplashScreen.hideAsync();
  }, [loaded, error]);

  // Bez fontu pokazujemy splash, a przy błędzie ładowania: systemowy krój zamiast pustego ekranu.
  if (!loaded && !error) return null;

  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.ground } }} />
    </>
  );
}
