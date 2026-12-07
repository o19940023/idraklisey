import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AppState,
  AppStateStatus,
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { AppUpdateInfo, checkForAppUpdate, openAppStore } from '@/lib/appVersion';

export function UpdateAvailableOverlay() {
  const [updateInfo, setUpdateInfo] = useState<AppUpdateInfo | null>(null);
  const [dismissed, setDismissed] = useState(false);
  const lastCheckedRef = useRef<number>(0);

  const runCheck = useCallback(async () => {
    if (__DEV__) return;
    const now = Date.now();
    if (now - lastCheckedRef.current < 30 * 60 * 1000) return;
    lastCheckedRef.current = now;

    const info = await checkForAppUpdate();
    if (info && info.updateAvailable) {
      setUpdateInfo(info);
      if (info.forceUpdate) {
        setDismissed(false);
      }
    }
  }, []);

  useEffect(() => {
    runCheck();
    const sub = AppState.addEventListener('change', (state: AppStateStatus) => {
      if (state === 'active') {
        runCheck();
      }
    });
    return () => sub.remove();
  }, [runCheck]);

  if (!updateInfo || !updateInfo.updateAvailable || (dismissed && !updateInfo.forceUpdate)) {
    return null;
  }

  const storeLabel = Platform.OS === 'ios' ? 'App Store-da Yenilə' : 'Google Play-də Yenilə';

  return (
    <View style={styles.overlay}>
      <SafeAreaView style={styles.safeWrap}>
        <View style={styles.card}>
          <View style={styles.iconRing}>
            <Image
              source={require('../../assets/images/idrak-logo.png')}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>

          <View style={styles.versionPill}>
            <Ionicons name="sparkles" size={13} color="#FDE68A" />
            <Text style={styles.versionPillText}>
              v{updateInfo.currentVersion}  →  v{updateInfo.latestVersion}
            </Text>
          </View>

          <Text style={styles.title}>Yeni Versiya Hazırdır</Text>
          <Text style={styles.message}>
            {updateInfo.message ||
              'İdrak Liseyi tətbiqinin daha sürətli, təhlükəsiz və yenilənmiş versiyası artıq mövcuddur. Davam etmək üçün tətbiqi yeniləyin.'}
          </Text>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              openAppStore(updateInfo.storeUrl).catch(() => {});
            }}
            style={styles.updateBtn}>
            <Ionicons
              name={Platform.OS === 'ios' ? 'logo-apple-appstore' : 'logo-google-playstore'}
              size={20}
              color="#FFFFFF"
            />
            <Text style={styles.updateBtnText}>{storeLabel}</Text>
          </TouchableOpacity>

          {!updateInfo.forceUpdate && (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => {
                Haptics.selectionAsync();
                setDismissed(true);
              }}
              style={styles.laterBtn}>
              <Text style={styles.laterText}>Daha sonra</Text>
            </TouchableOpacity>
          )}
        </View>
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
    zIndex: 200,
    backgroundColor: 'rgba(6, 11, 24, 0.88)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 22,
  },
  safeWrap: {
    width: '100%',
    alignItems: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#0E1935',
    borderRadius: 28,
    padding: 26,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
    shadowColor: '#000',
    shadowOpacity: 0.45,
    shadowRadius: 28,
    shadowOffset: { width: 0, height: 14 },
    elevation: 16,
  },
  iconRing: {
    width: 74,
    height: 74,
    borderRadius: 22,
    backgroundColor: 'rgba(37, 99, 235, 0.18)',
    borderWidth: 1.5,
    borderColor: 'rgba(96, 165, 250, 0.4)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  logo: {
    width: 48,
    height: 48,
  },
  versionPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(253, 224, 71, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(253, 224, 71, 0.35)',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 5,
    marginBottom: 14,
  },
  versionPillText: {
    color: '#FDE68A',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.3,
    textAlign: 'center',
    marginBottom: 8,
  },
  message: {
    color: 'rgba(203, 213, 225, 0.88)',
    fontSize: 13.5,
    lineHeight: 20,
    textAlign: 'center',
    marginBottom: 22,
  },
  updateBtn: {
    width: '100%',
    height: 50,
    borderRadius: 16,
    backgroundColor: '#2563EB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    shadowColor: '#2563EB',
    shadowOpacity: 0.45,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  updateBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  laterBtn: {
    marginTop: 14,
    paddingVertical: 6,
    paddingHorizontal: 16,
  },
  laterText: {
    color: 'rgba(148, 163, 184, 0.9)',
    fontSize: 13,
    fontWeight: '600',
  },
});
