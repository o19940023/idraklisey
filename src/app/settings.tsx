import React from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Constants from 'expo-constants';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { RoleSwitcherModal } from '@/components/RoleSwitcherModal';
import { BRAND_COLORS, PORTAL_URLS } from '@/constants/portal';
import { usePortal } from '@/context/PortalContext';

export default function SettingsScreen() {
  const router = useRouter();
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';

  const {
    user,
    menu,
    roleOptions,
    openDrawer,
    navigatePortalTo,
    biometricCapability,
    biometricEnabled,
    toggleBiometricLock,
    performLogout,
  } = usePortal();

  const [roleSheetOpen, setRoleSheetOpen] = React.useState(false);
  const canSwitchRoles =
    roleOptions.length > 1 || (roleOptions.length === 1 && !roleOptions[0].active);

  const cardBg = isDark ? BRAND_COLORS.cardDark : BRAND_COLORS.cardLight;
  const borderCol = isDark ? BRAND_COLORS.borderDark : BRAND_COLORS.borderLight;
  const textPrimary = isDark ? BRAND_COLORS.textPrimaryDark : BRAND_COLORS.textPrimaryLight;
  const textSecondary = isDark ? BRAND_COLORS.textSecondaryDark : BRAND_COLORS.textSecondaryLight;

  const openPortalUrl = (url: string) => {
    Haptics.selectionAsync();
    navigatePortalTo(url);
    router.navigate('/');
  };

  const confirmLogout = () => {
    Alert.alert('Hesabdan çıxış', 'Hesabınızdan çıxış etmək istədiyinizə əminsiniz?', [
      { text: 'Ləğv et', style: 'cancel' },
      {
        text: 'Çıxış et',
        style: 'destructive',
        onPress: () => {
          performLogout();
          router.navigate('/');
        },
      },
    ]);
  };

  return (
    <View style={[styles.root, { backgroundColor: isDark ? BRAND_COLORS.surfaceDark : BRAND_COLORS.surfaceLight }]}>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.topHeader}>
          <Text style={[styles.screenTitle, { color: textPrimary }]}>Ayarlar & Profil</Text>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent}>
          {/* Profile Card */}
          <View style={[styles.card, { backgroundColor: cardBg, borderColor: borderCol }]}>
            <View style={styles.profileRow}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {(user.name || 'İ').trim().charAt(0).toUpperCase()}
                </Text>
              </View>
              <View style={styles.profileMeta}>
                <Text style={[styles.name, { color: textPrimary }]} numberOfLines={1}>
                  {user.name || 'İdrak Liseyi İstifadəçisi'}
                </Text>
                <Text style={[styles.role, { color: textSecondary }]} numberOfLines={2}>
                  {user.role || 'Aktiv sessiya'}
                </Text>
              </View>
            </View>
          </View>

          {/* Role & Guard Switcher (only for multi-role / dual-guard users) */}
          {canSwitchRoles && (
            <>
              <Text style={[styles.sectionLabel, { color: textSecondary }]}>ROL VƏ REJİM KEÇİDİ</Text>
              <View style={[styles.card, { backgroundColor: cardBg, borderColor: borderCol }]}>
                <TouchableOpacity
                  style={styles.settingRow}
                  activeOpacity={0.75}
                  onPress={() => {
                    Haptics.selectionAsync();
                    setRoleSheetOpen(true);
                  }}>
                  <View style={[styles.iconBox, { backgroundColor: 'rgba(37, 99, 235, 0.12)' }]}>
                    <Ionicons name="swap-horizontal" size={20} color={BRAND_COLORS.royal} />
                  </View>
                  <View style={styles.settingMeta}>
                    <Text style={[styles.settingTitle, { color: textPrimary }]}>Rol / Rejim dəyiş</Text>
                    <Text style={[styles.settingSub, { color: textSecondary }]}>
                      Hesabınıza bağlı digər rol və ya rejimə keçid edin
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color={textSecondary} />
                </TouchableOpacity>
              </View>
            </>
          )}

          {/* Security / Biometrics */}
          <Text style={[styles.sectionLabel, { color: textSecondary }]}>TƏHLÜKƏSİZLİK</Text>
          <View style={[styles.card, { backgroundColor: cardBg, borderColor: borderCol }]}>
            <View style={styles.settingRow}>
              <View style={[styles.iconBox, { backgroundColor: 'rgba(37, 99, 235, 0.12)' }]}>
                <Ionicons
                  name={biometricCapability.label.includes('Face') ? 'scan-outline' : 'finger-print-outline'}
                  size={20}
                  color={BRAND_COLORS.royal}
                />
              </View>
              <View style={styles.settingMeta}>
                <Text style={[styles.settingTitle, { color: textPrimary }]}>
                  {biometricCapability.label}
                </Text>
                <Text style={[styles.settingSub, { color: textSecondary }]}>
                  {biometricCapability.available
                    ? 'Tətbiq açıldıqda biometrik kilid və sürətli giriş'
                    : 'Bu cihazda biometrik sensor aktiv deyil'}
                </Text>
              </View>
              <Switch
                disabled={!biometricCapability.available}
                value={biometricEnabled}
                onValueChange={(v) => {
                  Haptics.selectionAsync();
                  toggleBiometricLock(v);
                }}
                trackColor={{ false: '#CBD5E1', true: BRAND_COLORS.royal }}
              />
            </View>
          </View>

          {/* Navigation & Modules */}
          <Text style={[styles.sectionLabel, { color: textSecondary }]}>MODULLAR</Text>
          <View style={[styles.card, { backgroundColor: cardBg, borderColor: borderCol }]}>
            <TouchableOpacity
              style={styles.settingRow}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                openDrawer();
              }}>
              <View style={[styles.iconBox, { backgroundColor: 'rgba(79, 70, 229, 0.12)' }]}>
                <Ionicons name="grid-outline" size={20} color={BRAND_COLORS.indigo} />
              </View>
              <View style={styles.settingMeta}>
                <Text style={[styles.settingTitle, { color: textPrimary }]}>Bütün Modullar (Yan Menyu)</Text>
                <Text style={[styles.settingSub, { color: textSecondary }]}>
                  {menu.length > 0 ? `${menu.length} əsas bölmə icazənizə uyğun aktivdir` : 'İcazənizə uyğun bütün bölmələr'}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={textSecondary} />
            </TouchableOpacity>

            {!(
              (user.role || '').toLowerCase().includes('şagird') ||
              (user.role || '').toLowerCase().includes('sagird') ||
              (user.role || '').toLowerCase().includes('student')
            ) && (
              <>
                <View style={[styles.divider, { backgroundColor: borderCol }]} />

                <TouchableOpacity
                  style={styles.settingRow}
                  onPress={() => openPortalUrl(PORTAL_URLS.profile)}>
                  <View style={[styles.iconBox, { backgroundColor: 'rgba(16, 185, 129, 0.12)' }]}>
                    <Ionicons name="person-outline" size={20} color={BRAND_COLORS.emerald} />
                  </View>
                  <View style={styles.settingMeta}>
                    <Text style={[styles.settingTitle, { color: textPrimary }]}>Şəxsi Kabinet & Profil</Text>
                    <Text style={[styles.settingSub, { color: textSecondary }]}>Məlumatlar və şifrə dəyişikliyi</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color={textSecondary} />
                </TouchableOpacity>
              </>
            )}

            <View style={[styles.divider, { backgroundColor: borderCol }]} />

            <TouchableOpacity
              style={styles.settingRow}
              onPress={() => openPortalUrl(PORTAL_URLS.notifications)}>
              <View style={[styles.iconBox, { backgroundColor: 'rgba(217, 119, 6, 0.12)' }]}>
                <Ionicons name="notifications-outline" size={20} color={BRAND_COLORS.gold} />
              </View>
              <View style={styles.settingMeta}>
                <Text style={[styles.settingTitle, { color: textPrimary }]}>Bildirişlər</Text>
                <Text style={[styles.settingSub, { color: textSecondary }]}>
                  {user.unreadCount > 0 ? `${user.unreadCount} oxunmamış bildiriş` : 'Bütün bildirişlər oxunub'}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={textSecondary} />
            </TouchableOpacity>
          </View>

          {/* Logout */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={confirmLogout}
            style={[styles.logoutBtn, { backgroundColor: cardBg, borderColor: 'rgba(239, 68, 68, 0.25)' }]}>
            <Ionicons name="log-out-outline" size={20} color={BRAND_COLORS.danger} />
            <Text style={styles.logoutText}>Hesabdan çıxış</Text>
          </TouchableOpacity>

          <Text style={[styles.versionText, { color: textSecondary }]}>
            İdrak Liseyi • Versiya {Constants.expoConfig?.version ?? '2.0.0'}
          </Text>
        </ScrollView>
      </SafeAreaView>

      <RoleSwitcherModal
        visible={roleSheetOpen}
        onClose={() => setRoleSheetOpen(false)}
        navigateHomeOnSwitch
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  safe: { flex: 1 },
  topHeader: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 12,
  },
  screenTitle: {
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 110,
  },
  sectionLabel: {
    fontSize: 11.5,
    fontWeight: '800',
    letterSpacing: 0.7,
    marginTop: 18,
    marginBottom: 8,
    marginLeft: 6,
  },
  card: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 14,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: BRAND_COLORS.royal,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
  },
  profileMeta: {
    flex: 1,
  },
  name: {
    fontSize: 17,
    fontWeight: '800',
  },
  role: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 3,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  settingMeta: {
    flex: 1,
    paddingRight: 8,
  },
  settingTitle: {
    fontSize: 14.5,
    fontWeight: '700',
  },
  settingSub: {
    fontSize: 12,
    marginTop: 2,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginVertical: 10,
    marginLeft: 50,
  },
  logoutBtn: {
    marginTop: 22,
    height: 52,
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  logoutText: {
    color: BRAND_COLORS.danger,
    fontSize: 15,
    fontWeight: '800',
  },
  versionText: {
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 18,
  },
});
