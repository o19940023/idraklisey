import { Platform } from 'react-native';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import Constants from 'expo-constants';

// Tətbiq açıq olanda da bildiriş banneri, səs və badge göstərilsin
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export interface RegisteredPushTokens {
  fcmToken: string | null;
  expoToken: string | null;
  platform: 'ios' | 'android';
}

export async function setupAndroidNotificationChannel(): Promise<void> {
  if (Platform.OS !== 'android') return;
  try {
    await Notifications.setNotificationChannelAsync('idrak_general', {
      name: 'İdrak Liseyi Bildirişləri',
      description: 'Tiketlər, elanlar və sistem bildirişləri',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#1E40AF',
      enableVibrate: true,
      showBadge: true,
      lockscreenVisibility: Notifications.AndroidNotificationVisibility.PUBLIC,
    });
  } catch {
    // Channel setup failure should not crash the app
  }
}

export async function requestAndFetchPushTokens(): Promise<RegisteredPushTokens | null> {
  try {
    await setupAndroidNotificationChannel();

    if (!Device.isDevice && Platform.OS === 'ios') {
      // iOS Simulator remote push dəstəkləmir
      return null;
    }

    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync({
        ios: {
          allowAlert: true,
          allowBadge: true,
          allowSound: true,
        },
      });
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      return null;
    }

    let fcmToken: string | null = null;
    let expoToken: string | null = null;

    // 1. Native device token (Android FCM token / iOS APNs token)
    try {
      const devicePush = await Notifications.getDevicePushTokenAsync();
      if (devicePush?.data && typeof devicePush.data === 'string') {
        fcmToken = devicePush.data;
      }
    } catch {
      // ignore if native FCM not initialized yet
    }

    // 2. Expo Push Token (iOS + Android universal push via Expo Push Service)
    try {
      const projectId =
        Constants?.expoConfig?.extra?.eas?.projectId ??
        Constants?.easConfig?.projectId ??
        undefined;
      const expoPush = await Notifications.getExpoPushTokenAsync(
        projectId ? { projectId } : undefined
      );
      if (expoPush?.data && typeof expoPush.data === 'string') {
        expoToken = expoPush.data;
      }
    } catch {
      // ignore if projectId not set yet
    }

    if (!fcmToken && !expoToken) {
      return null;
    }

    return {
      fcmToken,
      expoToken,
      platform: Platform.OS === 'ios' ? 'ios' : 'android',
    };
  } catch {
    return null;
  }
}

export function buildPushTokenRegistrationScript(tokens: RegisteredPushTokens): string {
  const payload = JSON.stringify({
    fcm_token: tokens.fcmToken,
    expo_token: tokens.expoToken,
    platform: tokens.platform,
  });

  return `(function(){
    try {
      var meta = document.querySelector('meta[name="csrf-token"]');
      var csrf = meta ? meta.getAttribute('content') : '';
      fetch('/panel/mobile/push-token', {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-CSRF-TOKEN': csrf
        },
        body: ${JSON.stringify(payload)}
      }).catch(function(){});
    } catch (e) {}
  })(); true;`;
}
