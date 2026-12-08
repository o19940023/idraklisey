import React from 'react';
import { PortalWebViewScreen } from '@/components/PortalWebViewScreen';
import {
  isAdmissionsRole,
  isFinanceRole,
  isHrRole,
  isItRole,
  isParentRole,
  isPsychologistRole,
  isStudentRole,
  isTeacherRole,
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
  const isTeacher = isTeacherRole(user.role, menu);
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
