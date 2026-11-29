import React from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import { BRAND_COLORS, RoleSwitchOption } from '@/constants/portal';
import { usePortal } from '@/context/PortalContext';

interface RoleSwitcherModalProps {
  visible: boolean;
  onClose: () => void;
  navigateHomeOnSwitch?: boolean;
}

function getInitials(name: string): string {
  const parts = (name || 'İ L').trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return (parts[0]?.slice(0, 2) || 'İL').toUpperCase();
}

function getGuardMeta(opt: RoleSwitchOption): {
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  accent: string;
  softBg: string;
} {
  const v = (opt.value || '').toLowerCase();
  const l = (opt.label || '').toLowerCase();
  if (v === 'parent' || l.includes('valideyn')) {
    return {
      title: 'Valideyn Rejimi',
      subtitle: 'Övladlarınız, dərs cədvəli, qiymətlər və müqavilələr',
      icon: 'people-circle-outline',
      accent: '#D97706',
      softBg: 'rgba(217, 119, 6, 0.12)',
    };
  }
  if (v === 'student' || l.includes('şagird') || l.includes('sagird')) {
    return {
      title: 'Şagird Rejimi',
      subtitle: 'Dərs cədvəli, tapşırıqlar və qiymətlər',
      icon: 'school-outline',
      accent: '#059669',
      softBg: 'rgba(5, 150, 105, 0.12)',
    };
  }
  return {
    title: 'Əməkdaş Rejimi',
    subtitle: 'İşçi paneli, şagirdlər və idarəetmə modulları',
    icon: 'briefcase-outline',
    accent: '#2563EB',
    softBg: 'rgba(37, 99, 235, 0.12)',
  };
}

