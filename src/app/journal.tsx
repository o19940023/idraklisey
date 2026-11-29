import React from 'react';
import { PortalWebViewScreen } from '@/components/PortalWebViewScreen';
import {
  isAdmissionsRole,
  isParentRole,
  isStudentRole,
  menuContainsUrl,
  PORTAL_URLS,
} from '@/constants/portal';
import { usePortal } from '@/context/PortalContext';

export default function JournalScreen() {
  const { user, menu, selectedChildId } = usePortal();

  const isAdmissions = isAdmissionsRole(user.role, menu);
  const isStudent = isStudentRole(user.role);
  const isParent = isParentRole(user.role);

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

  const canAccessJournal =
    !isStudent &&
    !isParent &&
    (menu.length === 0 ? false : menuContainsUrl(menu, '/operations/attendance'));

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
