import React, { useMemo, useState } from 'react';
import {
  Animated,
  Image,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { GlassView, isLiquidGlassAvailable } from 'expo-glass-effect';
import { RoleSwitcherModal } from '@/components/RoleSwitcherModal';
import { BRAND_COLORS } from '@/constants/portal';
import { usePortal } from '@/context/PortalContext';

const MONTHS_AZ = [
  'Yanvar',
  'Fevral',
  'Mart',
  'Aprel',
  'May',
  'İyun',
  'İyul',
  'Avqust',
  'Sentyabr',
  'Oktyabr',
  'Noyabr',
  'Dekabr',
];

const WEEKDAYS_AZ = [
  'Bazar ertəsi',
  'Çərşənbə axşamı',
  'Çərşənbə',
  'Cümə axşamı',
  'Cümə',
  'Şənbə',
  'Bazar',
];

function getInitials(name: string): string {
  const parts = (name || 'İdrak')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0].charAt(0)}${parts[1].charAt(0)}`.toUpperCase();
  }
  return parts[0]?.slice(0, 2).toUpperCase() || 'İL';
}

function getAccentColor(role: string): string {
  const r = (role || '').toLowerCase();
  if (r.includes('şagird') || r.includes('student')) return '#34D399';
  if (r.includes('valideyn') || r.includes('parent')) return '#60A5FA';
  if (r.includes('müəllim') || r.includes('teacher')) return '#38BDF8';
  return '#FBBF24';
}

interface NativeDashboardHeroProps {
  isOnline: boolean;
  onOpenNotifications: () => void;
  collapseAnim?: Animated.Value;
  heroHeight?: number;
  onHeroLayout?: (height: number) => void;
}

export function NativeDashboardHero({
  isOnline,
  onOpenNotifications,
  collapseAnim,
  heroHeight = 280,
  onHeroLayout,
}: NativeDashboardHeroProps) {
  const router = useRouter();
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  const insets = useSafeAreaInsets();
  const { user, roleOptions, triggerRoleSwitch, openDrawer } = usePortal();
  const [roleSheetOpen, setRoleSheetOpen] = useState(false);

  const now = useMemo(() => new Date(), []);
  const weekdayIdx = (now.getDay() + 6) % 7;
  const dateLabel = `${now.getDate()} ${MONTHS_AZ[now.getMonth()]} ${now.getFullYear()}, ${WEEKDAYS_AZ[weekdayIdx]}`;

  const displayName = user.name || 'Xoş gəldiniz';
  const displayRole = user.role || 'Portal İstifadəçisi';
  const accentColor = getAccentColor(displayRole);
  const canSwitchRoles =
    roleOptions.length > 1 || (roleOptions.length === 1 && !roleOptions[0].active);

  const useGlass = Platform.OS === 'ios' && isLiquidGlassAvailable();

  const renderGlassButton = (
    onPress: () => void,
    children: React.ReactNode
  ) => {
    if (useGlass) {
      return (
        <TouchableOpacity activeOpacity={0.75} onPress={onPress}>
          <GlassView
            glassEffectStyle="clear"
            isInteractive
            style={styles.glassSquareBtn}>
            {children}
          </GlassView>
        </TouchableOpacity>
      );
    }
    return (
      <TouchableOpacity
        activeOpacity={0.75}
        onPress={onPress}
        style={styles.glassSquareBtn}>
        {children}
      </TouchableOpacity>
    );
  };

  const topInset = Math.max(insets.top, 20) + 6;
  const collapsedHeaderHeight = topInset + 52;
  const maxBgTranslate = Math.min(0, -(heroHeight - collapsedHeaderHeight));

  const bgTranslateY = collapseAnim
    ? collapseAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [0, maxBgTranslate],
      })
    : 0;
  const detailsOpacity = collapseAnim
    ? collapseAnim.interpolate({
        inputRange: [0, 0.42, 1],
        outputRange: [1, 0, 0],
      })
    : 1;
  const detailsTranslateY = collapseAnim
    ? collapseAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [0, -24],
      })
    : 0;

  return (
    <View style={styles.outerWrap} pointerEvents="box-none">
      {/* Layer 1: Collapsible Building Hero Background & User/Date Details */}
      <Animated.View
        onLayout={(e) => {
          const h = Math.round(e.nativeEvent.layout.height);
          if (h > 120 && onHeroLayout) {
            onHeroLayout(h);
          }
        }}
        style={[styles.heroBg, { transform: [{ translateY: bgTranslateY }] }]}>
        <Image
          source={require('../../assets/images/idrak_school_bg.jpg')}
          style={styles.heroBgImage}
          resizeMode="cover"
        />
        <View style={styles.scrimTop} />

        <View style={[styles.safeInner, { paddingTop: topInset }]}>
          {/* Placeholder height matching fixed sticky top bar */}
          <View style={{ height: 40 }} />

          {/* Collapsible Details Section: School Building Facade + User Greeting + Date/Status Pills */}
          <Animated.View
            style={{
              opacity: detailsOpacity,
              transform: [{ translateY: detailsTranslateY }],
            }}>
            {/* Spacer so the İdrak Liseyi school building facade is clearly visible */}
            <View style={{ height: 42 }} />

            {/* Row 2: Greeting + Name + Clean Role Switcher Button */}
            <View style={styles.compactUserBar}>
              <View style={[styles.compactAvatar, { borderColor: accentColor }]}>
                <Text style={styles.compactAvatarText}>{getInitials(displayName)}</Text>
              </View>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={styles.compactUserName} numberOfLines={1}>
                  Xoş gəldiniz, {displayName}
                </Text>
                <Text style={styles.compactUserSub} numberOfLines={1}>
                  {canSwitchRoles ? displayRole : 'İdrak Liseyi Elektron İdarəetmə Mərkəzi'}
                </Text>
              </View>
              {canSwitchRoles ? (
                <TouchableOpacity
                  activeOpacity={0.78}
                  onPress={() => {
                    Haptics.selectionAsync();
                    setRoleSheetOpen(true);
                  }}
                  style={styles.roleSwitchBtn}>
                  <Ionicons name="swap-horizontal" size={13} color="#FFFFFF" />
                  <Text style={styles.roleSwitchBtnText}>Rol dəyiş</Text>
                </TouchableOpacity>
              ) : (
                <View
                  style={[
                    styles.rolePill,
                    {
                      backgroundColor: `${accentColor}28`,
                      borderColor: `${accentColor}66`,
                    },
                  ]}>
                  <Text
                    style={[styles.rolePillText, { color: accentColor }]}
                    numberOfLines={1}>
                    {displayRole}
                  </Text>
                </View>
              )}
            </View>

            {/* Row 3: Clear Date & Online Status Pills */}
            <View style={styles.pillsRow}>
              <View style={styles.infoPill}>
                <Ionicons name="calendar-outline" size={12} color="rgba(255,255,255,0.9)" />
                <Text style={styles.infoPillText} numberOfLines={1}>
                  {dateLabel}
                </Text>
              </View>

              <View
                style={[
                  styles.infoPill,
                  {
                    backgroundColor: isOnline
                      ? 'rgba(16, 185, 129, 0.2)'
                      : 'rgba(239, 68, 68, 0.22)',
                    borderColor: isOnline
                      ? 'rgba(52, 211, 153, 0.4)'
                      : 'rgba(252, 165, 165, 0.4)',
                  },
                ]}>
                <View
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: 3,
                    backgroundColor: isOnline ? '#34D399' : '#FCA5A5',
                  }}
                />
                <Text
                  style={[
                    styles.infoPillText,
                    { color: isOnline ? '#34D399' : '#FCA5A5', fontWeight: '700' },
                  ]}>
                  {isOnline ? 'Sistem Aktivdir' : 'Oflayn'}
                </Text>
              </View>
            </View>
          </Animated.View>
        </View>
      </Animated.View>

      {/* Layer 2: Fixed Sticky Top Bar (Always visible at top of screen, even when scrolled) */}
      <View
        pointerEvents="box-none"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 10,
          paddingTop: topInset,
          paddingHorizontal: 14,
        }}>
        <View style={styles.actionsRow}>
          {renderGlassButton(
            () => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              openDrawer();
            },
            <Ionicons name="menu-outline" size={20} color="#FFFFFF" />
          )}

          <Image
            source={require('../../assets/images/idrak-logo.png')}
            style={styles.brandLogo}
            resizeMode="contain"
          />

          <View style={styles.brandTextWrap}>
            <Text style={styles.brandTitle} numberOfLines={1}>
              İDRAK LİSEYİ
            </Text>
            <Text style={styles.brandDateSub} numberOfLines={1}>
              2026–2027 Tədris İli
            </Text>
          </View>

          {renderGlassButton(
            () => {
              Haptics.selectionAsync();
              onOpenNotifications();
            },
            <>
              <Ionicons name="notifications-outline" size={18} color="#FFFFFF" />
              {user.unreadCount > 0 && (
                <View style={styles.notifBadge}>
                  <Text style={styles.notifBadgeText}>
                    {user.unreadCount > 9 ? '9+' : user.unreadCount}
                  </Text>
                </View>
              )}
            </>
          )}

          {renderGlassButton(
            () => {
              Haptics.selectionAsync();
              router.navigate('/settings');
            },
            <Ionicons name="settings-outline" size={18} color="#FFFFFF" />
          )}
        </View>
      </View>

      {/* Native Role & Guard Switcher Sheet */}
      <RoleSwitcherModal
        visible={roleSheetOpen}
        onClose={() => setRoleSheetOpen(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  outerWrap: {
    backgroundColor: 'transparent',
  },
  brandDateSub: {
    color: 'rgba(255, 255, 255, 0.72)',
    fontSize: 10,
    fontWeight: '600',
    marginTop: 1,
  },
  compactUserBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    gap: 8,
  },
  compactAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1.5,
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  compactAvatarText: {
    color: '#FFFFFF',
    fontSize: 10.5,
    fontWeight: '800',
  },
  compactUserName: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
    lineHeight: 17,
  },
  compactUserSub: {
    color: 'rgba(255, 255, 255, 0.72)',
    fontSize: 10,
    fontWeight: '600',
    marginTop: 1,
  },
  heroBg: {
    width: '100%',
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 22,
    overflow: 'hidden',
    backgroundColor: '#0A193D',
  },
  heroBgImage: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    width: '100%',
    height: '100%',
    opacity: 0.85,
  },
  scrimTop: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(7, 20, 54, 0.50)',
  },
  safeInner: {
    paddingHorizontal: 14,
    paddingBottom: 14,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  brandLogo: {
    width: 26,
    height: 26,
  },
  brandTextWrap: {
    flex: 1,
  },
  brandTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 1.0,
  },
  brandRoleSub: {
    fontSize: 9.5,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 8,
  },
  glassSquareBtn: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  roleSwitchBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 11,
    backgroundColor: 'rgba(37, 99, 235, 0.92)',
    borderWidth: 1,
    borderColor: 'rgba(147, 197, 253, 0.55)',
    flexShrink: 0,
  },
  roleSwitchBtnText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  rolePill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 9,
    borderWidth: 1,
    maxWidth: 170,
  },
  rolePillText: {
    fontSize: 9.5,
    fontWeight: '900',
    letterSpacing: 0.7,
  },
  spacer: {
    flex: 1,
  },
  notifBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: BRAND_COLORS.danger,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  notifBadgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '900',
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
  },
  avatarRing: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 2,
    padding: 2,
    marginRight: 12,
  },
  avatarInner: {
    flex: 1,
    borderRadius: 24,
    backgroundColor: '#3B82F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
  },
  userTextWrap: {
    flex: 1,
  },
  userName: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '900',
    letterSpacing: -0.4,
  },
  userSub: {
    color: 'rgba(255,255,255,0.72)',
    fontSize: 11.5,
    fontWeight: '500',
    marginTop: 2,
  },
  pillsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
  },
  infoPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    flexShrink: 1,
  },
  infoPillText: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 10.5,
    fontWeight: '600',
  },
  sheetBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'flex-end',
  },
  sheetCard: {
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 30,
  },
  sheetHandle: {
    width: 42,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#CBD5E1',
    alignSelf: 'center',
    marginBottom: 14,
  },
  sheetTitle: {
    fontSize: 17,
    fontWeight: '900',
  },
  sheetSub: {
    fontSize: 12,
    color: BRAND_COLORS.textSecondaryLight,
    marginTop: 3,
    marginBottom: 14,
  },
  roleOptionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 13,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 8,
  },
  roleOptionText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
  },
  activeTag: {
    backgroundColor: BRAND_COLORS.royal,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 7,
  },
  activeTagText: {
    color: '#FFFFFF',
    fontSize: 9.5,
    fontWeight: '900',
  },
});
