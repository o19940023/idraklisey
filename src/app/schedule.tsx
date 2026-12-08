import React from 'react';
import { PortalWebViewScreen } from '@/components/PortalWebViewScreen';
import { isAdmissionsRole, isFinanceRole, isHrRole, isItRole, isParentRole, isPsychologistRole, menuContainsUrl, PORTAL_URLS } from '@/constants/portal';
import { usePortal } from '@/context/PortalContext';

export default function ScheduleScreen() {
  const { user, menu, selectedChildId } = usePortal();
  const isIt = isItRole(user.role, menu);
  const isFinance = isFinanceRole(user.role, menu);
  const isHr = isHrRole(user.role, menu);
  const isAdmissions = isAdmissionsRole(user.role, menu);
  const isPsy = isPsychologistRole(user.role, menu);
  const isParent = isParentRole(user.role);

  if (isIt) {
    return (
      <PortalWebViewScreen
        key="it-tickets"
        initialUrl={PORTAL_URLS.tickets}
        defaultTitle="Tiketlər"
      />
    );
  }

  if (isFinance) {
    return (
      <PortalWebViewScreen
        key="finance-payments"
        initialUrl={PORTAL_URLS.payments}
        defaultTitle="Ödənişlər"
      />
    );
  }

  if (isHr) {
    return (
      <PortalWebViewScreen
        key="hr-employees"
        initialUrl={PORTAL_URLS.employees}
        defaultTitle="İşçilər"
      />
    );
  }

  if (isAdmissions) {
    return (
      <PortalWebViewScreen
        key="admissions-students"
        initialUrl={PORTAL_URLS.students}
        defaultTitle="Şagirdlər"
      />
    );
  }

  if (isPsy) {
    const hasResults = menuContainsUrl(menu, '/psicology_results');
    return (
      <PortalWebViewScreen
        key="psy-tab2"
        initialUrl={hasResults ? PORTAL_URLS.psychologyResults : PORTAL_URLS.psychologyExceptions}
        defaultTitle={hasResults ? 'Psixoloji Nəticələr' : 'Keçid İstisnaları'}
      />
    );
  }

  const url =
    isParent && selectedChildId
      ? `${PORTAL_URLS.schedule}?student_id_filter=${encodeURIComponent(selectedChildId)}`
      : PORTAL_URLS.schedule;

  return (
    <PortalWebViewScreen
      key={`schedule-${isParent ? selectedChildId || 'default' : 'self'}`}
      initialUrl={url}
      defaultTitle="Dərs Cədvəli"
    />
  );
}
