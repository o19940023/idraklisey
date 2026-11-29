import * as LocalAuthentication from 'expo-local-authentication';
import * as SecureStore from 'expo-secure-store';

const KEY_CREDENTIALS = 'idrak_v2_credentials';
const KEY_BIOMETRIC_ENABLED = 'idrak_v2_biometric_enabled';
const KEY_BIOMETRIC_PROMPTED = 'idrak_v2_biometric_prompted';

export interface SavedCredentials {
  loginType: 'fin' | 'email';
  loginValue: string;
  password: string;
}

export interface BiometricCapability {
  available: boolean;
  label: string;
  types: LocalAuthentication.AuthenticationType[];
}

export async function getBiometricCapability(): Promise<BiometricCapability> {
  try {
    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    const isEnrolled = await LocalAuthentication.isEnrolledAsync();
    const types = await LocalAuthentication.supportedAuthenticationTypesAsync();

    let label = 'Biometrik Giriş';
    if (types.includes(LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION)) {
      label = 'Face ID';
    } else if (types.includes(LocalAuthentication.AuthenticationType.FINGERPRINT)) {
      label = 'Touch ID / Barmaq izi';
    }

    return {
      available: hasHardware && isEnrolled,
      label,
      types,
    };
  } catch {
    return { available: false, label: 'Biometrik Giriş', types: [] };
  }
}

export async function authenticateWithBiometrics(promptMessage = 'İdrak Liseyi hesabına giriş'): Promise<boolean> {
  try {
    const result = await LocalAuthentication.authenticateAsync({
      promptMessage,
      cancelLabel: 'Ləğv et',
      fallbackLabel: 'Cihaz şifrəsi ilə daxil ol',
      disableDeviceFallback: false,
      biometricsSecurityLevel: 'weak',
    });
    return result.success;
  } catch {
    return false;
  }
}

export async function saveCredentials(creds: SavedCredentials): Promise<void> {
  await SecureStore.setItemAsync(KEY_CREDENTIALS, JSON.stringify(creds), {
    keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
  });
}

export async function getSavedCredentials(): Promise<SavedCredentials | null> {
  try {
    const raw = await SecureStore.getItemAsync(KEY_CREDENTIALS);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed?.loginValue && parsed?.password) {
      return {
        loginType: parsed.loginType === 'email' ? 'email' : 'fin',
        loginValue: String(parsed.loginValue),
        password: String(parsed.password),
      };
    }
    return null;
  } catch {
    return null;
  }
}

export async function clearSavedCredentials(): Promise<void> {
  await SecureStore.deleteItemAsync(KEY_CREDENTIALS);
  await SecureStore.deleteItemAsync(KEY_BIOMETRIC_ENABLED);
  await SecureStore.deleteItemAsync(KEY_BIOMETRIC_PROMPTED);
}

export async function setBiometricEnabled(enabled: boolean): Promise<void> {
  await SecureStore.setItemAsync(KEY_BIOMETRIC_ENABLED, enabled ? '1' : '0');
}

export async function isBiometricEnabled(): Promise<boolean> {
  try {
    const val = await SecureStore.getItemAsync(KEY_BIOMETRIC_ENABLED);
    return val === '1';
  } catch {
    return false;
  }
}

export async function setBiometricPrompted(prompted: boolean): Promise<void> {
  await SecureStore.setItemAsync(KEY_BIOMETRIC_PROMPTED, prompted ? '1' : '0');
}

export async function isBiometricPrompted(): Promise<boolean> {
  try {
    const val = await SecureStore.getItemAsync(KEY_BIOMETRIC_PROMPTED);
    return val === '1';
  } catch {
    return false;
  }
}
