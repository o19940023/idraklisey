import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { Alert, AppState, AppStateStatus } from 'react-native';
import { DrawerMenuItem, PORTAL_URLS, PortalUserInfo, RoleSwitchOption } from '@/constants/portal';
import {
  authenticateWithBiometrics,
  BiometricCapability,
  clearSavedCredentials,
  getBiometricCapability,
  getSavedCredentials,
  isBiometricEnabled,
  isBiometricPrompted,
  saveCredentials,
  SavedCredentials,
  setBiometricEnabled,
  setBiometricPrompted,
} from '@/lib/biometrics';

export interface NoRoleState {
  title: string;
  message: string;
  logoutUrl?: string;
}

export interface NativeMeetSession {
  code: string;
  title: string;
  hostName: string;
  isHost: boolean;
  isSuper?: boolean;
  isStealth?: boolean;
  identity: string;
  userName: string;
  wsUrl: string;
  shareUrl: string;
  requireApproval: boolean;
  nativeAuth: string;
  termsAccepted?: boolean;
}

interface PortalContextValue {
  menu: DrawerMenuItem[];
  setMenu: (items: DrawerMenuItem[]) => void;
  user: PortalUserInfo;
  setUser: React.Dispatch<React.SetStateAction<PortalUserInfo>>;
  selectedChildId: string | null;
  setSelectedChildId: (id: string | null) => void;
  roleOptions: RoleSwitchOption[];
  setRoleOptions: (roles: RoleSwitchOption[]) => void;
  pendingRoleSwitch: { kind: 'role' | 'guard'; value: string; ts: number } | null;
  triggerRoleSwitch: (kind: 'role' | 'guard', value: string) => void;
  clearPendingRoleSwitch: () => void;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  pendingUrl: { url: string; ts: number } | null;
  navigatePortalTo: (url: string) => void;
  isLoginRequired: boolean;
  setIsLoginRequired: (v: boolean) => void;
  noRoleState: NoRoleState | null;
  setNoRoleState: (state: NoRoleState | null) => void;
  loginError: string | null;
  setLoginError: (msg: string | null) => void;
  pendingLoginSubmission: (SavedCredentials & { enableBiometric: boolean; ts: number }) | null;
  submitNativeLogin: (creds: SavedCredentials, enableBiometric: boolean) => void;
  clearPendingLogin: () => void;
  biometricCapability: BiometricCapability;
  biometricEnabled: boolean;
  hasSavedCredentials: boolean;
  isAppLocked: boolean;
  unlockApp: () => Promise<boolean>;
  toggleBiometricLock: (enabled: boolean) => Promise<void>;
  performLogout: () => Promise<void>;
  activeNativeMeet: NativeMeetSession | null;
  openNativeMeet: (session: NativeMeetSession) => void;
  closeNativeMeet: () => void;
}

const PortalContext = createContext<PortalContextValue | null>(null);

