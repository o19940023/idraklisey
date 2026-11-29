import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  Easing,
  Image,
  LayoutAnimation,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { GlassView, isLiquidGlassAvailable } from 'expo-glass-effect';
import { RoleSwitcherModal } from '@/components/RoleSwitcherModal';
import { BRAND_COLORS, DrawerMenuItem, PORTAL_URLS } from '@/constants/portal';
import { usePortal } from '@/context/PortalContext';

const DRAWER_WIDTH = Math.min(Math.round(Dimensions.get('window').width * 0.85), 346);

interface CategoryPalette {
  accent: string;
  softBg: string;
  softDarkBg: string;
}

const CATEGORY_PALETTES: CategoryPalette[] = [
  { accent: '#2563EB', softBg: '#EFF6FF', softDarkBg: 'rgba(37, 99, 235, 0.22)' },   // Royal Blue
  { accent: '#059669', softBg: '#ECFDF5', softDarkBg: 'rgba(5, 150, 105, 0.22)' },   // Emerald
  { accent: '#4F46E5', softBg: '#EEF2FF', softDarkBg: 'rgba(79, 70, 229, 0.22)' },   // Indigo
  { accent: '#D97706', softBg: '#FFFBEB', softDarkBg: 'rgba(217, 119, 6, 0.22)' },   // Amber
  { accent: '#0891B2', softBg: '#ECFEFF', softDarkBg: 'rgba(8, 145, 178, 0.22)' },   // Cyan
  { accent: '#7C3AED', softBg: '#F5F3FF', softDarkBg: 'rgba(124, 58, 237, 0.22)' },  // Violet
  { accent: '#E11D48', softBg: '#FFF1F2', softDarkBg: 'rgba(225, 29, 72, 0.22)' },   // Rose
  { accent: '#0D9488', softBg: '#F0FDFA', softDarkBg: 'rgba(13, 148, 136, 0.22)' },  // Teal
];

function getPaletteForCategory(title: string, index: number): CategoryPalette {
  const t = title.toLowerCase().replace(/i\u0307/g, 'i');
  if (t.includes('şagird') || t.includes('valideyn')) return CATEGORY_PALETTES[0];
  if (t.includes('akademik') || t.includes('tədris')) return CATEGORY_PALETTES[2];
  if (t.includes('insan') || t.includes('əməkdaş') || t.includes('kadr')) return CATEGORY_PALETTES[1];
  if (t.includes('maliyyə') || t.includes('mühasibat')) return CATEGORY_PALETTES[3];
  if (t.includes('tibb') || t.includes('psixolog')) return CATEGORY_PALETTES[6];
  if (t.includes('təsərrüfat') || t.includes('anbar') || t.includes('yemək')) return CATEGORY_PALETTES[7];
  if (t.includes('imtahan') || t.includes('statistika')) return CATEGORY_PALETTES[5];
  if (t.includes('struktur') || t.includes('tənzim') || t.includes('admin')) return CATEGORY_PALETTES[4];
  return CATEGORY_PALETTES[index % CATEGORY_PALETTES.length];
}

