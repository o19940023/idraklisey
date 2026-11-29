import React, { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { StatusBar } from 'expo-status-bar';
import { GlassView, isLiquidGlassAvailable } from 'expo-glass-effect';
import { PORTAL_URLS } from '@/constants/portal';
import { usePortal } from '@/context/PortalContext';

export function NativeNoRoleScreen() {
  const { noRoleState, user, navigatePortalTo, performLogout } = usePortal();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const useGlass = Platform.OS === 'ios' && isLiquidGlassAvailable();
  const title = noRoleState?.title || 'Sizin İcazəniz Yoxdur';
  const message =
    noRoleState?.message ||
    'Hesabınıza heç bir səlahiyyət və ya rol təyin edilməyib. Zəhmət olmasa sistem administratoru ilə əlaqə saxlayın.';

  const handleLogout = async () => {
    setIsLoggingOut(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await performLogout();
    if (noRoleState?.logoutUrl && noRoleState.logoutUrl !== PORTAL_URLS.logout) {
      navigatePortalTo(noRoleState.logoutUrl);
    }
    setTimeout(() => setIsLoggingOut(false), 3000);
  };

  const handleRetryCheck = () => {
    setIsRefreshing(true);
    Haptics.selectionAsync();
    navigatePortalTo(`${PORTAL_URLS.dashboard}?refresh=${Date.now()}`);
    setTimeout(() => setIsRefreshing(false), 2500);
  };

  const CardBody = (
    <>
      {/* Lock Icon Halo */}
      <View style={styles.iconOuterRing}>
        <View style={styles.iconInnerCircle}>
          <Ionicons name="shield-half" size={34} color="#F43F5E" />
          <View style={styles.lockBadge}>
            <Ionicons name="lock-closed" size={13} color="#FFFFFF" />
          </View>
        </View>
      </View>

      <Text style={[styles.title, useGlass && { color: '#FFFFFF' }]}>{title}</Text>

      {!!user.name && (
        <View
          style={[
            styles.accountChip,
            useGlass && {
              backgroundColor: 'rgba(255,255,255,0.12)',
              borderColor: 'rgba(255,255,255,0.2)',
            },
          ]}>
          <Ionicons
            name="person-circle-outline"
            size={15}
            color={useGlass ? '#93C5FD' : '#2563EB'}
          />
          <Text
            numberOfLines={1}
            style={[styles.accountChipText, useGlass && { color: '#E2E8F0' }]}>
            {user.name}
          </Text>
        </View>
      )}

      <Text style={[styles.message, useGlass && { color: 'rgba(255,255,255,0.8)' }]}>
        {message}
      </Text>

      {/* Helpful instruction card */}
      <View
        style={[
          styles.infoBox,
          useGlass && {
            backgroundColor: 'rgba(59, 130, 246, 0.16)',
            borderColor: 'rgba(147, 197, 253, 0.28)',
          },
        ]}>
        <Ionicons
          name="information-circle"
          size={18}
          color={useGlass ? '#93C5FD' : '#2563EB'}
        />
        <Text style={[styles.infoText, useGlass && { color: '#DBEAFE' }]}>
          İcazə və ya rol təyin edildikdən sonra aşağıdakı düymə ilə yoxlaya və ya başqa hesabla daxil ola bilərsiniz.
        </Text>
      </View>

      {/* Primary Logout CTA */}
      <TouchableOpacity
        activeOpacity={0.88}
        disabled={isLoggingOut || isRefreshing}
        onPress={handleLogout}
        style={[styles.logoutBtn, (isLoggingOut || isRefreshing) && { opacity: 0.7 }]}>
        <View style={styles.btnGloss} />
        {isLoggingOut ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <>
            <Ionicons name="log-out-outline" size={19} color="#FFFFFF" />
            <Text style={styles.logoutBtnText}>Çıxış Et</Text>
          </>
        )}
      </TouchableOpacity>

      {/* Secondary Refresh Access CTA */}
      <TouchableOpacity
        activeOpacity={0.8}
        disabled={isLoggingOut || isRefreshing}
        onPress={handleRetryCheck}
        style={[
          styles.retryBtn,
          useGlass && {
            backgroundColor: 'rgba(255,255,255,0.12)',
            borderColor: 'rgba(255,255,255,0.24)',
          },
        ]}>
        {isRefreshing ? (
          <ActivityIndicator size="small" color={useGlass ? '#FFFFFF' : '#2563EB'} />
        ) : (
          <>
            <Ionicons
              name="refresh-outline"
              size={18}
              color={useGlass ? '#FFFFFF' : '#2563EB'}
            />
            <Text style={[styles.retryBtnText, useGlass && { color: '#FFFFFF' }]}>
              Səlahiyyəti Yenidən Yoxla
            </Text>
          </>
        )}
      </TouchableOpacity>
    </>
  );

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <Image
        source={require('../../assets/images/idrak_school_bg.jpg')}
        style={styles.bgPhoto}
        resizeMode="cover"
      />
      <View style={styles.bgScrim} />

      <SafeAreaView style={styles.safe}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          <View style={styles.brandHeader}>
            <Image
              source={require('../../assets/images/idrak-logo.png')}
              style={styles.logo}
              resizeMode="contain"
            />
            <Text style={styles.brandTitle}>İDRAK LİSEYİ</Text>
            <View style={styles.statusPill}>
              <View style={styles.statusDot} />
              <Text style={styles.statusPillText}>GİRİŞ MƏHDUDİYYƏTİ</Text>
            </View>
          </View>

          {useGlass ? (
            <GlassView
              glassEffectStyle="regular"
              colorScheme="dark"
              isInteractive
              style={styles.glassCard}>
              {CardBody}
            </GlassView>
          ) : (
            <View style={styles.whiteCard}>{CardBody}</View>
          )}

          <View style={styles.footerPill}>
            <Ionicons name="shield-checkmark" size={14} color="#FBBF24" />
            <Text style={styles.footerText}>
              İdrak Elektron Portalı • Təhlükəsizlik Sistemi
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    zIndex: 45,
    backgroundColor: '#060D1F',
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
    backgroundColor: 'rgba(6, 15, 39, 0.86)',
  },
  safe: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 22,
    paddingVertical: 24,
  },
  brandHeader: {
    alignItems: 'center',
    marginBottom: 22,
  },
  logo: {
    width: 54,
    height: 54,
    marginBottom: 10,
  },
  brandTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '900',
    letterSpacing: 1.6,
  },
  statusPill: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 20,
    backgroundColor: 'rgba(244, 63, 94, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(244, 63, 94, 0.35)',
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FB7185',
  },
  statusPillText: {
    color: '#FDA4AF',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.1,
  },
  whiteCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOpacity: 0.3,
    shadowRadius: 24,
    elevation: 12,
  },
  glassCard: {
    borderRadius: 28,
    padding: 24,
    alignItems: 'center',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  iconOuterRing: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: 'rgba(244, 63, 94, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  iconInnerCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: 'rgba(244, 63, 94, 0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockBadge: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#F43F5E',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  title: {
    fontSize: 21,
    fontWeight: '900',
    color: '#0F172A',
    textAlign: 'center',
    letterSpacing: -0.3,
  },
  accountChip: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#DBEAFE',
    maxWidth: '100%',
  },
  accountChipText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#1E40AF',
  },
  message: {
    marginTop: 12,
    fontSize: 14,
    lineHeight: 21,
    color: '#475569',
    textAlign: 'center',
  },
  infoBox: {
    marginTop: 18,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 9,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    padding: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 17,
    color: '#475569',
    fontWeight: '500',
  },
  logoutBtn: {
    marginTop: 20,
    width: '100%',
    height: 52,
    borderRadius: 16,
    backgroundColor: '#EF4444',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    overflow: 'hidden',
    shadowColor: '#EF4444',
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },
  btnGloss: {
    position: 'absolute',
    top: 0,
    right: 0,
    left: 0,
    height: '46%',
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
  },
  logoutBtnText: {
    color: '#FFFFFF',
    fontSize: 15.5,
    fontWeight: '800',
  },
  retryBtn: {
    marginTop: 11,
    width: '100%',
    height: 48,
    borderRadius: 15,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  retryBtnText: {
    color: '#2563EB',
    fontSize: 13.5,
    fontWeight: '700',
  },
  footerPill: {
    alignSelf: 'center',
    marginTop: 22,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  footerText: {
    color: 'rgba(255, 255, 255, 0.65)',
    fontSize: 11,
    fontWeight: '600',
  },
});
