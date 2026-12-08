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

  const [loginMode, setLoginMode] = useState<'fin' | 'email'>('fin');
  const [loginValue, setLoginValue] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [focused, setFocused] = useState<'login' | 'password' | null>(null);

  const isSubmitting = !!pendingLoginSubmission;
  const effectiveType: 'email' | 'fin' = loginValue.includes('@') ? 'email' : loginMode;

  useEffect(() => {
    (async () => {
      const saved = await getSavedCredentials();
      if (saved) {
        setLoginValue(saved.loginValue);
        setLoginMode(saved.loginValue.includes('@') ? 'email' : 'fin');
      }
    })();
  }, []);

  const handleSubmit = () => {
    const trimmed = loginValue.trim();
    if (!trimmed || !password) {
      setLocalError('Zəhmət olmasa giriş məlumatını və şifrənizi daxil edin.');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      return;
    }
    setLocalError(null);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    submitNativeLogin(
      { loginType: effectiveType, loginValue: trimmed, password },
      biometricCapability.available
    );
  };

  const handleBiometric = async () => {
    const saved = await getSavedCredentials();
    if (!saved) {
      setLocalError('Biometrik giriş üçün əvvəlcə şifrə ilə daxil olun.');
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
  const isFace = biometricCapability.label.includes('Face');

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      {/* Top Bright Architectural School Header */}
      <View style={styles.heroWrap}>
        <Image
          source={require('../../assets/images/idrak_school_bg.jpg')}
          style={styles.heroPhoto}
          resizeMode="cover"
        />
        <View style={styles.heroTintTop} />
        <View style={styles.heroTintBottom} />

        <SafeAreaView edges={['top']} style={styles.heroInner}>
          <View style={styles.yearBadge}>
            <View style={styles.yearDot} />
            <Text style={styles.yearBadgeText}>2026–2027 Tədris İli</Text>
          </View>

          <View style={styles.brandRow}>
            <View style={styles.logoFrame}>
              <Image
                source={require('../../assets/images/idrak-logo.png')}
                style={styles.logo}
                resizeMode="contain"
              />
            </View>
            <View style={styles.brandTextWrap}>
              <Text style={styles.brandName}>İDRAK LİSEYİ</Text>
              <Text style={styles.brandSub}>Vahid Elektron Təhsil Portalı</Text>
            </View>
          </View>
        </SafeAreaView>
      </View>

      {/* Clean Light Canvas + Elevated Login Card */}
      <KeyboardAvoidingView
        style={styles.bodyWrap}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Xoş gəldiniz</Text>
              <Text style={styles.cardSub}>
                Davam etmək üçün hesab məlumatlarınızı daxil edin
              </Text>
            </View>

            {/* Segmented Login Mode Switch */}
            <View style={styles.segTrack}>
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => {
                  Haptics.selectionAsync().catch(() => {});
                  setLoginMode('fin');
                }}
                style={[styles.segBtn, loginMode === 'fin' && styles.segBtnActive]}>
                <Ionicons
                  name="card-outline"
                  size={15}
                  color={loginMode === 'fin' ? '#1D4ED8' : '#64748B'}
                />
                <Text style={[styles.segText, loginMode === 'fin' && styles.segTextActive]}>
                  FİN Kod
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => {
                  Haptics.selectionAsync().catch(() => {});
                  setLoginMode('email');
                }}
                style={[styles.segBtn, loginMode === 'email' && styles.segBtnActive]}>
                <Ionicons
                  name="mail-outline"
                  size={15}
                  color={loginMode === 'email' ? '#1D4ED8' : '#64748B'}
                />
                <Text style={[styles.segText, loginMode === 'email' && styles.segTextActive]}>
                  E-poçt
                </Text>
              </TouchableOpacity>
            </View>

            {errorText ? (
              <View style={styles.errorBox}>
                <Ionicons name="alert-circle" size={18} color="#DC2626" />
                <Text style={styles.errorText}>{errorText}</Text>
              </View>
            ) : null}

            {/* Login Field */}
            <Text style={styles.label}>
              {loginMode === 'email' ? 'Korporativ və ya şəxsi e-poçt' : 'FİN kod və ya istifadəçi kodu'}
            </Text>
            <View style={[styles.inputBox, focused === 'login' && styles.inputBoxFocused]}>
              <Ionicons
                name={loginMode === 'email' ? 'mail-outline' : 'person-outline'}
                size={18}
                color={focused === 'login' ? '#2563EB' : '#94A3B8'}
              />
              <TextInput
                value={loginValue}
                onFocus={() => setFocused('login')}
                onBlur={() => setFocused(null)}
                onChangeText={(t) => {
                  setLoginValue(t);
                  if (t.includes('@') && loginMode !== 'email') setLoginMode('email');
                  if (localError) setLocalError(null);
                }}
                placeholder={loginMode === 'email' ? 'ad.soyad@idrak.edu.az' : 'Məs: 5AB12CD'}
                placeholderTextColor="#94A3B8"
                autoCapitalize={loginMode === 'fin' ? 'characters' : 'none'}
                keyboardType={loginMode === 'email' ? 'email-address' : 'default'}
                autoCorrect={false}
                returnKeyType="next"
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

            {/* Password Field */}
            <Text style={styles.label}>Şifrə</Text>
            <View style={[styles.inputBox, focused === 'password' && styles.inputBoxFocused]}>
              <Ionicons
                name="lock-closed-outline"
                size={18}
                color={focused === 'password' ? '#2563EB' : '#94A3B8'}
              />
              <TextInput
                value={password}
                onFocus={() => setFocused('password')}
                onBlur={() => setFocused(null)}
                onChangeText={(t) => {
                  setPassword(t);
                  if (localError) setLocalError(null);
                }}
                placeholder="Şifrənizi daxil edin"
                placeholderTextColor="#94A3B8"
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                returnKeyType="go"
                onSubmitEditing={handleSubmit}
                style={styles.input}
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

            {/* Primary CTA */}
            <TouchableOpacity
              activeOpacity={0.88}
              disabled={isSubmitting}
              onPress={handleSubmit}
              style={[styles.submitBtn, isSubmitting && { opacity: 0.72 }]}>
              {isSubmitting ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <>
                  <Text style={styles.submitText}>Portala Daxil Ol</Text>
                  <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
                </>
              )}
            </TouchableOpacity>

            {/* Biometric Button */}
            {biometricCapability.available && hasSavedCredentials ? (
              <TouchableOpacity
                activeOpacity={0.8}
                disabled={isSubmitting}
                onPress={handleBiometric}
                style={styles.bioBtn}>
                <Ionicons
                  name={isFace ? 'scan-outline' : 'finger-print-outline'}
                  size={19}
                  color="#1D4ED8"
                />
                <Text style={styles.bioText}>{biometricCapability.label} ilə sürətli giriş</Text>
              </TouchableOpacity>
            ) : null}
          </View>

          {/* Role Coverage & Trust Footer */}
          <View style={styles.roleStrip}>
            <View style={styles.roleChip}>
              <Ionicons name="people-outline" size={13} color="#2563EB" />
              <Text style={styles.roleChipText}>Valideyn</Text>
            </View>
            <View style={styles.roleChip}>
              <Ionicons name="school-outline" size={13} color="#2563EB" />
              <Text style={styles.roleChipText}>Şagird</Text>
            </View>
            <View style={styles.roleChip}>
              <Ionicons name="briefcase-outline" size={13} color="#2563EB" />
              <Text style={styles.roleChipText}>Müəllim & Heyət</Text>
            </View>
          </View>

          <View style={styles.footerRow}>
            <Ionicons name="shield-checkmark" size={14} color="#10B981" />
            <Text style={styles.footerText}>
              İdrak Liseyi • Təhlükəsiz şifrələnmiş bağlantı
            </Text>
          </View>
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
    backgroundColor: '#F4F7FC',
  },
  heroWrap: {
    height: 245,
    backgroundColor: '#0C235A',
    position: 'relative',
    overflow: 'hidden',
    borderBottomLeftRadius: 34,
    borderBottomRightRadius: 34,
  },
  heroPhoto: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    width: '100%',
    height: '100%',
    opacity: 0.52,
  },
  heroTintTop: {
    position: 'absolute',
    top: 0,
    right: 0,
    left: 0,
    height: '55%',
    backgroundColor: 'rgba(8, 22, 58, 0.62)',
  },
  heroTintBottom: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    left: 0,
    height: '65%',
    backgroundColor: 'rgba(13, 38, 98, 0.72)',
  },
  heroInner: {
    flex: 1,
    paddingHorizontal: 22,
    paddingTop: 10,
    paddingBottom: 42,
    justifyContent: 'space-between',
  },
  yearBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.24)',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  yearDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#34D399',
  },
  yearBadgeText: {
    color: '#F8FAFC',
    fontSize: 11.5,
    fontWeight: '700',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  logoFrame: {
    width: 62,
    height: 62,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(251, 191, 36, 0.65)',
    shadowColor: '#000',
    shadowOpacity: 0.24,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
  },
  logo: {
    width: 44,
    height: 44,
  },
  brandTextWrap: {
    flex: 1,
  },
  brandName: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 1.0,
  },
  brandSub: {
    color: '#DBEAFE',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 2,
  },
  bodyWrap: {
    flex: 1,
    marginTop: -30,
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingBottom: 30,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 26,
    padding: 22,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#0F172A',
    shadowOpacity: 0.08,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
  cardHeader: {
    marginBottom: 18,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.4,
  },
  cardSub: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 4,
    lineHeight: 18,
  },
  segTrack: {
    flexDirection: 'row',
    backgroundColor: '#F1F5F9',
    borderRadius: 14,
    padding: 4,
    marginBottom: 18,
    gap: 4,
  },
  segBtn: {
    flex: 1,
    height: 38,
    borderRadius: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  segBtnActive: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#0F172A',
    shadowOpacity: 0.07,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  segText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#64748B',
  },
  segTextActive: {
    color: '#1D4ED8',
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 14,
  },
  errorText: {
    flex: 1,
    color: '#DC2626',
    fontSize: 12.5,
    fontWeight: '600',
  },
  label: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#334155',
    marginBottom: 7,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    borderRadius: 14,
    backgroundColor: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    paddingHorizontal: 14,
    gap: 10,
    marginBottom: 15,
  },
  inputBoxFocused: {
    borderColor: '#2563EB',
    backgroundColor: '#FFFFFF',
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: '#0F172A',
  },
  submitBtn: {
    height: 52,
    borderRadius: 15,
    backgroundColor: '#2563EB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 6,
    shadowColor: '#2563EB',
    shadowOpacity: 0.30,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  submitText: {
    color: '#FFFFFF',
    fontSize: 15.5,
    fontWeight: '800',
  },
  bioBtn: {
    marginTop: 12,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  bioText: {
    color: '#1D4ED8',
    fontSize: 13.5,
    fontWeight: '700',
  },
  roleStrip: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 20,
  },
  roleChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  roleChipText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#475569',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 14,
  },
  footerText: {
    fontSize: 11.5,
    color: '#64748B',
    fontWeight: '600',
  },
});
