import React from 'react';
import { PortalWebViewScreen } from '@/components/PortalWebViewScreen';
import { isAdmissionsRole, isParentRole, PORTAL_URLS } from '@/constants/portal';
import { usePortal } from '@/context/PortalContext';

export default function ScheduleScreen() {
  const { user, menu, selectedChildId } = usePortal();
  const isAdmissions = isAdmissionsRole(user.role, menu);
  const isParent = isParentRole(user.role);

  if (isAdmissions) {
    return (
      <PortalWebViewScreen
        key="admissions-students"
        initialUrl={PORTAL_URLS.students}
        defaultTitle="Şagirdlər"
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