export function PortalProvider({ children }: { children: React.ReactNode }) {
  const [menu, setMenu] = useState<DrawerMenuItem[]>([]);
  const [user, setUser] = useState<PortalUserInfo>({ name: '', role: '', unreadCount: 0 });
  const [selectedChildId, setSelectedChildId] = useState<string | null>(null);
  const [roleOptions, setRoleOptionsRaw] = useState<RoleSwitchOption[]>([]);
  const setRoleOptions = useCallback((roles: RoleSwitchOption[]) => {
    if (!Array.isArray(roles) || roles.length === 0) {
      setRoleOptionsRaw([]);
      return;
    }
    const map = new Map<string, RoleSwitchOption>();
    for (const r of roles) {
      const key = `${r.kind}:${(r.value || r.label || '').trim().toLowerCase()}`;
      const existing = map.get(key);
      if (!existing) {
        map.set(key, r);
      } else if (r.active && !existing.active) {
        map.set(key, { ...existing, active: true });
      }
    }
    setRoleOptionsRaw(Array.from(map.values()));
  }, []);
  const [pendingRoleSwitch, setPendingRoleSwitch] = useState<{
    kind: 'role' | 'guard';
    value: string;
    ts: number;
  } | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [pendingUrl, setPendingUrl] = useState<{ url: string; ts: number } | null>(null);
  const [activeNativeMeet, setActiveNativeMeet] = useState<NativeMeetSession | null>(null);
  const openNativeMeet = useCallback((session: NativeMeetSession) => {
    setActiveNativeMeet(session);
  }, []);
  const closeNativeMeet = useCallback(() => {
    setActiveNativeMeet(null);
  }, []);

  const [isLoginRequired, setIsLoginRequired] = useState(false);
  const [noRoleState, setNoRoleState] = useState<NoRoleState | null>(null);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [pendingLoginSubmission, setPendingLoginSubmission] = useState<
    (SavedCredentials & { enableBiometric: boolean; ts: number }) | null
  >(null);

  const [biometricCapability, setBiometricCapability] = useState<BiometricCapability>({
    available: false,
    label: 'Biometrik Giriş',
    types: [],
  });
  const [biometricEnabled, setBiometricEnabledState] = useState(false);
  const [biometricPrompted, setBiometricPromptedState] = useState(true);
  const [hasSavedCredentials, setHasSavedCredentials] = useState(false);
  const [isAppLocked, setIsAppLocked] = useState(false);

  const isAuthenticatingRef = useRef(false);
  const backgroundAtRef = useRef<number | null>(null);
  const promptShownInSessionRef = useRef(false);

  useEffect(() => {
    (async () => {
      const [cap, enabled, prompted, saved] = await Promise.all([
        getBiometricCapability(),
        isBiometricEnabled(),
        isBiometricPrompted(),
        getSavedCredentials(),
      ]);
      setBiometricCapability(cap);
      setBiometricEnabledState(enabled);
      setBiometricPromptedState(prompted);
      setHasSavedCredentials(!!saved);
      if (cap.available && enabled && saved) {
        setIsAppLocked(true);
      }
    })();
  }, []);

  // Tətbiq arxa plandan geri qayıdanda biometrik kilidi avtomatik aktiv et (iOS & Android)
  useEffect(() => {
    const sub = AppState.addEventListener('change', (nextState: AppStateStatus) => {
      if (nextState === 'background') {
        backgroundAtRef.current = Date.now();
      } else if (nextState === 'active') {
        const bgAt = backgroundAtRef.current;
        backgroundAtRef.current = null;
        const awayMs = bgAt ? Date.now() - bgAt : 0;
        if (
          awayMs > 2500 &&
          !isAuthenticatingRef.current &&
          biometricCapability.available &&
          biometricEnabled &&
          hasSavedCredentials &&
          !isLoginRequired
        ) {
          setIsAppLocked(true);
        }
      }
    });
    return () => sub.remove();
  }, [biometricCapability.available, biometricEnabled, hasSavedCredentials, isLoginRequired]);

  // İlk girişdə ana səhifə açılan kimi "Biometrik girişi aktivləşdirmək istəyirsiniz?" soruş
  useEffect(() => {
    if (
      promptShownInSessionRef.current ||
      isLoginRequired ||
      !!noRoleState ||
      isAppLocked ||
      !user.name ||
      !biometricCapability.available ||
      biometricEnabled ||
      biometricPrompted ||
      !hasSavedCredentials
    ) {
      return;
    }

    promptShownInSessionRef.current = true;
    const timer = setTimeout(() => {
      Alert.alert(
        `${biometricCapability.label} Aktivləşdirilsin?`,
        `Növbəti girişlərdə şifrə yazmadan ${biometricCapability.label} ilə avtomatik daxil olmaq istəyirsiniz?`,
        [
          {
            text: 'İndi yox',
            style: 'cancel',
            onPress: async () => {
              await setBiometricPrompted(true);
              setBiometricPromptedState(true);
            },
          },
          {
            text: 'Aktivləşdir',
            onPress: async () => {
              isAuthenticatingRef.current = true;
              try {
                const ok = await authenticateWithBiometrics(
                  `${biometricCapability.label} aktivləşdirilməsini təsdiqləyin`
                );
                await setBiometricPrompted(true);
                setBiometricPromptedState(true);
                if (ok) {
                  await setBiometricEnabled(true);
                  setBiometricEnabledState(true);
                }
              } finally {
                isAuthenticatingRef.current = false;
              }
            },
          },
        ]
      );
    }, 650);

    return () => clearTimeout(timer);
  }, [
    isLoginRequired,
    noRoleState,
    isAppLocked,
    user.name,
    biometricCapability.available,
    biometricCapability.label,
    biometricEnabled,
    biometricPrompted,
    hasSavedCredentials,
  ]);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const navigatePortalTo = useCallback((url: string) => {
    setIsDrawerOpen(false);
    setPendingUrl({ url, ts: Date.now() });
  }, []);

  const triggerRoleSwitch = useCallback((kind: 'role' | 'guard', value: string) => {
    setPendingRoleSwitch({ kind, value, ts: Date.now() });
  }, []);

  const clearPendingRoleSwitch = useCallback(() => {
    setPendingRoleSwitch(null);
  }, []);

  const submitNativeLogin = useCallback(
    async (creds: SavedCredentials, enableBiometric: boolean) => {
      setLoginError(null);
      await saveCredentials(creds);
      setHasSavedCredentials(true);
      if (enableBiometric) {
        await setBiometricEnabled(true);
        setBiometricEnabledState(true);
        await setBiometricPrompted(true);
        setBiometricPromptedState(true);
      }
      setPendingLoginSubmission({ ...creds, enableBiometric, ts: Date.now() });
    },
    []
  );

  const clearPendingLogin = useCallback(() => {
    setPendingLoginSubmission(null);
  }, []);

  const unlockApp = useCallback(async () => {
    if (isAuthenticatingRef.current) return false;
    isAuthenticatingRef.current = true;
    try {
      const ok = await authenticateWithBiometrics(`İdrak Liseyi (${biometricCapability.label})`);
      if (ok) {
        setIsAppLocked(false);
        if (isLoginRequired) {
          const saved = await getSavedCredentials();
          if (saved) {
            setPendingLoginSubmission({ ...saved, enableBiometric: true, ts: Date.now() });
          }
        }
        return true;
      }

      // Biometrik təsdiq keçməzsə / ləğv olunarsa -> Login (şifrə) ekranına yönləndir
      setIsAppLocked(false);
      setIsLoginRequired(true);
      setLoginError('Biometrik təsdiq alınmadı. Zəhmət olmasa giriş məlumatı və şifrə ilə daxil olun.');
      setPendingUrl({ url: PORTAL_URLS.logout, ts: Date.now() });
      return false;
    } finally {
      setTimeout(() => {
        isAuthenticatingRef.current = false;
      }, 400);
    }
  }, [biometricCapability.label, isLoginRequired]);

  const toggleBiometricLock = useCallback(
    async (enabled: boolean) => {
      if (enabled) {
        isAuthenticatingRef.current = true;
        try {
          const ok = await authenticateWithBiometrics(`${biometricCapability.label} aktivləşdirilsin`);
          if (!ok) return;
        } finally {
          isAuthenticatingRef.current = false;
        }
      }
      await setBiometricEnabled(enabled);
      setBiometricEnabledState(enabled);
      await setBiometricPrompted(true);
      setBiometricPromptedState(true);
    },
    [biometricCapability.label]
  );

  const performLogout = useCallback(async () => {
    setIsDrawerOpen(false);
    setIsAppLocked(false);
    promptShownInSessionRef.current = false;
    await clearSavedCredentials();
    setBiometricEnabledState(false);
    setBiometricPromptedState(false);
    setHasSavedCredentials(false);
    setMenu([]);
    setRoleOptions([]);
    setUser({ name: '', role: '', unreadCount: 0 });
    setPendingUrl({ url: PORTAL_URLS.logout, ts: Date.now() });
  }, []);

  return (
    <PortalContext.Provider
      value={{
        menu,
        setMenu,
        user,
        setUser,
        selectedChildId,
        setSelectedChildId,
        roleOptions,
        setRoleOptions,
        pendingRoleSwitch,
        triggerRoleSwitch,
        clearPendingRoleSwitch,
        isDrawerOpen,
        openDrawer,
        closeDrawer,
        pendingUrl,
        navigatePortalTo,
        isLoginRequired,
        setIsLoginRequired,
        noRoleState,
        setNoRoleState,
        loginError,
        setLoginError,
        pendingLoginSubmission,
        submitNativeLogin,
        clearPendingLogin,
        biometricCapability,
        biometricEnabled,
        hasSavedCredentials,
        isAppLocked,
        unlockApp,
        toggleBiometricLock,
        performLogout,
        activeNativeMeet,
        openNativeMeet,
        closeNativeMeet,
      }}>
      {children}
    </PortalContext.Provider>
  );
}

export function usePortal(): PortalContextValue {
  const ctx = useContext(PortalContext);
  if (!ctx) {
    throw new Error('usePortal must be used inside PortalProvider');
  }
  return ctx;
}