function pickIcon(title: string, iconHint?: string): keyof typeof Ionicons.glyphMap {
  const t = `${title} ${iconHint ?? ''}`.toLowerCase().replace(/i\u0307/g, 'i');

  if (t.includes('əsas səhifə') || t.includes('dashboard') || t.includes('ana səhifə')) return 'home-outline';
  if (t.includes('qəbul') || t.includes('admission')) return 'person-add-outline';
  if (t.includes('məzun') && !t.includes('məzuniyyət')) return 'ribbon-outline';
  if (t.includes('bölmə dəyiş') || t.includes('köçürmə') || t.includes('transition')) return 'swap-horizontal-outline';
  if (t.includes('müqavilə') || t.includes('contract')) return 'document-attach-outline';
  if (t.includes('ödəniş') || t.includes('kassa') || t.includes('payment') || t.includes('invoice')) return 'card-outline';
  if (t.includes('maaş') || t.includes('əməkhaqqı') || t.includes('payroll')) return 'cash-outline';
  if (t.includes('xərc') || t.includes('mühasibat') || t.includes('maliyyə') || t.includes('finance')) return 'wallet-outline';
  if (t.includes('valideyn') || t.includes('parent')) return 'people-circle-outline';
  if (t.includes('şagird') || t.includes('student')) return 'school-outline';
  if (t.includes('sinif') || t.includes('class')) return 'easel-outline';
  if (t.includes('cədvəl') || t.includes('schedule') || t.includes('calendar')) return 'calendar-outline';
  if (t.includes('jurnal') || t.includes('qiymət') || t.includes('grading')) return 'create-outline';
  if (t.includes('davamiyyət') || t.includes('qayıb') || t.includes('attendance')) return 'checkmark-done-circle-outline';
  if (t.includes('tapşırıq') || t.includes('assignment')) return 'document-text-outline';
  if (t.includes('dərnək') || t.includes('club') || t.includes('incəsənət')) return 'color-palette-outline';
  if (t.includes('fənn') || t.includes('subject') || t.includes('kurikulum')) return 'bookmarks-outline';
  if (t.includes('otaq') || t.includes('room')) return 'business-outline';
  if (t.includes('müəllim') || t.includes('teacher')) return 'person-outline';
  if (t.includes('əməkdaş') || t.includes('insan resursları') || t.includes('hr')) return 'people-outline';
  if (t.includes('məzuniyyət') || t.includes('ezamiyyət') || t.includes('bülleten')) return 'airplane-outline';
  if (t.includes('struktur') || t.includes('vəzifə') || t.includes('ştat') || t.includes('position')) return 'git-network-outline';
  if (t.includes('sənəd') || t.includes('şablon') || t.includes('document')) return 'folder-open-outline';
  if (t.includes('tibb') || t.includes('həkim') || t.includes('ambulator') || t.includes('medical')) return 'medkit-outline';
  if (t.includes('peyvənd') || t.includes('allergiya') || t.includes('sanitar')) return 'fitness-outline';
  if (t.includes('psixolog') || t.includes('psych')) return 'heart-half-outline';
  if (t.includes('yemək') || t.includes('iaşə') || t.includes('menyu') || t.includes('canteen')) return 'restaurant-outline';
  if (t.includes('anbar') || t.includes('inventar') || t.includes('təsərrüfat') || t.includes('warehouse')) return 'cube-outline';
  if (t.includes('kitab') || t.includes('library')) return 'book-outline';
  if (t.includes('imtahan') || t.includes('test') || t.includes('sual') || t.includes('exam')) return 'trophy-outline';
  if (t.includes('statistika') || t.includes('hesabat') || t.includes('report') || t.includes('chart')) return 'bar-chart-outline';
  if (t.includes('dəstək') || t.includes('bilet') || t.includes('tiket') || t.includes('müraciət') || t.includes('ticket')) return 'chatbubbles-outline';
  if (t.includes('bildiriş') || t.includes('elan') || t.includes('notif')) return 'notifications-outline';
  if (t.includes('rol') || t.includes('icazə') || t.includes('admin') || t.includes('səlahiyyət')) return 'shield-checkmark-outline';
  if (t.includes('sayt') || t.includes('veb') || t.includes('xəbər') || t.includes('blog')) return 'globe-outline';
  if (t.includes('ayar') || t.includes('tənzim') || t.includes('sistem') || t.includes('setting')) return 'settings-outline';
  return 'layers-outline';
}

function getInitials(name: string): string {
  const parts = (name || 'İ L').trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return (parts[0]?.slice(0, 2) || 'İL').toUpperCase();
}

function findActiveKeys(items: DrawerMenuItem[], prefix = 'root'): Record<string, boolean> {
  const result: Record<string, boolean> = {};
  for (let i = 0; i < items.length; i++) {
    const key = `${prefix}-${i}`;
    const item = items[i];
    if (item.children.length > 0) {
      const childHits = findActiveKeys(item.children, key);
      if (item.active || Object.keys(childHits).length > 0) {
        result[key] = true;
        Object.assign(result, childHits);
      }
    }
  }
  return result;
}

