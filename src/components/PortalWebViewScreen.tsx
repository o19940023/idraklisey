import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Animated,
  BackHandler,
  Easing,
  Linking,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { WebView, WebViewMessageEvent, WebViewNavigation, WebViewProps } from 'react-native-webview';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import * as WebBrowser from 'expo-web-browser';
import * as Notifications from 'expo-notifications';
import * as SecureStore from 'expo-secure-store';
import Constants from 'expo-constants';
import { useFocusEffect, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GlassView, isLiquidGlassAvailable } from 'expo-glass-effect';
import { NativeDashboardHero } from '@/components/NativeDashboardHero';
import { BRAND_COLORS, PORTAL_BASE_URL, PORTAL_URLS } from '@/constants/portal';
import { usePortal } from '@/context/PortalContext';
import {
  buildAutoLoginScript,
  buildHomeHubScript,
  buildInjectedAfterLoadScript,
  buildInjectedBeforeLoadScript,
  buildRoleSwitchScript,
} from '@/lib/mobile-injector';
import {
  buildPushTokenRegistrationScript,
  requestAndFetchPushTokens,
} from '@/lib/pushNotifications';
import { getSavedCredentials } from '@/lib/biometrics';

const NativeWebView = WebView as unknown as React.ForwardRefExoticComponent<
  WebViewProps & React.RefAttributes<WebView>
>;

interface PortalWebViewScreenProps {
  initialUrl: string;
  defaultTitle: string;
  listenToDrawerNav?: boolean;
}

