import { Linking, Platform } from 'react-native';
import Constants from 'expo-constants';
import { PORTAL_BASE_URL } from '@/constants/portal';

const ANDROID_PACKAGE = Constants.expoConfig?.android?.package || 'az.idrak.liseyi';
const IOS_BUNDLE_ID = Constants.expoConfig?.ios?.bundleIdentifier || 'az.idrak.liseyi.public';

export const STORE_URLS = {
  androidMarket: `market://details?id=${ANDROID_PACKAGE}`,
  androidWeb: `https://play.google.com/store/apps/details?id=${ANDROID_PACKAGE}`,
  iosSearch: `https://apps.apple.com/search?term=Idrak+Liseyi`,
} as const;

export interface AppUpdateInfo {
  currentVersion: string;
  latestVersion: string;
  updateAvailable: boolean;
  forceUpdate: boolean;
  storeUrl: string;
  message?: string;
}

/**
 * Compares two semantic version strings (e.g. "2.0.0" vs "2.1.3").
 * Returns -1 if a < b, 0 if a === b, 1 if a > b.
 */
export function compareSemver(a: string, b: string): number {
  const pa = String(a || '0')
    .replace(/^v/i, '')
    .split('.')
    .map((n) => parseInt(n, 10) || 0);
  const pb = String(b || '0')
    .replace(/^v/i, '')
    .split('.')
    .map((n) => parseInt(n, 10) || 0);
  const len = Math.max(pa.length, pb.length, 3);
  for (let i = 0; i < len; i++) {
    const va = pa[i] ?? 0;
    const vb = pb[i] ?? 0;
    if (va < vb) return -1;
    if (va > vb) return 1;
  }
  return 0;
}

async function fetchWithTimeout(url: string, timeoutMs = 4000): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Checks for a newer app version using:
 *  1) Portal backend endpoint (/api/mobile/version) if available
 *  2) Live App Store Lookup API (iOS) / Play Store metadata fallback (Android)
 */
export async function checkForAppUpdate(): Promise<AppUpdateInfo | null> {
  let bundledVersion = '2.0.6';
  try {
    bundledVersion = String(require('../../app.json')?.expo?.version || '2.0.6');
  } catch {
    bundledVersion = '2.0.6';
  }
  const currentVersion = Constants.expoConfig?.version || bundledVersion;
  const defaultStoreUrl =
    Platform.OS === 'ios' ? STORE_URLS.iosSearch : STORE_URLS.androidWeb;

  // 1. Primary: Backend version control endpoint (supports force_update & custom messages)
  try {
    const res = await fetchWithTimeout(
      `${PORTAL_BASE_URL}/api/mobile/version?platform=${Platform.OS}&version=${encodeURIComponent(currentVersion)}`,
      3500
    );
    if (res.ok) {
      const data = await res.json();
      const latestVersion = String(
        (Platform.OS === 'ios' ? data?.ios_version : data?.android_version) ||
          data?.latest_version ||
          data?.version ||
          ''
      ).trim();
      const minVersion = String(
        (Platform.OS === 'ios' ? data?.ios_min_version : data?.android_min_version) ||
          data?.min_version ||
          ''
      ).trim();

      if (latestVersion) {
        const isOutdated = compareSemver(currentVersion, latestVersion) < 0;
        const isBelowMin = minVersion ? compareSemver(currentVersion, minVersion) < 0 : false;
        const forceUpdate = Boolean(data?.force_update) || isBelowMin;
        const storeUrl =
          (Platform.OS === 'ios' ? data?.ios_url : data?.android_url) ||
          data?.store_url ||
          defaultStoreUrl;

        return {
          currentVersion,
          latestVersion,
          updateAvailable: isOutdated || isBelowMin,
          forceUpdate,
          storeUrl: String(storeUrl),
          message: data?.message ? String(data.message) : undefined,
        };
      }
    }
  } catch {
    // Fallback to live store lookup below
  }

  // 2. Fallback: Live Apple App Store Lookup API (iOS)
  if (Platform.OS === 'ios') {
    try {
      const res = await fetchWithTimeout(
        `https://itunes.apple.com/lookup?bundleId=${encodeURIComponent(IOS_BUNDLE_ID)}&t=${Date.now()}`,
        4000
      );
      if (res.ok) {
        const json = await res.json();
        const item = Array.isArray(json?.results) ? json.results[0] : null;
        if (item?.version) {
          const latestVersion = String(item.version);
          const updateAvailable = compareSemver(currentVersion, latestVersion) < 0;
          return {
            currentVersion,
            latestVersion,
            updateAvailable,
            forceUpdate: false,
            storeUrl: item.trackViewUrl ? String(item.trackViewUrl) : STORE_URLS.iosSearch,
          };
        }
      }
    } catch {
      // Ignore network errors silently
    }
  }

  return null;
}

/**
 * Opens the native store page (Google Play on Android, App Store on iOS).
 */
export async function openAppStore(customUrl?: string): Promise<void> {
  if (Platform.OS === 'android') {
    try {
      const canMarket = await Linking.canOpenURL(STORE_URLS.androidMarket);
      if (canMarket) {
        await Linking.openURL(STORE_URLS.androidMarket);
        return;
      }
    } catch {
      // Fall through to web Play Store URL
    }
    await Linking.openURL(customUrl || STORE_URLS.androidWeb);
    return;
  }

  // iOS App Store
  await Linking.openURL(customUrl || STORE_URLS.iosSearch);
}