export function NativeDrawer() {
  const { isDrawerOpen, closeDrawer, menu, user, roleOptions, navigatePortalTo, performLogout } = usePortal();
  const router = useRouter();
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  const insets = useSafeAreaInsets();

  const [rendered, setRendered] = useState(false);
  const [roleSheetOpen, setRoleSheetOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const canSwitchRoles =
    roleOptions.length > 1 || (roleOptions.length === 1 && !roleOptions[0].active);

  const slideAnim = useRef(new Animated.Value(-DRAWER_WIDTH)).current;
  const backdropAnim = useRef(new Animated.Value(0)).current;

  // Smooth native slide + fade open/close
  useEffect(() => {
    if (isDrawerOpen) {
      setRendered(true);
      setExpanded(findActiveKeys(menu));
      slideAnim.setValue(-DRAWER_WIDTH);
      backdropAnim.setValue(0);
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 250,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(backdropAnim, {
          toValue: 1,
          duration: 220,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
      ]).start();
    } else if (rendered) {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: -DRAWER_WIDTH,
          duration: 210,
          easing: Easing.in(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(backdropAnim, {
          toValue: 0,
          duration: 190,
          useNativeDriver: true,
        }),
      ]).start(({ finished }) => {
        if (finished) setRendered(false);
      });
    }
  }, [isDrawerOpen, rendered, slideAnim, backdropAnim, menu]);

  const filteredMenu = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/i\u0307/g, 'i');
    if (!q) return menu;
    const filterItems = (items: DrawerMenuItem[]): DrawerMenuItem[] => {
      const out: DrawerMenuItem[] = [];
      for (const item of items) {
        const matchedChildren = filterItems(item.children);
        const normTitle = item.title.toLowerCase().replace(/i\u0307/g, 'i');
        if (normTitle.includes(q) || matchedChildren.length > 0) {
          out.push({ ...item, children: matchedChildren });
        }
      }
      return out;
    };
    return filterItems(menu);
  }, [menu, query]);

  /**
   * Smart accordion:
   * - Opening a top-level category closes all other top-level categories.
   * - Opening a sub-category keeps its ancestor category OPEN and closes sibling sub-categories.
   */
  const toggleGroup = (key: string) => {
    Haptics.selectionAsync();
    LayoutAnimation.configureNext({
      duration: 210,
      create: { type: LayoutAnimation.Types.easeInEaseOut, property: LayoutAnimation.Properties.opacity },
      update: { type: LayoutAnimation.Types.easeInEaseOut },
      delete: { type: LayoutAnimation.Types.easeInEaseOut, property: LayoutAnimation.Properties.opacity },
    });

    setExpanded((prev) => {
      const wasOpen = !!prev[key];
      const next: Record<string, boolean> = {};

      if (wasOpen) {
        // Close this key and any of its nested descendants, preserve ancestors & siblings
        for (const k of Object.keys(prev)) {
          if (prev[k] && k !== key && !k.startsWith(`${key}-`)) {
            next[k] = true;
          }
        }
        return next;
      }

      // Opening `key`: keep all ancestors of `key` open (e.g., if opening root-2-1, keep root-2),
      // and automatically close unrelated branches / sibling sub-headings
      for (const k of Object.keys(prev)) {
        if (prev[k] && key.startsWith(`${k}-`)) {
          next[k] = true;
        }
      }
      next[key] = true;
      return next;
    });
  };

  const handleSelectUrl = (url: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    closeDrawer();
    router.navigate('/');
    navigatePortalTo(url);
  };

  const renderItem = (
    item: DrawerMenuItem,
    key: string,
    palette: CategoryPalette,
    depth = 0
  ) => {
    const hasChildren = item.children.length > 0;
    const isSearching = query.trim().length > 0;
    const isOpen = isSearching || !!expanded[key];
    const isActiveLeaf = item.active && !hasChildren;
    const iconName = pickIcon(item.title, item.iconHint);
    const softTint = isDark ? palette.softDarkBg : palette.softBg;

    // ── 1. TOP-LEVEL CATEGORY / ROOT ITEM (depth === 0) ──
    if (depth === 0) {
      return (
        <View
          key={key}
          style={[
            styles.rootGroupCard,
            hasChildren && isOpen && {
              backgroundColor: isDark ? 'rgba(255,255,255,0.035)' : '#F8FAFF',
              borderColor: isDark ? 'rgba(255,255,255,0.09)' : `${palette.accent}26`,
            },
          ]}>
          <TouchableOpacity
            activeOpacity={0.72}
            onPress={() => {
              if (hasChildren) {
                toggleGroup(key);
              } else if (item.url) {
                handleSelectUrl(item.url);
              }
            }}
            style={[
              styles.menuRow,
              isActiveLeaf && { backgroundColor: softTint },
            ]}>
            <View
              style={[
                styles.iconBadge,
                {
                  backgroundColor: isActiveLeaf || (hasChildren && isOpen) ? palette.accent : softTint,
                },
              ]}>
              <Ionicons
                name={iconName}
                size={18}
                color={isActiveLeaf || (hasChildren && isOpen) ? '#FFFFFF' : palette.accent}
              />
            </View>

            <View style={{ flex: 1, minWidth: 0 }}>
              <Text
                numberOfLines={1}
                style={[
                  styles.menuTitle,
                  {
                    color: isActiveLeaf
                      ? palette.accent
                      : isDark
                        ? BRAND_COLORS.textPrimaryDark
                        : '#0F172A',
                  },
                  (isActiveLeaf || (hasChildren && isOpen)) && { fontWeight: '800' },
                ]}>
                {item.title}
              </Text>
            </View>

            {hasChildren && (
              <View style={styles.rightMetaRow}>
                <View
                  style={[
                    styles.countChip,
                    { backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : '#EEF2F6' },
                  ]}>
                  <Text
                    style={[
                      styles.countChipText,
                      { color: isDark ? '#CBD5E1' : '#64748B' },
                    ]}>
                    {item.children.length}
                  </Text>
                </View>
                <View
                  style={[
                    styles.chevronWrap,
                    {
                      backgroundColor: isOpen
                        ? palette.accent
                        : isDark
                          ? 'rgba(255,255,255,0.07)'
                          : '#F1F5F9',
                    },
                  ]}>
                  <Ionicons
                    name={isOpen ? 'chevron-down' : 'chevron-forward'}
                    size={13}
                    color={isOpen ? '#FFFFFF' : isDark ? '#94A3B8' : '#64748B'}
                  />
                </View>
              </View>
            )}
          </TouchableOpacity>

          {hasChildren && isOpen && (
            <View
              style={[
                styles.childrenWrap,
                { borderLeftColor: `${palette.accent}35` },
              ]}>
              {item.children.map((child, idx) =>
                renderItem(child, `${key}-${idx}`, palette, depth + 1)
              )}
            </View>
          )}
        </View>
      );
    }

    // ── 2. SUB-HEADING (depth >= 1 WITH nested children) ──
    if (hasChildren) {
      return (
        <View key={key} style={styles.subGroupWrap}>
          <TouchableOpacity
            activeOpacity={0.72}
            onPress={() => toggleGroup(key)}
            style={[
              styles.subHeadingRow,
              {
                backgroundColor: isOpen
                  ? softTint
                  : isDark
                    ? 'rgba(255,255,255,0.04)'
                    : '#F1F5F9',
                borderColor: isOpen ? `${palette.accent}38` : 'transparent',
              },
            ]}>
            <View style={[styles.subHeadingIcon, { backgroundColor: isOpen ? palette.accent : `${palette.accent}1A` }]}>
              <Ionicons
                name={iconName}
                size={14}
                color={isOpen ? '#FFFFFF' : palette.accent}
              />
            </View>
            <Text
              numberOfLines={1}
              style={[
                styles.subHeadingTitle,
                { color: isOpen ? palette.accent : isDark ? '#E2E8F0' : '#1E293B' },
              ]}>
              {item.title}
            </Text>
            <Ionicons
              name={isOpen ? 'chevron-down' : 'chevron-forward'}
              size={13}
              color={isOpen ? palette.accent : '#64748B'}
            />
          </TouchableOpacity>

          {isOpen && (
            <View
              style={[
                styles.subChildrenWrap,
                { borderLeftColor: `${palette.accent}30` },
              ]}>
              {item.children.map((child, idx) =>
                renderItem(child, `${key}-${idx}`, palette, depth + 1)
              )}
            </View>
          )}
        </View>
      );
    }

    // ── 3. LEAF MENU ITEM (clickable module with icon on left) ──
    return (
      <TouchableOpacity
        key={key}
        activeOpacity={0.72}
        onPress={() => {
          if (item.url) handleSelectUrl(item.url);
        }}
        style={[
          styles.subMenuRow,
          isActiveLeaf && {
            backgroundColor: softTint,
          },
        ]}>
        <View
          style={[
            styles.leafIconBadge,
            {
              backgroundColor: isActiveLeaf
                ? palette.accent
                : isDark
                  ? 'rgba(255,255,255,0.06)'
                  : `${palette.accent}12`,
            },
          ]}>
          <Ionicons
            name={iconName}
            size={14}
            color={isActiveLeaf ? '#FFFFFF' : palette.accent}
          />
        </View>

        <Text
          numberOfLines={1}
          style={[
            styles.subMenuTitle,
            {
              color: isActiveLeaf
                ? palette.accent
                : isDark
                  ? '#CBD5E1'
                  : '#334155',
            },
            isActiveLeaf && { fontWeight: '700' },
          ]}>
          {item.title}
        </Text>
      </TouchableOpacity>
    );
  };

  if (!rendered && !roleSheetOpen) return null;

  const useGlass = Platform.OS === 'ios' && isLiquidGlassAvailable();
  const DrawerContainer = useGlass ? GlassView : View;

  return (
    <>
    {rendered && (
    <Modal
      visible={rendered}
      transparent
      animationType="none"
      onRequestClose={closeDrawer}
      statusBarTranslucent>
      <View style={styles.backdropRoot}>
        <Animated.View
          style={[
            styles.backdropScrim,
            { opacity: backdropAnim },
          ]}
        />

        <Animated.View
          style={[
            styles.drawerSlideWrap,
            { transform: [{ translateX: slideAnim }] },
          ]}>
          <DrawerContainer
            style={[
              styles.panel,
              !useGlass && {
                backgroundColor: isDark ? BRAND_COLORS.cardDark : '#FFFFFF',
              },
            ]}>
            {/* Top Branded Cosmic Navy Header with Idrak Logo */}
            <View style={[styles.brandBanner, { paddingTop: Math.max(insets.top, 18) + 10 }]}>
              <Image
                source={require('../../assets/images/idrak_school_bg.jpg')}
                style={styles.bannerBg}
                resizeMode="cover"
              />
              <View style={styles.bannerScrim} />

              {/* Logo + School Name + Close */}
              <View style={styles.brandTopRow}>
                <View style={styles.logoWrap}>
                  <Image
                    source={require('../../assets/images/idrak-logo.png')}
                    style={styles.logoImg}
                    resizeMode="contain"
                  />
                </View>
                <View style={styles.brandTextCol}>
                  <Text style={styles.brandTitle}>İDRAK LİSEYİ</Text>
                  <Text style={styles.brandSubtitle}>ELEKTRON PORTAL</Text>
                </View>
                <TouchableOpacity
                  onPress={closeDrawer}
                  activeOpacity={0.75}
                  style={styles.closeBtn}>
                  <Ionicons name="close" size={18} color="#FFFFFF" />
                </TouchableOpacity>
              </View>

              {/* User Identity Strip */}
              <View style={styles.userCard}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{getInitials(user.name)}</Text>
                </View>
                <View style={styles.userMeta}>
                  <Text numberOfLines={1} style={styles.userName}>
                    {user.name || 'İdrak İstifadəçisi'}
                  </Text>
                  <View style={styles.rolePill}>
                    <View style={styles.roleDot} />
                    <Text numberOfLines={1} style={styles.userRole}>
                      {user.role || 'Portal İstifadəçisi'}
                    </Text>
                  </View>
                </View>
                {canSwitchRoles && (
                  <TouchableOpacity
                    activeOpacity={0.78}
                    onPress={() => {
                      Haptics.selectionAsync();
                      closeDrawer();
                      setTimeout(() => setRoleSheetOpen(true), 240);
                    }}
                    style={styles.drawerRoleSwitchBtn}>
                    <Ionicons name="swap-horizontal" size={14} color="#FFFFFF" />
                  </TouchableOpacity>
                )}
              </View>
            </View>

            {/* Search */}
            <View style={styles.searchWrap}>
              <View
                style={[
                  styles.searchBox,
                  {
                    backgroundColor: isDark ? 'rgba(255,255,255,0.07)' : '#F8FAFC',
                    borderColor: isDark ? 'rgba(255,255,255,0.1)' : '#E2E8F0',
                  },
                ]}>
                <Ionicons name="search" size={16} color={BRAND_COLORS.textSecondaryLight} />
                <TextInput
                  value={query}
                  onChangeText={setQuery}
                  placeholder="Modul axtar..."
                  placeholderTextColor={BRAND_COLORS.textSecondaryLight}
                  style={[
                    styles.searchInput,
                    { color: isDark ? BRAND_COLORS.textPrimaryDark : BRAND_COLORS.textPrimaryLight },
                  ]}
                />
                {query.length > 0 && (
                  <TouchableOpacity onPress={() => setQuery('')}>
                    <Ionicons name="close-circle" size={16} color={BRAND_COLORS.textSecondaryLight} />
                  </TouchableOpacity>
                )}
              </View>
            </View>

            {/* Section label */}
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionLabel, { color: isDark ? '#94A3B8' : '#64748B' }]}>
                MODULLAR ({filteredMenu.length})
              </Text>
            </View>

            {/* Live Permission-Filtered Menu Tree */}
            <ScrollView
              style={styles.scroll}
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}>
              {filteredMenu.length === 0 ? (
                <View style={styles.emptyWrap}>
                  <Ionicons name="layers-outline" size={32} color={BRAND_COLORS.textSecondaryLight} />
                  <Text style={styles.emptyText}>
                    {menu.length === 0 ? 'Menyu yüklənir...' : 'Uyğun modul tapılmadı'}
                  </Text>
                </View>
              ) : (
                filteredMenu.map((item, idx) =>
                  renderItem(item, `root-${idx}`, getPaletteForCategory(item.title, idx), 0)
                )
              )}
            </ScrollView>

            {/* Footer Quick Actions */}
            <View
              style={[
                styles.footer,
                {
                  paddingBottom: Math.max(insets.bottom, 12) + 6,
                  borderTopColor: isDark ? BRAND_COLORS.borderDark : '#F1F5F9',
                },
              ]}>
              <TouchableOpacity
                activeOpacity={0.8}
                style={[
                  styles.footerPill,
                  { backgroundColor: isDark ? 'rgba(37, 99, 235, 0.2)' : '#EFF6FF' },
                ]}
                onPress={() => handleSelectUrl(PORTAL_URLS.profile)}>
                <Ionicons name="person-circle-outline" size={18} color={BRAND_COLORS.royal} />
                <Text style={[styles.footerBtnText, { color: BRAND_COLORS.royal }]}>Profil</Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.8}
                style={[
                  styles.footerPill,
                  { backgroundColor: isDark ? 'rgba(239, 68, 68, 0.2)' : '#FEF2F2' },
                ]}
                onPress={performLogout}>
                <Ionicons name="log-out-outline" size={18} color={BRAND_COLORS.danger} />
                <Text style={[styles.footerBtnText, { color: BRAND_COLORS.danger }]}>Çıxış</Text>
              </TouchableOpacity>
            </View>
          </DrawerContainer>
        </Animated.View>

        <Pressable style={styles.dismissArea} onPress={closeDrawer} />
      </View>
    </Modal>
    )}
    <RoleSwitcherModal
      visible={roleSheetOpen}
      onClose={() => setRoleSheetOpen(false)}
      navigateHomeOnSwitch
    />
    </>
  );
}

