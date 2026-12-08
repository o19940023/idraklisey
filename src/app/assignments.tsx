import React from 'react';
import { PortalWebViewScreen } from '@/components/PortalWebViewScreen';
import {
  isAdmissionsRole,
  isCoordinatorRole,
  isEconomicAdvisorRole,
  isFinanceRole,
  isHrRole,
  isItRole,
  isNurseRole,
  isParentRole,
  isPsychologistRole,
  isQualityRole,
  isYouthRole,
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
  const isPsy = isPsychologistRole(user.role, menu);
  const isNurse = isNurseRole(user.role, menu);
  const isQuality = isQualityRole(user.role);
  const isYouth = isYouthRole(user.role);
  const isCoord = isCoordinatorRole(user.role);
  const isEcon = isEconomicAdvisorRole(user.role);
  const isParent = isParentRole(user.role);

  if (isNurse) {
    return <PortalWebViewScreen key="nurse-excuses" initialUrl={PORTAL_URLS.medicalExcuses} defaultTitle="Tibbi Arayışlar" />;
  }
  if (isQuality || isYouth || isCoord) {
    return <PortalWebViewScreen key="qyc-schedule" initialUrl={PORTAL_URLS.schedule} defaultTitle="Dərs Cədvəli" />;
  }
  if (isEcon) {
    return <PortalWebViewScreen key="econ-requests" initialUrl={PORTAL_URLS.parentRequestsStaff} defaultTitle="Valideyn Müraciətləri" />;
  }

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

  if (isPsy) {
    const hasApps = menuContainsUrl(menu, '/student_first_time_applications');
    return (
      <PortalWebViewScreen
        key="psy-tab4"
        initialUrl={hasApps ? PORTAL_URLS.psychologyApplications : PORTAL_URLS.meet}
        defaultTitle={hasApps ? 'İlk Müayinələr' : 'İdrak Meet'}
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
