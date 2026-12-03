const { withInfoPlist, withAndroidManifest } = require('expo/config-plugins');

/**
 * Configures iOS & Android Picture-in-Picture (PiP) + Background Audio for Idrak Meet (LiveKit).
 */
function withIdrakMeetPiP(config) {
  // 1. iOS Info.plist: enable background audio + voip (required for LiveKit PiP & background call audio)
  config = withInfoPlist(config, (cfg) => {
    const existing = Array.isArray(cfg.modResults.UIBackgroundModes)
      ? cfg.modResults.UIBackgroundModes
      : [];
    const required = ['audio', 'voip', 'remote-notification'];
    for (const mode of required) {
      if (!existing.includes(mode)) {
        existing.push(mode);
      }
    }
    cfg.modResults.UIBackgroundModes = existing;
    return cfg;
  });

  // 2. Android AndroidManifest.xml: enable Picture-in-Picture on MainActivity
  config = withAndroidManifest(config, (cfg) => {
    const manifest = cfg.modResults;
    const apps = manifest.manifest?.application;
    if (!Array.isArray(apps) || apps.length === 0) {
      return cfg;
    }

    const activities = apps[0].activity;
    if (!Array.isArray(activities)) {
      return cfg;
    }

    const mainActivity =
      activities.find((a) => a.$?.['android:name'] === '.MainActivity') || activities[0];

    if (mainActivity && mainActivity.$) {
      mainActivity.$['android:supportsPictureInPicture'] = 'true';
      const currentChanges = String(mainActivity.$['android:configChanges'] || '')
        .split('|')
        .map((s) => s.trim())
        .filter(Boolean);
      for (const flag of ['screenSize', 'smallestScreenSize', 'screenLayout', 'orientation']) {
        if (!currentChanges.includes(flag)) {
          currentChanges.push(flag);
        }
      }
      mainActivity.$['android:configChanges'] = currentChanges.join('|');
    }

    return cfg;
  });

  return config;
}

module.exports = withIdrakMeetPiP;