const styles = StyleSheet.create({
  drawerRoleSwitchBtn: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: 'rgba(37, 99, 235, 0.9)',
    borderWidth: 1,
    borderColor: 'rgba(147, 197, 253, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  backdropRoot: {
    flex: 1,
    flexDirection: 'row',
  },
  backdropScrim: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(6, 13, 31, 0.54)',
  },
  drawerSlideWrap: {
    width: DRAWER_WIDTH,
    height: '100%',
  },
  panel: {
    width: '100%',
    height: '100%',
    borderTopRightRadius: 28,
    borderBottomRightRadius: 28,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 24,
    elevation: 20,
  },
  dismissArea: {
    flex: 1,
  },
  brandBanner: {
    backgroundColor: '#07122A',
    paddingHorizontal: 16,
    paddingBottom: 14,
    overflow: 'hidden',
    borderBottomRightRadius: 22,
  },
  bannerBg: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    width: '100%',
    height: '100%',
    opacity: 0.24,
  },
  bannerScrim: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(7, 18, 42, 0.8)',
  },
  brandTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  logoWrap: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(251, 191, 36, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  logoImg: {
    width: 26,
    height: 26,
  },
  brandTextCol: {
    flex: 1,
  },
  brandTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 1.1,
  },
  brandSubtitle: {
    color: '#FBBF24',
    fontSize: 9.5,
    fontWeight: '800',
    letterSpacing: 1.0,
    marginTop: 1,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.09)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
    borderRadius: 15,
    paddingHorizontal: 10,
    paddingVertical: 9,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#2563EB',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '900',
  },
  userMeta: {
    flex: 1,
  },
  userName: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '800',
  },
  rolePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 2,
  },
  roleDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#34D399',
  },
  userRole: {
    color: 'rgba(255, 255, 255, 0.78)',
    fontSize: 11,
    fontWeight: '600',
  },
  searchWrap: {
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 4,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 13,
    borderWidth: 1,
    paddingHorizontal: 11,
    height: 38,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    fontWeight: '500',
    paddingVertical: 0,
  },
  sectionHeader: {
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 4,
  },
  sectionLabel: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.9,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 10,
    paddingBottom: 16,
  },
  rootGroupCard: {
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'transparent',
    marginBottom: 4,
    overflow: 'hidden',
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 9,
    borderRadius: 13,
  },
  iconBadge: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  menuTitle: {
    fontSize: 13.5,
    fontWeight: '700',
  },
  rightMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginLeft: 6,
  },
  countChip: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  countChipText: {
    fontSize: 10,
    fontWeight: '700',
  },
  chevronWrap: {
    width: 24,
    height: 24,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  childrenWrap: {
    marginLeft: 24,
    paddingLeft: 9,
    paddingRight: 6,
    borderLeftWidth: 2,
    marginTop: 2,
    marginBottom: 8,
  },
  subGroupWrap: {
    marginTop: 3,
    marginBottom: 3,
  },
  subHeadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 7,
    paddingHorizontal: 8,
    borderRadius: 11,
    borderWidth: 1,
    gap: 8,
  },
  subHeadingIcon: {
    width: 26,
    height: 26,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subHeadingTitle: {
    flex: 1,
    fontSize: 12.5,
    fontWeight: '700',
  },
  subChildrenWrap: {
    marginLeft: 13,
    paddingLeft: 8,
    borderLeftWidth: 1.5,
    marginTop: 3,
    marginBottom: 2,
  },
  subMenuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6.5,
    paddingHorizontal: 7,
    borderRadius: 10,
    marginBottom: 2,
    gap: 9,
  },
  leafIconBadge: {
    width: 25,
    height: 25,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subMenuTitle: {
    flex: 1,
    fontSize: 12.5,
    fontWeight: '500',
  },
  emptyWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
    gap: 10,
  },
  emptyText: {
    color: BRAND_COLORS.textSecondaryLight,
    fontSize: 14,
  },
  footer: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 14,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  footerPill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    height: 44,
    borderRadius: 14,
  },
  footerBtnText: {
    fontSize: 13.5,
    fontWeight: '800',
  },
});
