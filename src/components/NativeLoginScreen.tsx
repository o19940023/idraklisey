import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { StatusBar } from 'expo-status-bar';
import { GlassView, isLiquidGlassAvailable } from 'expo-glass-effect';
import { BRAND_COLORS } from '@/constants/portal';
import { usePortal } from '@/context/PortalContext';
import { authenticateWithBiometrics, getSavedCredentials } from '@/lib/biometrics';

export function NativeLoginScreen() {
  const {
    loginError,
    submitNativeLogin,
    biometricCapability,
    hasSavedCredentials,
    pendingLoginSubmission,
  } = usePortal();

  const [loginValue, setLoginValue] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [enableBiometric, setEnableBiometric] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [focusedField, setFocusedField] = useState<'login' | 'password' | null>(null);

  const isSubmitting = !!pendingLoginSubmission;
  const useGlass = Platform.OS === 'ios' && isLiquidGlassAvailable();
  const detectedType: 'email' | 'fin' = loginValue.includes('@') ? 'email' : 'fin';

  useEffect(() => {
    (async () => {
      const saved = await getSavedCredentials();
      if (saved) {
        setLoginValue(saved.loginValue);
      }
    })();
  }, []);

  const handleSubmit = () => {
    const trimmed = loginValue.trim();
    if (!trimmed || !password) {
      setLocalError('Zəhmət olmasa giriş məlumatını və şifrəni daxil edin.');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      return;
    }
    setLocalError(null);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    submitNativeLogin(
      { loginType: detectedType, loginValue: trimmed, password },
      biometricCapability.available && enableBiometric
    );
  };

  const handleBiometricQuickLogin = async () => {
    if (!biometricCapability.available) {
      setLocalError('Bu cihazda Face ID / Barmaq izi hələ quraşdırılmayıb.');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      return;
    }
    const saved = await getSavedCredentials();
    if (!saved) {
      setLocalError('İlk dəfə FİN kod və ya E-poçt ilə daxil olun — sonra biometrik giriş aktiv olacaq.');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      return;
    }
    const ok = await authenticateWithBiometrics(`${biometricCapability.label} ilə daxil ol`);
    if (ok) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      submitNativeLogin(saved, true);
    }
  };

  const errorText = localError || loginError;

  const CardBody = (
    <>
      <Text style={[styles.cardHeading, useGlass && { color: '#FFFFFF' }]}>
        Sistemə Giriş
      </Text>
      <Text style={[styles.cardSub, useGlass && { color: 'rgba(255,255,255,0.75)' }]}>
        Şəxsi istifadəçi məlumatlarınızla portala daxil olun.
      </Text>

      {errorText && (
        <View style={styles.errorBox}>
          <Ionicons name="alert-circle" size={18} color={BRAND_COLORS.danger} />
          <Text style={styles.errorText}>{errorText}</Text>
        </View>
      )}

      {/* Unified Login Field matching Flutter design */}
      <View style={styles.labelRow}>
        <Text style={[styles.label, useGlass && { color: '#E2E8F0' }]}>
          E-poçt, FİN, İstifadəçi Adı və ya İdrak Kodu
        </Text>
        {loginValue.trim().length > 0 && (
          <View style={styles.typeChip}>
            <Text style={styles.typeChipText}>
              {detectedType === 'email' ? 'E-POÇT' : 'FİN'}
            </Text>
          </View>
        )}
      </View>
      <View style={[styles.inputWrap, focusedField === 'login' && styles.inputWrapFocused]}>
        <View style={[styles.inputIconBox, focusedField === 'login' && styles.inputIconBoxFocused]}>
          <Ionicons name="person-outline" size={17} color={focusedField === 'login' ? '#FFFFFF' : '#2563EB'} />
        </View>
        <TextInput
          value={loginValue}
          onFocus={() => setFocusedField('login')}
          onBlur={() => setFocusedField(null)}
          onChangeText={(t) => {
            setLoginValue(t);
            if (localError) setLocalError(null);
          }}
          placeholder="Məs: ad.soyad@idrak.edu.az və ya 5AB12CD"
          placeholderTextColor="#94A3B8"
          autoCapitalize="none"
          keyboardType="email-address"
          autoCorrect={false}
          style={styles.input}
        />
        {loginValue.length > 0 && (
          <TouchableOpacity onPress={() => setLoginValue('')} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Ionicons name="close-circle" size={18} color="#94A3B8" />
          </TouchableOpacity>
        )}
      </View>

      {/* Password Field */}
      <Text style={[styles.label, useGlass && { color: '#E2E8F0' }]}>Şifrə</Text>
      <View style={[styles.inputWrap, focusedField === 'password' && styles.inputWrapFocused]}>
        <View style={[styles.inputIconBox, focusedField === 'password' && styles.inputIconBoxFocused]}>
          <Ionicons name="lock-closed-outline" size={17} color={focusedField === 'password' ? '#FFFFFF' : '#2563EB'} />
        </View>
        <TextInput
          value={password}
          onFocus={() => setFocusedField('password')}
          onBlur={() => setFocusedField(null)}
          onChangeText={(t) => {
            setPassword(t);
            if (localError) setLocalError(null);
          }}
          placeholder="Şifrənizi daxil edin"
          placeholderTextColor="#94A3B8"
          secureTextEntry={!showPassword}
          autoCapitalize="none"
          style={styles.input}
          onSubmitEditing={handleSubmit}
        />
        <TouchableOpacity onPress={() => setShowPassword((v) => !v)} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Ionicons
            name={showPassword ? 'eye-off-outline' : 'eye-outline'}
            size={20}
            color="#64748B"
          />
        </TouchableOpacity>
      </View>

      {/* Save Biometrics Switch */}
      {biometricCapability.available && (
        <View style={styles.bioToggleRow}>
          <View style={styles.bioToggleLabelWrap}>
            <Ionicons
              name={biometricCapability.label.includes('Face') ? 'scan-outline' : 'finger-print-outline'}
              size={18}
              color={useGlass ? '#60A5FA' : BRAND_COLORS.royal}
            />
            <Text style={[styles.bioToggleText, useGlass && { color: '#E2E8F0' }]}>
              {biometricCapability.label} ilə yadda saxla
            </Text>
          </View>
          <Switch
            value={enableBiometric}
            onValueChange={setEnableBiometric}
            trackColor={{ false: '#CBD5E1', true: BRAND_COLORS.royal }}
          />
        </View>
      )}

      {/* Primary CTA Button */}
      <TouchableOpacity
        activeOpacity={0.88}
        disabled={isSubmitting}
        onPress={handleSubmit}
        style={[styles.submitBtn, isSubmitting && { opacity: 0.7 }]}>
        <View style={styles.submitGloss} />
        {isSubmitting ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <>
            <Text style={styles.submitText}>Daxil Ol</Text>
            <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
          </>
        )}
      </TouchableOpacity>

      {/* Biometric Button matching Flutter screenshot */}
      <TouchableOpacity
        activeOpacity={0.8}
        disabled={isSubmitting}
        onPress={handleBiometricQuickLogin}
        style={[
          styles.bioQuickBtn,
          useGlass && {
            backgroundColor: 'rgba(255,255,255,0.14)',
            borderColor: 'rgba(255,255,255,0.28)',
          },
          !hasSavedCredentials && !biometricCapability.available && { opacity: 0.65 },
        ]}>
        <Ionicons
          name={biometricCapability.label.includes('Face') ? 'scan' : 'finger-print'}
          size={20}
          color={useGlass ? '#FFFFFF' : BRAND_COLORS.royal}
        />
        <Text style={[styles.bioQuickText, useGlass && { color: '#FFFFFF' }]}>
          Face ID / Barmaq izi ilə daxil ol
        </Text>
      </TouchableOpacity>
    </>
  );

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      {/* Subtle architectural photo + cosmic navy glow */}
      <Image
        source={require('../../assets/images/idrak_school_bg.jpg')}
        style={styles.bgPhoto}
        resizeMode="cover"
      />
      <View style={styles.bgScrim} />
      <View style={styles.glowOrbTop} pointerEvents="none" />
      <View style={styles.glowOrbBottom} pointerEvents="none" />

      <SafeAreaView style={styles.safe}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}>
            {/* Top Brand Identity */}
            <View style={styles.brandHeader}>
              <View style={styles.logoCrest}>
                <Image
                  source={require('../../assets/images/idrak-logo.png')}
                  style={styles.logo}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.brandTitle}>İDRAK LİSEYİ</Text>
              <Text style={styles.brandTagline}>BİLİK VƏ ŞƏXSİYYƏT MƏKTƏBİ</Text>
              <View style={styles.portalPill}>
                <View style={styles.liveGreenDot} />
                <Text style={styles.portalPillText}>VAHİD ELEKTRON TƏHSİL PORTALI</Text>
              </View>
            </View>

            {/* Login Card (Real Liquid Glass on iOS 26+, Frosted White on Android) */}
            {useGlass ? (
              <GlassView
                glassEffectStyle="regular"
                colorScheme="dark"
                style={styles.glassCard}>
                {CardBody}
              </GlassView>
            ) : (
              <View style={styles.whiteCard}>{CardBody}</View>
            )}

            {/* Footer SSL Badge */}
            <View style={styles.sslPill}>
              <Ionicons name="shield-checkmark" size={15} color="#FBBF24" />
              <Text style={styles.sslText}>
                256-Bit SSL Təhlükəsiz Şifrələmə • İdrak Liseyi
              </Text>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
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
    zIndex: 50,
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
    backgroundColor: 'rgba(5, 11, 29, 0.80)',
  },
  glowOrbTop: {
    position: 'absolute',
    top: -110,
    right: -90,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: 'rgba(37, 99, 235, 0.28)',
  },
  glowOrbBottom: {
    position: 'absolute',
    bottom: -100,
    left: -90,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: 'rgba(16, 185, 129, 0.16)',
  },
  safe: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  brandHeader: {
    alignItems: 'center',
    marginBottom: 22,
  },
  logoCrest: {
    width: 78,
    height: 78,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    borderWidth: 2,
    borderColor: 'rgba(251, 191, 36, 0.55)',
    shadowColor: '#2563EB',
    shadowOpacity: 0.45,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 12,
  },
  logo: {
    width: 56,
    height: 56,
  },
  brandTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 2.2,
  },
  brandTagline: {
    color: '#FCD34D',
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 1.6,
    marginTop: 5,
  },
  portalPill: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.18)',
  },
  liveGreenDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#34D399',
  },
  portalPillText: {
    color: '#E2E8F0',
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 1.0,
  },
  whiteCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    padding: 22,
    shadowColor: '#000000',
    shadowOpacity: 0.28,
    shadowRadius: 24,
    elevation: 10,
  },
  glassCard: {
    borderRadius: 28,
    padding: 22,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  cardHeading: {
    fontSize: 22,
    fontWeight: '900',
    color: '#0F172A',
    letterSpacing: -0.4,
  },
  cardSub: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 4,
    marginBottom: 18,
    lineHeight: 18,
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    padding: 11,
    borderRadius: 12,
    marginBottom: 14,
  },
  errorText: {
    flex: 1,
    color: BRAND_COLORS.danger,
    fontSize: 12.5,
    fontWeight: '600',
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },
  label: {
    flex: 1,
    fontSize: 12,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 7,
  },
  typeChip: {
    backgroundColor: 'rgba(37, 99, 235, 0.12)',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
    marginBottom: 7,
  },
  typeChipText: {
    color: '#2563EB',
    fontSize: 9.5,
    fontWeight: '900',
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    paddingHorizontal: 10,
    height: 54,
    gap: 10,
    marginBottom: 15,
  },
  inputWrapFocused: {
    borderColor: '#2563EB',
    backgroundColor: '#FFFFFF',
    shadowColor: '#2563EB',
    shadowOpacity: 0.16,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  inputIconBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputIconBoxFocused: {
    backgroundColor: '#2563EB',
  },
  input: {
    flex: 1,
    fontSize: 14.5,
    fontWeight: '600',
    color: '#0F172A',
  },
  bioToggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  bioToggleLabelWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bioToggleText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
  },
  submitBtn: {
    height: 52,
    borderRadius: 16,
    backgroundColor: '#2563EB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    overflow: 'hidden',
    marginTop: 4,
    shadowColor: '#2563EB',
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },
  submitGloss: {
    position: 'absolute',
    top: 0,
    right: 0,
    left: 0,
    height: '48%',
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
  },
  submitText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  bioQuickBtn: {
    marginTop: 12,
    height: 48,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  bioQuickText: {
    color: '#0F172A',
    fontSize: 13.5,
    fontWeight: '700',
  },
  sslPill: {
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
  sslText: {
    color: 'rgba(255, 255, 255, 0.65)',
    fontSize: 11,
    fontWeight: '600',
  },
});
