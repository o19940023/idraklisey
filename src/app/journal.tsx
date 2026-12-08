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
  isStudentRole,
  isTeacherRole,
  isYouthRole,
  menuContainsUrl,
  PORTAL_URLS,
} from '@/constants/portal';
import { usePortal } from '@/context/PortalContext';

export default function JournalScreen() {
  const { user, menu, selectedChildId } = usePortal();

  const isIt = isItRole(user.role, menu);
  const isFinance = isFinanceRole(user.role, menu);
  const isHr = isHrRole(user.role, menu);
  const isPsy = isPsychologistRole(user.role, menu);
  const isNurse = isNurseRole(user.role, menu);
  const isQuality = isQualityRole(user.role);
  const isYouth = isYouthRole(user.role);
  const isCoord = isCoordinatorRole(user.role);
  const isEcon = isEconomicAdvisorRole(user.role);
  const isTeacher = isTeacherRole(user.role, menu);

  if (isNurse) {
    return <PortalWebViewScreen key="nurse-results" initialUrl={PORTAL_URLS.medicalResults} defaultTitle="Tibbi Müayinələr" />;
  }
  if (isQuality) {
    return <PortalWebViewScreen key="quality-results" initialUrl={PORTAL_URLS.examResults} defaultTitle="İmtahan Nəticələri" />;
  }
  if (isYouth || isCoord) {
    return <PortalWebViewScreen key="yc-notes" initialUrl={PORTAL_URLS.notes} defaultTitle="Şagird Qeydləri" />;
  }
  if (isEcon) {
    return <PortalWebViewScreen key="econ-employees" initialUrl={PORTAL_URLS.employees} defaultTitle="Əməkdaşlar" />;
  }
  const isAdmissions = isAdmissionsRole(user.role, menu);
  const isStudent = isStudentRole(user.role);
  const isParent = isParentRole(user.role);

  if (isIt) {
    return (
      <PortalWebViewScreen
        key="it-notifications"
        initialUrl={PORTAL_URLS.notifications}
        defaultTitle="Bildirişlər"
      />
    );
  }

  if (isFinance) {
    return (
      <PortalWebViewScreen
        key="finance-ledger"
        initialUrl={PORTAL_URLS.generalLedger}
        defaultTitle="Kassa Jurnalı"
      />
    );
  }

  if (isHr) {
    return (
      <PortalWebViewScreen
        key="hr-contracts"
        initialUrl={PORTAL_URLS.contracts}
        defaultTitle="Müqavilələr"
      />
    );
  }

  if (isAdmissions) {
    const targetUrl = menuContainsUrl(menu, '/academic/students/admissions')
      ? PORTAL_URLS.admissions
      : PORTAL_URLS.invoices;
    const targetTitle = menuContainsUrl(menu, '/academic/students/admissions')
      ? 'Şagird Qəbulu'
      : 'Müqavilələr';
    return (
      <PortalWebViewScreen
        key="admissions-tab"
        initialUrl={targetUrl}
        defaultTitle={targetTitle}
      />
    );
  }

  if (isPsy) {
    return (
      <PortalWebViewScreen
        key="psy-notes"
        initialUrl={PORTAL_URLS.notes}
        defaultTitle="Akademik Qeydlər"
      />
    );
  }

  const canAccessJournal =
    !isStudent &&
    !isParent &&
    (isTeacher || (menu.length === 0 ? true : menuContainsUrl(menu, '/operations/attendance')));

  if (!canAccessJournal) {
    const notesUrl =
      isParent && selectedChildId
        ? `${PORTAL_URLS.notes}?student_id=${encodeURIComponent(selectedChildId)}`
        : PORTAL_URLS.notes;

    return (
      <PortalWebViewScreen
        key={`student-notes-${isParent ? selectedChildId || 'default' : 'self'}`}
        initialUrl={notesUrl}
        defaultTitle="Akademik Qeydlər"
      />
    );
  }

  return (
    <PortalWebViewScreen
      key="staff-journal"
      initialUrl={PORTAL_URLS.journal}
      defaultTitle="E-Jurnal"
    />
  );
}
