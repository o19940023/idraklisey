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

export default function ScheduleScreen() {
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
    return <PortalWebViewScreen key="nurse-ambulatory" initialUrl={PORTAL_URLS.medicalAmbulatory} defaultTitle="Ambulator Jurnal" />;
  }
  if (isQuality) {
    return <PortalWebViewScreen key="quality-exams" initialUrl={PORTAL_URLS.exams} defaultTitle="İmtahanlar" />;
  }
  if (isYouth) {
    return <PortalWebViewScreen key="youth-clubs" initialUrl={PORTAL_URLS.academicClubs} defaultTitle="Dərnəklər" />;
  }
  if (isCoord) {
    return <PortalWebViewScreen key="coord-classes" initialUrl={PORTAL_URLS.academicClasses} defaultTitle="Siniflər" />;
  }
  if (isEcon) {
    return <PortalWebViewScreen key="econ-payments" initialUrl={PORTAL_URLS.payments} defaultTitle="Maliyyə və Ödənişlər" />;
  }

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
