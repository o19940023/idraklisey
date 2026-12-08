import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { StatusBar } from 'expo-status-bar';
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
  const [localError, setLocalError] = useState<string | null>(null);
  const [focusedField, setFocusedField] = useState<'login' | 'password' | null>(null);

  const isSubmitting = !!pendingLoginSubmission;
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
      setLocalError('Zəhmət olmasa FİN kod / e-poçt və şifrənizi daxil edin.');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      return;
    }
    setLocalError(null);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    submitNativeLogin(
      { loginType: detectedType, loginValue: trimmed, password },
      biometricCapability.available
    );
  };

  const handleBiometricQuickLogin = async () => {
    if (!biometricCapability.available) {
      setLocalError('Bu cihazda biometrik giriş aktiv deyil.');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      return;
    }
    const saved = await getSavedCredentials();
    if (!saved) {
      setLocalError('Biometrik giriş üçün əvvəlcə bir dəfə şifrə ilə daxil olun.');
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

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      {/* Top Architectural Hero */}
      <View style={styles.heroWrap}>
        <Image
          source={require('../../assets/images/idrak_school_bg.jpg')}
          style={styles.heroPhoto}
          resizeMode="cover"
        />
        <View style={styles.heroOverlay} />
        <SafeAreaView edges={['top']} style={styles.heroContent}>
          <View style={styles.logoCard}>
            <Image
              source={require('../../assets/images/idrak-logo.png')}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.heroTitle}>İdrak Liseyi</Text>
          <Text style={styles.heroSub}>Elektron Təhsil Portalı</Text>
        </SafeAreaView>
      </View>

      {/* Clean Minimal White Bottom Sheet */}
      <KeyboardAvoidingView
        style={styles.sheetOuter}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView
          style={styles.sheet}
          contentContainerStyle={styles.sheetContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <Text style={styles.heading}>Daxil ol</Text>
          <Text style={styles.subheading}>
            Hesabınıza keçid etmək üçün məlumatlarınızı daxil edin
          </Text>

          {errorText && (
            <View style={styles.errorBox}>
              <Ionicons name="alert-circle" size={18} color={BRAND_COLORS.danger} />
              <Text style={styles.errorText}>{errorText}</Text>
            </View>
          )}

          {/* Login Input */}
          <View style={styles.fieldGroup}>
            <View style={styles.labelRow}>
              <Text style={styles.label}>FİN kod və ya E-poçt</Text>
              {loginValue.trim().length > 0 && (
                <Text style={styles.modeTag}>
                  {detectedType === 'email' ? 'E-poçt' : 'FİN'}
                </Text>
              )}
            </View>
            <View style={[styles.inputBox, focusedField === 'login' && styles.inputBoxFocused]}>
              <Ionicons
                name="person-outline"
                size={19}
                color={focusedField === 'login' ? '#1D4ED8' : '#94A3B8'}
              />
              <TextInput
                value={loginValue}
                onFocus={() => setFocusedField('login')}
                onBlur={() => setFocusedField(null)}
                onChangeText={(t) => {
                  setLoginValue(t);
                  if (localError) setLocalError(null);
                }}
                placeholder="ad.soyad@idrak.edu.az və ya 5AB12CD"
                placeholderTextColor="#94A3B8"
                autoCapitalize="none"
                keyboardType="email-address"
                autoCorrect={false}
                style={styles.input}
              />
              {loginValue.length > 0 && (
                <TouchableOpacity
                  onPress={() => setLoginValue('')}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                  <Ionicons name="close-circle" size={18} color="#CBD5E1" />
                </TouchableOpacity>
              )}
            </View>
          </View>

          {/* Password Input */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Şifrə</Text>
            <View style={[styles.inputBox, focusedField === 'password' && styles.inputBoxFocused]}>
              <Ionicons
                name="lock-closed-outline"
                size={19}
                color={focusedField === 'password' ? '#1D4ED8' : '#94A3B8'}
              />
              <TextInput
                value={password}
                onFocus={() => setFocusedField('password')}
                onBlur={() => setFocusedField(null)}
                onChangeText={(t) => {
                  setPassword(t);
                  if (localError) setLocalError(null);
                }}
                placeholder="••••••••"
                placeholderTextColor="#94A3B8"
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                style={styles.input}
                onSubmitEditing={handleSubmit}
              />
              <TouchableOpacity
                onPress={() => setShowPassword((v) => !v)}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                <Ionicons
                  name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                  size={20}
                  color="#94A3B8"
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Primary Button */}
          <TouchableOpacity
            activeOpacity={0.86}
            disabled={isSubmitting}
            onPress={handleSubmit}
            style={[styles.primaryBtn, isSubmitting && { opacity: 0.7 }]}>
            {isSubmitting ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.primaryBtnText}>Daxil Ol</Text>
            )}
          </TouchableOpacity>

          {/* Subtle Biometric Quick Action */}
          {biometricCapability.available && hasSavedCredentials && (
            <TouchableOpacity
              activeOpacity={0.75}
              disabled={isSubmitting}
              onPress={handleBiometricQuickLogin}
              style={styles.bioBtn}>
              <Ionicons
                name={biometricCapability.label.includes('Face') ? 'scan-outline' : 'finger-print-outline'}
                size={20}
                color="#1D4ED8"
              />
              <Text style={styles.bioBtnText}>{biometricCapability.label} ilə daxil ol</Text>
            </TouchableOpacity>
          )}

          <Text style={styles.footerText}>© İdrak Liseyi • Təhlükəsiz giriş</Text>
        </ScrollView>
      </KeyboardAvoidingView>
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
    backgroundColor: '#0A1633',
  },
  heroWrap: {
    height: '36%',
    minHeight: 230,
    maxHeight: 310,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  heroPhoto: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    width: '100%',
    height: '100%',
    opacity: 0.34,
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(8, 19, 48, 0.74)',
  },
  heroContent: {
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 14,
  },
  logoCard: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 10,
  },
  logo: {
    width: 50,
    height: 50,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  heroSub: {
    color: 'rgba(226, 232, 240, 0.82)',
    fontSize: 13.5,
    fontWeight: '500',
    marginTop: 4,
  },
  sheetOuter: {
    flex: 1,
    marginTop: -26,
  },
  sheet: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  sheetContent: {
    paddingHorizontal: 24,
    paddingTop: 30,
    paddingBottom: 34,
  },
  heading: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.4,
  },
  subheading: {
    fontSize: 13.5,
    color: '#64748B',
    marginTop: 5,
    marginBottom: 24,
    lineHeight: 19,
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
    paddingHorizontal: 13,
    paddingVertical: 11,
    borderRadius: 13,
    marginBottom: 18,
  },
  errorText: {
    flex: 1,
    color: '#DC2626',
    fontSize: 13,
    fontWeight: '600',
  },
  fieldGroup: {
    marginBottom: 18,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: '#334155',
    marginBottom: 8,
  },
  modeTag: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1D4ED8',
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    overflow: 'hidden',
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 54,
    borderRadius: 14,
    backgroundColor: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    paddingHorizontal: 14,
    gap: 11,
  },
  inputBoxFocused: {
    borderColor: '#1D4ED8',
    backgroundColor: '#FFFFFF',
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    color: '#0F172A',
  },
  primaryBtn: {
    height: 54,
    borderRadius: 15,
    backgroundColor: '#1D4ED8',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    shadowColor: '#1D4ED8',
    shadowOpacity: 0.28,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  bioBtn: {
    marginTop: 14,
    height: 50,
    borderRadius: 14,
    backgroundColor: '#EFF6FF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  bioBtnText: {
    color: '#1D4ED8',
    fontSize: 14.5,
    fontWeight: '700',
  },
  footerText: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '500',
    marginTop: 28,
  },
});
