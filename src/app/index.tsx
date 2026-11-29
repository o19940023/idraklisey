import React from 'react';
import { PortalWebViewScreen } from '@/components/PortalWebViewScreen';
import { PORTAL_URLS } from '@/constants/portal';

export default function HomeScreen() {
  return (
    <PortalWebViewScreen
      initialUrl={PORTAL_URLS.dashboard}
      defaultTitle="İdrak Liseyi"
      listenToDrawerNav
    />
  );
}
