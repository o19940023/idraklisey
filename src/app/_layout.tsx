import React, { useEffect } from 'react';
import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import AppTabs from '@/components/app-tabs';
import { BiometricLockOverlay } from '@/components/BiometricLockOverlay';
import { NativeDrawer } from '@/components/NativeDrawer';
import { NativeLoginScreen } from '@/components/NativeLoginScreen';
import { NativeMeetOverlay } from '@/components/NativeMeetOverlay';
import { NativeNoRoleScreen } from '@/components/NativeNoRoleScreen';
import { UpdateAvailableOverlay } from '@/components/UpdateAvailableOverlay';
import { PortalProvider, usePortal } from '@/context/PortalContext';

SplashScreen.preventAutoHideAsync();

function RootShell() {
  const { isLoginRequired, noRoleState } = usePortal();

  useEffect(() => {
    const t = setTimeout(() => {
      SplashScreen.hideAsync().catch(() => {});
    }, 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <View style={{ flex: 1 }}>
      {(isLoginRequired || !!noRoleState) && <StatusBar style="light" />}
      <AppTabs />
      <NativeDrawer />
      {noRoleState && !isLoginRequired && <NativeNoRoleScreen />}
      {isLoginRequired && <NativeLoginScreen />}
      <BiometricLockOverlay />
      <UpdateAvailableOverlay />
      <NativeMeetOverlay />
    </View>
  );
}

export default function RootLayout() {
  const colorScheme = useColorScheme();
  return (
    <SafeAreaProvider>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
        <PortalProvider>
          <RootShell />
        </PortalProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