export function PortalWebViewScreen({
  initialUrl,
  defaultTitle,
  listenToDrawerNav = false,
}: PortalWebViewScreenProps) {
  const webViewRef = useRef<WebView>(null);
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';

  const {
    openDrawer,
    setMenu,
    setUser,
    setSelectedChildId,
    setRoleOptions,
    user,
    pendingUrl,
    pendingRoleSwitch,
    clearPendingRoleSwitch,
    setIsLoginRequired,
    isLoginRequired,
    noRoleState,
    setNoRoleState,
    setLoginError,
    pendingLoginSubmission,
    clearPendingLogin,
    openNativeMeet,
  } = usePortal();

  const router = useRouter();
  const [isFocused, setIsFocused] = useState(listenToDrawerNav);
  const [title, setTitle] = useState(defaultTitle);
  const [isDashboardPage, setIsDashboardPage] = useState(listenToDrawerNav);
  const [canGoBack, setCanGoBack] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isPageMaskVisible, setIsPageMaskVisible] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const maskSafetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const hidePageMask = useCallback(() => {
    if (maskSafetyTimerRef.current) {
      clearTimeout(maskSafetyTimerRef.current);
      maskSafetyTimerRef.current = null;
    }
    setIsPageMaskVisible(false);
  }, []);

  const insets = useSafeAreaInsets();
  const [heroMeasuredHeight, setHeroMeasuredHeight] = useState<number>(264);
  const heroCollapsedRef = useRef(false);
  const lastScrollYRef = useRef(0);
  const lastNativeScrollTsRef = useRef(0);
  const lastToggleTsRef = useRef(0);
  const lastAutoReloginRef = useRef(0);
  const lastHubInjectedRef = useRef<string>('');
  const collapseAnim = useRef(new Animated.Value(0)).current;

  const setCollapsedSmooth = useCallback(
    (next: boolean) => {
      if (heroCollapsedRef.current === next) return;
      heroCollapsedRef.current = next;
      lastToggleTsRef.current = Date.now();
      Animated.timing(collapseAnim, {
        toValue: next ? 1 : 0,
        duration: 240,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }).start();
    },
    [collapseAnim]
  );

  const handleWebViewNativeScroll = useCallback(
    (e: { nativeEvent?: { contentOffset?: { y?: number } } }) => {
      if (!listenToDrawerNav || !isDashboardPage) return;
      const y = Number(e?.nativeEvent?.contentOffset?.y ?? 0);
      lastNativeScrollTsRef.current = Date.now();
      lastScrollYRef.current = y;
      if (y > 32 && !heroCollapsedRef.current) {
        setCollapsedSmooth(true);
      } else if (y <= 14 && heroCollapsedRef.current) {
        setCollapsedSmooth(false);
      }
    },
    [isDashboardPage, listenToDrawerNav, setCollapsedSmooth]
  );

  useFocusEffect(
    useCallback(() => {
      setIsFocused(true);
      if (!isLoading) {
        hidePageMask();
      }
      return () => setIsFocused(false);
    }, [hidePageMask, isLoading])
  );

  // Memoize source & lightweight core beforeLoad script so WebView NEVER spuriously reloads
  const webSource = useMemo(() => ({ uri: initialUrl }), [initialUrl]);
  const beforeLoadJs = useMemo(() => buildInjectedBeforeLoadScript(), []);

  // Track the REAL current URL of the WebView (updated on every nav change & PAGE_READY)
  const liveUrlRef = useRef(initialUrl);

  const navigateWebTo = useCallback((url: string) => {
    if (!url) return;
    setHasError(false);
    liveUrlRef.current = url;
    webViewRef.current?.injectJavaScript(
      `window.location.href = ${JSON.stringify(url)}; true;`
    );
  }, []);

  useEffect(() => {
    if (listenToDrawerNav && pendingUrl?.url) {
      navigateWebTo(pendingUrl.url);
    }
  }, [listenToDrawerNav, pendingUrl, navigateWebTo]);

  useEffect(() => {
    if (!pendingLoginSubmission) return;
    const js = buildAutoLoginScript(
      pendingLoginSubmission.loginType,
      pendingLoginSubmission.loginValue,
      pendingLoginSubmission.password
    );
    webViewRef.current?.injectJavaScript(js);
  }, [pendingLoginSubmission]);

  useEffect(() => {
    if (!listenToDrawerNav || !pendingRoleSwitch) return;
    const js = buildRoleSwitchScript(pendingRoleSwitch.kind, pendingRoleSwitch.value);
    webViewRef.current?.injectJavaScript(js);
    clearPendingRoleSwitch();
  }, [listenToDrawerNav, pendingRoleSwitch, clearPendingRoleSwitch]);

  // Yeni tətbiq versiyasında (məs: 2.0.2 -> 2.0.3) köhnə WebView keşini yalnız 1 dəfə təmizlə
  useEffect(() => {
    if (!listenToDrawerNav) return;
    const ver = `${Constants.expoConfig?.version || '2.0.4'}-${Constants.expoConfig?.ios?.buildNumber || Constants.expoConfig?.android?.versionCode || '55'}`;
    const cacheKey = 'idrak_webview_cache_ver';
    (async () => {
      try {
        const prev = await SecureStore.getItemAsync(cacheKey);
        if (prev !== ver) {
          (webViewRef.current as unknown as { clearCache?: (disk: boolean) => void } | null)?.clearCache?.(true);
          webViewRef.current?.injectJavaScript(
            `(function(){try{if(window.caches&&caches.keys){caches.keys().then(function(ks){ks.forEach(function(k){caches.delete(k);});});}}catch(e){}})();true;`
          );
          await SecureStore.setItemAsync(cacheKey, ver);
        }
      } catch {
        // ignore SecureStore errors
      }
    })();
  }, [listenToDrawerNav]);

  // İstifadəçi daxil olduqda push bildiriş tokenini (FCM + Expo) serverə qeydiyyat et
  const pushRegisteredForUserRef = useRef<string>('');
  useEffect(() => {
    if (!listenToDrawerNav || isLoginRequired || !!noRoleState || !user.name) {
      if (isLoginRequired) {
        pushRegisteredForUserRef.current = '';
      }
      return;
    }
    const userKey = `${user.name}|${user.role}`;
    if (pushRegisteredForUserRef.current === userKey) return;
    pushRegisteredForUserRef.current = userKey;

    (async () => {
      const tokens = await requestAndFetchPushTokens();
      if (tokens && webViewRef.current) {
        webViewRef.current.injectJavaScript(buildPushTokenRegistrationScript(tokens));
      }
    })();
  }, [listenToDrawerNav, isLoginRequired, noRoleState, user.name, user.role]);

  const pendingNotifUrlRef = useRef<string | null>(null);
  const webLoadedOnceRef = useRef<boolean>(false);

  // Bildirişə klikləyəndə (tətbiq bağlı və ya açıq olsa da) uyğun səhifəni aç
  useEffect(() => {
    if (!listenToDrawerNav) return;

    const openNotificationTarget = (response: Notifications.NotificationResponse | null) => {
      if (!response) return;
      const data = response.notification?.request?.content?.data as Record<string, unknown> | undefined;
      const rawUrl = String(data?.url || data?.link || data?.external_url || '').trim();
      const targetUrl = rawUrl
        ? rawUrl.startsWith('http')
          ? rawUrl
          : `${PORTAL_BASE_URL}${rawUrl.startsWith('/') ? '' : '/'}${rawUrl}`
        : PORTAL_URLS.notifications;

      // Portaldan kənar xarici linkdirsə (məs: idrak.edu.az) birbaşa Safari/Brauzerdə aç
      if (targetUrl.startsWith('http') && !targetUrl.startsWith(PORTAL_BASE_URL)) {
        Linking.openURL(targetUrl).catch(() => {});
        return;
      }

      // Digər tab-da olsa belə Ana Səhifə WebView-ə keç və görüş/səhifəni aç
      try {
        router.navigate('/');
      } catch {}

      if (webLoadedOnceRef.current && !isLoginRequired) {
        navigateWebTo(targetUrl);
      } else {
        pendingNotifUrlRef.current = targetUrl;
      }
    };

    Notifications.getLastNotificationResponseAsync()
      .then((last) => {
        if (last) openNotificationTarget(last);
      })
      .catch(() => {});

    const sub = Notifications.addNotificationResponseReceivedListener((response) => {
      openNotificationTarget(response);
    });

    return () => sub.remove();
  }, [listenToDrawerNav, navigateWebTo]);

  const handleSmartBack = useCallback(() => {
    const normalizePath = (u: string) =>
      (u || '')
        .replace(/^https?:\/\/[^/]+/, '')
        .split('?')[0]
        .split('#')[0]
        .replace(/\/+$/, '');

    const path = normalizePath(liveUrlRef.current);
    const initPath = normalizePath(initialUrl);

    // If on Home tab already at dashboard -> let OS handle back
    if (listenToDrawerNav && /^\/panel(\/dashboard)?$/.test(path)) {
      return false;
    }

    // If on a secondary tab (Cədvəl / Qeydlər / Tapşırıqlar) at its own root page -> jump cleanly to Ana Səhifə tab
    if (!listenToDrawerNav && (path === initPath || !canGoBack)) {
      router.navigate('/');
      return true;
    }

    // Top-level module pages on Home tab -> 1 single tap returns directly to Dashboard (skipping filter/redirect loops!)
    const isTopModule =
      /^\/(?:panel|gopanel)\/(?:employees|notifications|tickets|profile|clubs-catalog|parent\/(?:weekly-menu|contracts)|academic\/(?:notes|teachers\/classes|classes|parallel-lessons|operations\/attendance|operations\/assignments|journal|scheduling|schedules|students|students\/admissions|parents|library\/(?:books|loans|book-reservations|categories)|finance\/student-invoices|finance\/student-payments|transitions\/exceptions|graduations|subjects|teachers\/statistics\/[^/]+))$/.test(
        path
      );

    if (listenToDrawerNav && isTopModule) {
      navigateWebTo(PORTAL_URLS.dashboard);
      return true;
    }

    if (canGoBack && webViewRef.current) {
      webViewRef.current.goBack();
      return true;
    }

    if (listenToDrawerNav) {
      navigateWebTo(PORTAL_URLS.dashboard);
      return true;
    }

    router.navigate('/');
    return true;
  }, [canGoBack, initialUrl, listenToDrawerNav, navigateWebTo, router]);

  useEffect(() => {
    if (Platform.OS !== 'android' || !isFocused) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      return handleSmartBack();
    });
    return () => sub.remove();
  }, [handleSmartBack, isFocused]);

  const handleDownload = useCallback(async (url: string, filename: string) => {
    try {
      setIsDownloading(true);
      const safeName = (filename || 'fayl').replace(/[^a-zA-Z0-9._-]/g, '_');
      const localUri = `${FileSystem.cacheDirectory}${Date.now()}_${safeName}`;
      const res = await FileSystem.downloadAsync(url, localUri);
      if (res.status >= 200 && res.status < 300) {
        const canShare = await Sharing.isAvailableAsync();
        if (canShare) {
          await Sharing.shareAsync(res.uri);
        } else {
          await WebBrowser.openBrowserAsync(url);
        }
      } else {
        await WebBrowser.openBrowserAsync(url);
      }
    } catch {
      Alert.alert('Yükləmə xətası', 'Fayl yüklənə bilmədi. Zəhmət olmasa yenidən cəhd edin.');
    } finally {
      setIsDownloading(false);
    }
  }, []);

  const handleMessage = useCallback(
    (event: WebViewMessageEvent) => {
      try {
        const msg = JSON.parse(event.nativeEvent.data);
        if (msg.type === 'MOBILE_UI_READY') {
          hidePageMask();
          return;
        }
        if (msg.type === 'OPEN_NATIVE_MEET' && msg.code && msg.nativeAuth) {
          hidePageMask();
          openNativeMeet({
            code: String(msg.code),
            title: String(msg.title || 'İdrak Meet'),
            hostName: String(msg.hostName || ''),
            isHost: Boolean(msg.isHost),
            isSuper: Boolean(msg.isSuper),
            isStealth: Boolean(msg.isStealth),
            identity: String(msg.identity || ''),
            userName: String(msg.userName || ''),
            wsUrl: String(msg.wsUrl || 'wss://portal.idrak.edu.az/livekit'),
            shareUrl: String(msg.shareUrl || `https://portal.idrak.edu.az/meet/${msg.code}`),
            requireApproval: Boolean(msg.requireApproval),
            nativeAuth: String(msg.nativeAuth),
          });
          navigateWebTo(`${PORTAL_BASE_URL}/panel/meet`);
          return;
        }
        if (msg.type === 'LOGIN_PAGE') {
          hidePageMask();
          setNoRoleState(null);
          if (msg.error) {
            setIsLoginRequired(true);
            setLoginError(String(msg.error));
            clearPendingLogin();
            return;
          }
          // Sessiya vaxtı bitdikdə (40 dəq timeout və ya rol dəyişikliyi yönləndirməsi)
          // saxlanılmış giriş məlumatı varsa istifadəçini atmadan sessiyanı səssiz yenilə
          const now = Date.now();
          if (now - lastAutoReloginRef.current > 20000) {
            lastAutoReloginRef.current = now;
            getSavedCredentials().then((saved) => {
              if (saved && saved.password && webViewRef.current) {
                const js = buildAutoLoginScript(saved.loginType, saved.loginValue, saved.password);
                webViewRef.current.injectJavaScript(js);
              } else {
                setIsLoginRequired(true);
              }
            });
            return;
          }
          setIsLoginRequired(true);
          return;
        }
        if (msg.type === 'NO_ROLE_REQUIRED') {
          hidePageMask();
          setIsLoginRequired(false);
          setLoginError(null);
          clearPendingLogin();
          if (msg.userName) {
            setUser({ name: String(msg.userName), role: '', unreadCount: 0 });
          }
          setNoRoleState({
            title: String(msg.title || 'Sizin İcazəniz Yoxdur'),
            message: String(msg.message || ''),
            logoutUrl: msg.logoutUrl ? String(msg.logoutUrl) : undefined,
          });
          return;
        }
        if (msg.type === 'PAGE_READY') {
          setNoRoleState(null);
          setIsLoginRequired(false);
          setLoginError(null);
          clearPendingLogin();
          setTimeout(() => hidePageMask(), 220);
          if (msg.url) {
            liveUrlRef.current = String(msg.url);
          }
          if (typeof msg.isDashboard === 'boolean') {
            setIsDashboardPage(msg.isDashboard);
            if (msg.isDashboard && heroMeasuredHeight > 100) {
              syncHeroPaddingToWeb(heroMeasuredHeight);
            }
            if (msg.isDashboard) {
              webViewRef.current?.injectJavaScript(buildHomeHubScript(String(msg.url || liveUrlRef.current)));
            }
          }
          if (msg.pageTitle) {
            setTitle(String(msg.pageTitle));
          }
          if (Array.isArray(msg.menu) && msg.menu.length > 0) {
            setMenu(msg.menu);
          }
          if (Array.isArray(msg.roles)) {
            setRoleOptions(msg.roles);
          }
          if (msg.user && (msg.user.name || msg.user.role)) {
            setUser({
              name: String(msg.user.name || ''),
              role: String(msg.user.role || ''),
              unreadCount: Number(msg.user.unreadCount || 0),
            });
          }
          return;
        }
        if (msg.type === 'SCROLL_Y' && listenToDrawerNav) {
          const y = Number(msg.y || 0);
          lastScrollYRef.current = y;
          if (Platform.OS === 'ios') {
            // On iOS, native UIScrollView onScroll + GPU Animated.timing avoids WKWebView IPC stutter.
            // Only use JS SCROLL_Y as a smooth hysteresis fallback if native onScroll hasn't fired recently.
            if (Date.now() - lastNativeScrollTsRef.current > 350) {
              if (y > 32 && !heroCollapsedRef.current) {
                setCollapsedSmooth(true);
              } else if (y <= 14 && heroCollapsedRef.current) {
                setCollapsedSmooth(false);
              }
            }
            return;
          }
          const collapsedH = Math.max(insets.top, 20) + 52;
          const maxCollapse = Math.max(1, heroMeasuredHeight - collapsedH);
          const progress = Math.min(1, Math.max(0, y / maxCollapse));
          collapseAnim.setValue(progress);
          heroCollapsedRef.current = progress >= 0.95;
          return;
        }
        if (msg.type === 'PARENT_CHILD_CHANGED' && msg.childId) {
          setSelectedChildId(String(msg.childId));
          return;
        }
        if (msg.type === 'DOWNLOAD_FILE' && msg.url) {
          handleDownload(String(msg.url), String(msg.filename || 'fayl'));
          return;
        }
        if (msg.type === 'HAPTIC') {
          const style = String(msg.style || 'light');
          if (style === 'selection') {
            Haptics.selectionAsync();
          } else {
            const feedback =
              style === 'medium'
                ? Haptics.ImpactFeedbackStyle.Medium
                : style === 'heavy'
                  ? Haptics.ImpactFeedbackStyle.Heavy
                  : Haptics.ImpactFeedbackStyle.Light;
            Haptics.impactAsync(feedback);
          }
        }
      } catch {
        // Ignore non-JSON messages
      }
    },
    [clearPendingLogin, handleDownload, listenToDrawerNav, setCollapsedSmooth, setIsLoginRequired, setLoginError, setMenu, setNoRoleState, setRoleOptions, setUser]
  );

  const handleNavChange = useCallback(
    (navState: WebViewNavigation) => {
      setCanGoBack(navState.canGoBack);
      if (navState.url && navState.url !== 'about:blank') {
        liveUrlRef.current = navState.url;
        const path = navState.url.replace(/^https?:\/\/[^/]+/, '').split('?')[0].split('#')[0];
        if (path && path !== 'about:blank') {
          const nextDash = /^\/panel(\/dashboard)?\/?$/.test(path);
          setIsDashboardPage(nextDash);
          if (!nextDash) {
            setCollapsedSmooth(false);
          }
        }
      }
    },
    [setCollapsedSmooth]
  );

  const handleShouldStartLoad = useCallback((req: { url: string }) => {
    const url = req.url || '';
    if (!url || url === 'about:blank' || url.startsWith('data:') || url.startsWith('blob:')) {
      return true;
    }
    if (url.startsWith(PORTAL_BASE_URL) || url.includes('idrak.edu.az')) {
      return true;
    }
    WebBrowser.openBrowserAsync(url);
    return false;
  }, []);

  const useGlass = Platform.OS === 'ios' && isLiquidGlassAvailable();
  const HeaderContainer = useGlass ? GlassView : View;
  const showFlutterHero = listenToDrawerNav && isDashboardPage;

  const syncHeroPaddingToWeb = useCallback((h: number) => {
    if (!h || h < 80) return;
    const pad = Math.round(h + 4);
    webViewRef.current?.injectJavaScript(`
      (function(){
        document.documentElement.style.setProperty('--idrak-hero-h', '${pad}px');
        var pc = document.querySelector('.page-content.dashboard-page');
        if (pc) pc.style.setProperty('padding-top', '${pad}px', 'important');
      })();
      true;
    `);
  }, []);

  useEffect(() => {
    if (showFlutterHero && heroMeasuredHeight > 100) {
      syncHeroPaddingToWeb(heroMeasuredHeight);
    }
  }, [showFlutterHero, heroMeasuredHeight, syncHeroPaddingToWeb]);

  return (
    <View style={[styles.root, { backgroundColor: isDark ? BRAND_COLORS.surfaceDark : '#F4F6FB' }]}>
      {isFocused && !isLoginRequired && !noRoleState && (
        <StatusBar style="light" />
      )}
      {showFlutterHero ? (
        <View
          pointerEvents="box-none"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 25,
          }}>
          <NativeDashboardHero
            isOnline={!hasError}
            collapseAnim={collapseAnim}
            heroHeight={heroMeasuredHeight}
            onHeroLayout={(h) => {
              if (!heroCollapsedRef.current && Math.abs(h - heroMeasuredHeight) > 4) {
                setHeroMeasuredHeight(h);
                syncHeroPaddingToWeb(h);
              }
            }}
            onOpenNotifications={() => navigateWebTo(PORTAL_URLS.notifications)}
          />
        </View>
      ) : (
        <View
          style={[
            styles.headerWrap,
            {
              backgroundColor: '#081028',
            },
          ]}>
          <SafeAreaView edges={['top']}>
            <View style={styles.headerBar}>
              {canGoBack || !listenToDrawerNav ? (
                <TouchableOpacity
                  onPress={() => {
                    Haptics.selectionAsync();
                    handleSmartBack();
                  }}
                  style={styles.darkGlassBtn}>
                  <Ionicons name="chevron-back" size={21} color="#FFFFFF" />
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    openDrawer();
                  }}
                  style={styles.darkGlassBtn}>
                  <Ionicons name="menu-outline" size={22} color="#FFFFFF" />
                </TouchableOpacity>
              )}

              <View style={styles.titleBox}>
                <Text numberOfLines={1} style={[styles.headerTitle, { color: '#FFFFFF' }]}>
                  {title}
                </Text>
                <Text numberOfLines={1} style={[styles.headerSub, { color: 'rgba(148, 163, 184, 0.92)' }]}>
                  {user.role ? `${user.role} • İdrak Liseyi` : 'İdrak Liseyi'}
                </Text>
              </View>

              <View style={styles.rightActions}>
                <TouchableOpacity
                  onPress={() => {
                    Haptics.selectionAsync();
                    navigateWebTo(PORTAL_URLS.notifications);
                  }}
                  style={styles.darkGlassBtn}>
                  <Ionicons name="notifications-outline" size={19} color="#FFFFFF" />
                  {user.unreadCount > 0 && (
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>
                        {user.unreadCount > 9 ? '9+' : user.unreadCount}
                      </Text>
                    </View>
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => {
                    Haptics.selectionAsync();
                    setHasError(false);
                    webViewRef.current?.reload();
                  }}
                  style={styles.darkGlassBtn}>
                  <Ionicons name="refresh-outline" size={19} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
            </View>
          </SafeAreaView>
        </View>
      )}

      {/* Portal Content */}
      <View style={styles.webWrap}>
        {hasError ? (
          <View style={styles.errorState}>
            <Ionicons name="cloud-offline-outline" size={56} color={BRAND_COLORS.textSecondaryLight} />
            <Text style={[styles.errorTitle, { color: isDark ? BRAND_COLORS.textPrimaryDark : BRAND_COLORS.textPrimaryLight }]}>
              İnternet bağlantısı yoxdur
            </Text>
            <Text style={styles.errorSub}>
              Şəbəkə bağlantınızı yoxlayın və yenidən cəhd edin.
            </Text>
            <TouchableOpacity
              onPress={() => {
                setHasError(false);
                webViewRef.current?.reload();
              }}
              style={styles.retryBtn}>
              <Text style={styles.retryText}>Yenidən cəhd et</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <NativeWebView
            ref={webViewRef}
            source={webSource}
            style={styles.webview}
            sharedCookiesEnabled
            thirdPartyCookiesEnabled
            domStorageEnabled
            javaScriptEnabled
            // Cache: JS/CSS assetlərini keşdə saxla ki, səhifə keçidləri ani və stabil işləsin.
            cacheEnabled={true}
            cacheMode="LOAD_DEFAULT"
            userAgent={`${Platform.OS === 'ios' ? 'iOS' : 'Android'}-IdrakLiseyi/${Constants.expoConfig?.version || '2.0.4'}`}
            scrollEnabled
            nestedScrollEnabled
            overScrollMode="always"
            bounces={Platform.OS === 'ios'}
            pullToRefreshEnabled={Platform.OS === 'ios'}
            allowsBackForwardNavigationGestures
            allowsInlineMediaPlayback
            startInLoadingState={false}
            injectedJavaScriptBeforeContentLoaded={`window.__IDRAK_NATIVE_MEET_V1__ = true; ${beforeLoadJs}`}
            onScroll={Platform.OS === 'ios' ? handleWebViewNativeScroll : undefined}
            onMessage={handleMessage}
            onNavigationStateChange={handleNavChange}
            onShouldStartLoadWithRequest={handleShouldStartLoad}
            onLoadStart={() => {
              setIsLoading(true);
              if (maskSafetyTimerRef.current) {
                clearTimeout(maskSafetyTimerRef.current);
              }
              // Reset hub dedup only when actually navigating to a DIFFERENT url,
              // so a same-page onLoadEnd (e.g. hash change) never re-injects the hub.
              lastHubInjectedRef.current = '';
              setIsPageMaskVisible(true);
              // Safety net if iOS WKWebView bfcache / back-swipe fires onLoadStart without onLoadEnd
              maskSafetyTimerRef.current = setTimeout(() => {
                setIsLoading(false);
                setIsPageMaskVisible(false);
                maskSafetyTimerRef.current = null;
              }, 3500);
            }}
            onLoadEnd={(syntheticEvent) => {
              setIsLoading(false);
              webLoadedOnceRef.current = true;
              const loadedUrl = syntheticEvent?.nativeEvent?.url || liveUrlRef.current || initialUrl;
              liveUrlRef.current = loadedUrl;
              if (
                pendingNotifUrlRef.current &&
                !loadedUrl.includes('/auth/login') &&
                loadedUrl !== pendingNotifUrlRef.current
              ) {
                const target = pendingNotifUrlRef.current;
                pendingNotifUrlRef.current = null;
                navigateWebTo(target);
                return;
              }
              webViewRef.current?.injectJavaScript(buildInjectedAfterLoadScript(loadedUrl));
              // Independent home hub injection (runs even if the main after-load script throws)
              // Inject ONCE per navigation: repeated injections re-run module init and
              // visibly restart the dashboard (double-reload flash on Home).
              const hubJs = buildHomeHubScript(loadedUrl);
              const hubKey = `${loadedUrl}|${hubJs.length}`;
              if (hubKey !== lastHubInjectedRef.current) {
                lastHubInjectedRef.current = hubKey;
                webViewRef.current?.injectJavaScript(hubJs);
              }
              if (maskSafetyTimerRef.current) {
                clearTimeout(maskSafetyTimerRef.current);
              }
              // Maske MOBILE_UI_READY'ye kadar kalir; bu guvenlik suresi
              // yalnizca script sessizce patlarsa devreye girer (eski sayfa flaşını önler).
              maskSafetyTimerRef.current = setTimeout(() => {
                setIsPageMaskVisible(false);
                maskSafetyTimerRef.current = null;
              }, 1400);
              if (heroMeasuredHeight > 100) {
                syncHeroPaddingToWeb(heroMeasuredHeight);
                setTimeout(() => syncHeroPaddingToWeb(heroMeasuredHeight), 150);
                setTimeout(() => syncHeroPaddingToWeb(heroMeasuredHeight), 450);
              }
            }}
            onError={() => {
              setIsLoading(false);
              hidePageMask();
              setHasError(true);
            }}
          />
        )}

        {isPageMaskVisible && !hasError && !isLoginRequired && !noRoleState && (
          <View
            pointerEvents="auto"
            style={[
              StyleSheet.absoluteFill,
              {
                backgroundColor: isDark ? BRAND_COLORS.surfaceDark : '#F4F6FB',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 18,
              },
            ]}>
            <ActivityIndicator size="large" color={BRAND_COLORS.royal} />
          </View>
        )}

        {(isLoading || isDownloading) && !isPageMaskVisible && !hasError && (
          <View pointerEvents="none" style={styles.loadingBar}>
            <ActivityIndicator size="small" color={BRAND_COLORS.royal} />
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  headerWrap: {
    zIndex: 10,
  },
  headerBar: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    gap: 8,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  darkGlassBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleBox: {
    flex: 1,
    paddingHorizontal: 4,
  },
  headerTitle: {
    fontSize: 17.5,
    fontWeight: '800',
    letterSpacing: -0.35,
  },
  headerSub: {
    fontSize: 11.5,
    fontWeight: '600',
    marginTop: 1,
  },
  rightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  badge: {
    position: 'absolute',
    top: 5,
    right: 5,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: BRAND_COLORS.danger,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 9.5,
    fontWeight: '800',
  },
  webWrap: {
    flex: 1,
  },
  webview: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  loadingBar: {
    position: 'absolute',
    top: 10,
    right: 14,
    backgroundColor: 'rgba(255,255,255,0.9)',
    padding: 6,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  errorState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: '800',
    marginTop: 14,
  },
  errorSub: {
    fontSize: 13.5,
    color: BRAND_COLORS.textSecondaryLight,
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 20,
  },
  retryBtn: {
    backgroundColor: BRAND_COLORS.royal,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 14,
  },
  retryText: {
    color: '#FFFFFF',
    fontSize: 14.5,
    fontWeight: '800',
  },
});