export function RoleSwitcherModal({
  visible,
  onClose,
  navigateHomeOnSwitch = false,
}: RoleSwitcherModalProps) {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  const router = useRouter();
  const { user, roleOptions, triggerRoleSwitch } = usePortal();

  // Strictly deduplicate by kind + normalized value
  const uniqueOptions = React.useMemo(() => {
    const map = new Map<string, RoleSwitchOption>();
    for (const opt of roleOptions) {
      const key = `${opt.kind}:${(opt.value || opt.label || '').trim().toLowerCase()}`;
      const existing = map.get(key);
      if (!existing) {
        map.set(key, opt);
      } else if (opt.active && !existing.active) {
        map.set(key, { ...existing, active: true });
      }
    }
    return Array.from(map.values());
  }, [roleOptions]);

  const guardOptions = uniqueOptions.filter((o) => o.kind === 'guard');
  const staffRoleOptions = uniqueOptions.filter((o) => o.kind === 'role');

  const handleSelect = (opt: RoleSwitchOption) => {
    onClose();
    if (opt.active) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (navigateHomeOnSwitch) {
      router.navigate('/');
    }
    triggerRoleSwitch(opt.kind, opt.value);
  };

  const sheetBg = isDark ? '#0F172A' : '#F4F7FC';
  const cardBg = isDark ? '#1E293B' : '#FFFFFF';
  const textPrimary = isDark ? '#F8FAFC' : '#0F172A';
  const textSecondary = isDark ? '#94A3B8' : '#64748B';
  const borderCol = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15, 23, 42, 0.07)';

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      statusBarTranslucent
      onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable
          onPress={() => {}}
          style={[styles.sheet, { backgroundColor: sheetBg }]}>
          {/* Deep Midnight Navy Curved Sheet Header */}
          <View style={styles.darkHeader}>
            <View style={styles.handle} />
            <View style={styles.headerRow}>
              <View style={styles.headerIconBox}>
                <Ionicons name="swap-horizontal" size={20} color="#60A5FA" />
              </View>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={styles.headerTitle}>Rol və Rejim Keçidi</Text>
                <Text style={styles.headerSub}>
                  Menyu və icazələr seçdiyiniz rola uyğun yenilənir
                </Text>
              </View>
              <TouchableOpacity
                onPress={onClose}
                activeOpacity={0.75}
                style={styles.closeBtn}>
                <Ionicons name="close" size={18} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </View>

          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}>
            {/* Current Active Identity Card */}
            <Text style={[styles.sectionLabel, { color: textSecondary }]}>
              HAZIRDA AKTİV SESSİYA
            </Text>
            <View
              style={[
                styles.activeIdentityCard,
                { backgroundColor: cardBg, borderColor: 'rgba(16, 185, 129, 0.35)' },
              ]}>
              <View style={styles.activeAvatar}>
                <Text style={styles.activeAvatarText}>
                  {getInitials(user.name)}
                </Text>
              </View>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text
                  style={[styles.activeName, { color: textPrimary }]}
                  numberOfLines={1}>
                  {user.name || 'İdrak İstifadəçisi'}
                </Text>
                <Text
                  style={[styles.activeRoleText, { color: textSecondary }]}
                  numberOfLines={2}>
                  {user.role || 'Aktiv rol'}
                </Text>
              </View>
              <View style={styles.activeLiveBadge}>
                <View style={styles.activeLiveDot} />
                <Text style={styles.activeLiveText}>AKTİV</Text>
              </View>
            </View>

            {/* Guard Switch Section (Valideyn <-> Əməkdaş) */}
            {guardOptions.length > 0 && (
              <>
                <Text style={[styles.sectionLabel, { color: textSecondary }]}>
                  REJİM KEÇİDİ
                </Text>
                {guardOptions.map((opt) => {
                  const meta = getGuardMeta(opt);
                  return (
                    <TouchableOpacity
                      key={`guard-${opt.value}`}
                      activeOpacity={0.78}
                      onPress={() => handleSelect(opt)}
                      style={[
                        styles.optionCard,
                        { backgroundColor: cardBg, borderColor: borderCol },
                      ]}>
                      <View
                        style={[
                          styles.optionIconBox,
                          { backgroundColor: meta.softBg },
                        ]}>
                        <Ionicons name={meta.icon} size={22} color={meta.accent} />
                      </View>
                      <View style={{ flex: 1, minWidth: 0 }}>
                        <Text
                          style={[styles.optionTitle, { color: textPrimary }]}
                          numberOfLines={1}>
                          {meta.title}
                        </Text>
                        <Text
                          style={[styles.optionSub, { color: textSecondary }]}
                          numberOfLines={2}>
                          {meta.subtitle}
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.switchPill,
                          { backgroundColor: meta.softBg },
                        ]}>
                        <Text
                          style={[styles.switchPillText, { color: meta.accent }]}>
                          Keç
                        </Text>
                        <Ionicons
                          name="arrow-forward"
                          size={12}
                          color={meta.accent}
                        />
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </>
            )}

            {/* Employer Role Switch Section (Multi-Role Staff) */}
            {staffRoleOptions.length > 0 && (
              <>
                <Text style={[styles.sectionLabel, { color: textSecondary }]}>
                  VƏZİFƏ / ROL SEÇİMİ ({staffRoleOptions.length})
                </Text>
                {staffRoleOptions.map((opt) => (
                  <TouchableOpacity
                    key={`role-${opt.value}`}
                    activeOpacity={opt.active ? 1 : 0.78}
                    onPress={() => handleSelect(opt)}
                    style={[
                      styles.optionCard,
                      {
                        backgroundColor: opt.active
                          ? isDark
                            ? 'rgba(37, 99, 235, 0.16)'
                            : '#EFF6FF'
                          : cardBg,
                        borderColor: opt.active
                          ? 'rgba(37, 99, 235, 0.45)'
                          : borderCol,
                      },
                    ]}>
                    <View
                      style={[
                        styles.optionIconBox,
                        {
                          backgroundColor: opt.active
                            ? '#2563EB'
                            : 'rgba(37, 99, 235, 0.1)',
                        },
                      ]}>
                      <Ionicons
                        name={
                          opt.active
                            ? 'shield-checkmark'
                            : 'shield-checkmark-outline'
                        }
                        size={20}
                        color={opt.active ? '#FFFFFF' : '#2563EB'}
                      />
                    </View>
                    <View style={{ flex: 1, minWidth: 0 }}>
                      <Text
                        style={[
                          styles.optionTitle,
                          { color: opt.active ? '#1D4ED8' : textPrimary },
                        ]}
                        numberOfLines={2}>
                        {opt.label}
                      </Text>
                      <Text
                        style={[styles.optionSub, { color: textSecondary }]}
                        numberOfLines={1}>
                        {opt.active
                          ? 'Hazırda seçili vəzifə'
                          : 'Bu vəzifəyə keçid etmək üçün toxunun'}
                      </Text>
                    </View>
                    {opt.active ? (
                      <View style={styles.activeRoleTag}>
                        <Ionicons name="checkmark" size={13} color="#FFFFFF" />
                      </View>
                    ) : (
                      <Ionicons
                        name="chevron-forward"
                        size={18}
                        color={textSecondary}
                      />
                    )}
                  </TouchableOpacity>
                ))}
              </>
            )}
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(8, 16, 40, 0.56)',
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    overflow: 'hidden',
    maxHeight: '84%',
    shadowColor: '#081028',
    shadowOpacity: 0.3,
    shadowRadius: 24,
    elevation: 20,
  },
  darkHeader: {
    backgroundColor: '#081028',
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 18,
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 22,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.28)',
    alignSelf: 'center',
    marginBottom: 14,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerIconBox: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: 'rgba(37, 99, 235, 0.22)',
    borderWidth: 1,
    borderColor: 'rgba(96, 165, 250, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '900',
    letterSpacing: -0.3,
  },
  headerSub: {
    color: 'rgba(203, 213, 225, 0.8)',
    fontSize: 11.5,
    fontWeight: '600',
    marginTop: 2,
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    maxHeight: 460,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 32,
  },
  sectionLabel: {
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 0.7,
    marginBottom: 8,
    marginTop: 6,
    marginLeft: 2,
  },
  activeIdentityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 13,
    borderRadius: 18,
    borderWidth: 1.2,
    marginBottom: 14,
    shadowColor: '#0F172A',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  activeAvatar: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#081028',
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeAvatarText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '900',
  },
  activeName: {
    fontSize: 14.5,
    fontWeight: '800',
  },
  activeRoleText: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
    lineHeight: 16,
  },
  activeLiveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(16, 185, 129, 0.14)',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 10,
  },
  activeLiveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10B981',
  },
  activeLiveText: {
    color: '#059669',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.4,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 13,
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: 9,
    shadowColor: '#0F172A',
    shadowOpacity: 0.035,
    shadowRadius: 8,
    elevation: 1,
  },
  optionIconBox: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionTitle: {
    fontSize: 14,
    fontWeight: '800',
    lineHeight: 18,
  },
  optionSub: {
    fontSize: 11.5,
    fontWeight: '600',
    marginTop: 2,
    lineHeight: 15,
  },
  switchPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 10,
  },
  switchPillText: {
    fontSize: 11.5,
    fontWeight: '800',
  },
  activeRoleTag: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: BRAND_COLORS.royal,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
