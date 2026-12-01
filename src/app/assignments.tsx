import React from 'react';
import { PortalWebViewScreen } from '@/components/PortalWebViewScreen';
import {
  isAdmissionsRole,
  isFinanceRole,
  isHrRole,
  isItRole,
  isParentRole,
  menuContainsUrl,
  PORTAL_URLS,
} from '@/constants/portal';
import { usePortal } from '@/context/PortalContext';

export default function AssignmentsScreen() {
  const { user, menu, selectedChildId } = usePortal();
  const isIt = isItRole(user.role, menu);
  const isFinance = isFinanceRole(user.role, menu);
  const isHr = isHrRole(user.role, menu);
  const isAdmissions = isAdmissionsRole(user.role, menu);
  const isParent = isParentRole(user.role);

  if (isIt) {
    return (
      <PortalWebViewScreen
        key="it-profile"
        initialUrl={PORTAL_URLS.profile}
        defaultTitle="Profilim"
      />
    );
  }

  if (isFinance) {
    return (
      <PortalWebViewScreen
        key="finance-bank-accounts"
        initialUrl={PORTAL_URLS.bankAccounts}
        defaultTitle="Bank və Kassa Hesabları"
      />
    );
  }

  if (isHr) {
    return (
      <PortalWebViewScreen
        key="hr-attendances"
        initialUrl={PORTAL_URLS.attendances}
        defaultTitle="Davamiyyət"
      />
    );
  }

  if (isAdmissions) {
    return (
      <PortalWebViewScreen
        key="admissions-parents"
        initialUrl={PORTAL_URLS.parents}
        defaultTitle="Valideynlər"
      />
    );
  }

  const url =
    isParent && selectedChildId
      ? `${PORTAL_URLS.assignments}?student_id_filter=${encodeURIComponent(selectedChildId)}`
      : PORTAL_URLS.assignments;

  return (
    <PortalWebViewScreen
      key={`assignments-${isParent ? selectedChildId || 'default' : 'self'}`}
      initialUrl={url}
      defaultTitle="Tapşırıqlar"
    />
  );
}
