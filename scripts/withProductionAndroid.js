const {
  withAppBuildGradle,
  withAndroidManifest,
  withGradleProperties,
  withStringsXml,
} = require('expo/config-plugins');

/**
 * Production Android Config Plugin for Expo Prebuild & Codemagic CI.
 * - Preserves existing key.properties release signing across `expo prebuild --clean`
 * - Adds non-required hardware features so Google Play doesn't exclude tablets/devices
 * - Removes SYSTEM_ALERT_WINDOW from main manifest (debug-only permission)
 * - Enables R8 minification in release builds
 */
function withProductionAndroid(config) {
  // 1. Wire android/key.properties release signing in app/build.gradle
  config = withAppBuildGradle(config, (cfg) => {
    let contents = cfg.modResults.contents;

    if (!contents.includes('keystorePropertiesFile')) {
      const propLoader = `
def keystorePropertiesFile = rootProject.file("key.properties")
def keystoreProperties = new Properties()
if (keystorePropertiesFile.exists()) {
    keystorePropertiesFile.withInputStream { keystoreProperties.load(it) }
}
`;
      contents = contents.replace('android {', `${propLoader}\nandroid {`);
    }

    if (!contents.includes("keystoreProperties['storeFile']")) {
      contents = contents.replace(
        /signingConfigs\s*\{[\s\S]*?debug\s*\{[\s\S]*?\}\s*\}/,
        (match) =>
          match.replace(
            /\}\s*$/,
            `        release {
            if (keystorePropertiesFile.exists()) {
                storeFile file(keystoreProperties['storeFile'])
                storePassword keystoreProperties['storePassword']
                keyAlias keystoreProperties['keyAlias']
                keyPassword keystoreProperties['keyPassword']
            }
        }
    }`
          )
      );
    }

    contents = contents.replace(
      /buildTypes\s*\{([\s\S]*?)release\s*\{([\s\S]*?)signingConfig\s+signingConfigs\.debug/,
      'buildTypes {$1release {$2signingConfig keystorePropertiesFile.exists() ? signingConfigs.release : signingConfigs.debug'
    );

    cfg.modResults.contents = contents;
    return cfg;
  });

  // 2. Clean main AndroidManifest.xml (remove SYSTEM_ALERT_WINDOW, add uses-feature required=false)
  config = withAndroidManifest(config, (cfg) => {
    const manifest = cfg.modResults.manifest;

    if (Array.isArray(manifest['uses-permission'])) {
      manifest['uses-permission'] = manifest['uses-permission'].filter(
        (p) => p?.$?.['android:name'] !== 'android.permission.SYSTEM_ALERT_WINDOW'
      );
    }

    const optionalFeatures = [
      'android.hardware.camera',
      'android.hardware.camera.autofocus',
      'android.hardware.camera.front',
      'android.hardware.microphone',
      'android.hardware.fingerprint',
    ];
    manifest['uses-feature'] = manifest['uses-feature'] || [];
    for (const feat of optionalFeatures) {
      const exists = manifest['uses-feature'].some(
        (f) => f?.$?.['android:name'] === feat
      );
      if (!exists) {
        manifest['uses-feature'].push({
          $: { 'android:name': feat, 'android:required': 'false' },
        });
      }
    }

    return cfg;
  });

  // 3. Ensure R8 minification is enabled for release builds
  config = withGradleProperties(config, (cfg) => {
    const key = 'android.enableMinifyInReleaseBuilds';
    const existing = cfg.modResults.find(
      (item) => item.type === 'property' && item.key === key
    );
    if (existing) {
      existing.value = 'true';
    } else {
      cfg.modResults.push({ type: 'property', key, value: 'true' });
    }
    return cfg;
  });

  // 4. Preserve Turkish/Azerbaijani display name "İdrak Liseyi" on Android home screen
  config = withStringsXml(config, (cfg) => {
    const strings = cfg.modResults.resources.string || [];
    const appName = strings.find((s) => s.$?.name === 'app_name');
    if (appName) {
      appName._ = 'İdrak Liseyi';
    }
    return cfg;
  });

  return config;
}

module.exports = withProductionAndroid;
