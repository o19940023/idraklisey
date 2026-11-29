import React, { useEffect } from 'react';
import { Image, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { GlassView, isLiquidGlassAvailable } from 'expo-glass-effect';
import { usePortal } from '@/context/PortalContext';

export function BiometricLockOverlay() {
  const { isAppLocked, unlockApp, biometricCapability, performLogout } = usePortal();

  useEffect(() => {
    if (isAppLocked) {
      const timer = setTimeout(() => {
        unlockApp();
      }, 350);
      return () => clearTimeout(timer);
    }
  }, [isAppLocked, unlockApp]);

  if (!isAppLocked) return null;

  const useGlass = Platform.OS === 'ios' && isLiquidGlassAvailable();

  const innerContent = (
    <>
      <Image
        source={require('../../assets/images/idrak-logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />
      <Text style={styles.title}>İDRAK LİSEYİ</Text>
      <Text style={styles.tagline}>BİLİK VƏ ŞƏXSİYYƏT MƏKTƏBİ</Text>
      <Text style={styles.subtitle}>
        Davam etmək üçün {biometricCapability.label} təsdiqi tələb olunur
      </Text>

      <TouchableOpacity activeOpacity={0.85} onPress={unlockApp} style={styles.unlockBtn}>
        <Ionicons
          name={biometricCapability.label.includes('Face') ? 'scan' : 'finger-print'}
          size={22}
          color="#FFFFFF"
        />
        <Text style={styles.unlockText}>{biometricCapability.label} ilə aç</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={performLogout} style={styles.logoutLink}>
        <Text style={styles.logoutText}>Başqa hesabla daxil ol</Text>
      </TouchableOpacity>
    </>
  );

  return (
    <View style={styles.overlay}>
      <StatusBar style="light" />
      <Image
        source={require('../../assets/images/idrak_school_bg.jpg')}
        style={styles.bgPhoto}
        resizeMode="cover"
      />
      <View style={styles.bgScrim} />
      <SafeAreaView style={styles.content}>
        {useGlass ? (
          <GlassView glassEffectStyle="regular" colorScheme="dark" style={styles.glassCard}>
            {innerContent}
          </GlassView>
        ) : (
          <View style={styles.card}>{innerContent}</View>
        )}
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    zIndex: 100,
    backgroundColor: '#060D1F',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bgPhoto: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    width: '100%',
    height: '100%',
    opacity: 0.14,
  },
  bgScrim: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(6, 15, 39, 0.84)',
  },
  content: {
    width: '100%',
    paddingHorizontal: 24,
  },
  card: {
    backgroundColor: 'rgba(15, 23, 42, 0.85)',
    borderRadius: 28,
    padding: 28,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
  },
  glassCard: {
    borderRadius: 28,
    padding: 28,
    alignItems: 'center',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.22)',
  },
  logo: {
    width: 68,
    height: 68,
    marginBottom: 14,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  tagline: {
    color: '#FBBF24',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.3,
    marginTop: 4,
  },
  subtitle: {
    fontSize: 13.5,
    color: 'rgba(255, 255, 255, 0.78)',
    textAlign: 'center',
    marginTop: 14,
    marginBottom: 24,
    lineHeight: 20,
  },
  unlockBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: '#2563EB',
    paddingHorizontal: 28,
    height: 52,
    borderRadius: 16,
    width: '100%',
  },
  unlockText: {
    color: '#FFFFFF',
    fontSize: 15.5,
    fontWeight: '800',
  },
  logoutLink: {
    marginTop: 18,
    padding: 8,
  },
  logoutText: {
    color: 'rgba(255, 255, 255, 0.65)',
    fontSize: 13.5,
    fontWeight: '600',
  },
});
