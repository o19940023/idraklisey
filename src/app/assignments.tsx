import React from 'react';
import { PortalWebViewScreen } from '@/components/PortalWebViewScreen';
import { isAdmissionsRole, isParentRole, PORTAL_URLS } from '@/constants/portal';
import { usePortal } from '@/context/PortalContext';

export default function AssignmentsScreen() {
  const { user, menu, selectedChildId } = usePortal();
  const isAdmissions = isAdmissionsRole(user.role, menu);
  const isParent = isParentRole(user.role);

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
