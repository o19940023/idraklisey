import { NativeTabs } from 'expo-router/native-tabs';
import { useColorScheme } from 'react-native';
import {
  BRAND_COLORS,
  isAdmissionsRole,
  isParentRole,
  isStudentRole,
  menuContainsUrl,
} from '@/constants/portal';
import { usePortal } from '@/context/PortalContext';

export default function AppTabs() {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  const { user, menu } = usePortal();

  const isAdmissions = isAdmissionsRole(user.role, menu);
  const isStudent = isStudentRole(user.role);
  const isParent = isParentRole(user.role);

  const canAccessJournal =
    !isStudent &&
    !isParent &&
    !isAdmissions &&
    (menu.length === 0 ? true : menuContainsUrl(menu, '/operations/attendance'));

  return (
    <NativeTabs
      tintColor={BRAND_COLORS.royal}
      labelVisibilityMode="labeled"
      minimizeBehavior="onScrollDown"
      labelStyle={{
        default: { color: isDark ? BRAND_COLORS.textSecondaryDark : BRAND_COLORS.textSecondaryLight },
        selected: { color: BRAND_COLORS.royal },
      }}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Ana Səhifə</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'house', selected: 'house.fill' }}
          md="home"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="schedule">
        <NativeTabs.Trigger.Label>
          {isAdmissions ? 'Şagirdlər' : 'Cədvəl'}
        </NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={
            isAdmissions
              ? { default: 'person.3', selected: 'person.3.fill' }
              : { default: 'calendar', selected: 'calendar' }
          }
          md={isAdmissions ? 'groups' : 'calendar_month'}
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="journal">
        <NativeTabs.Trigger.Label>
          {isAdmissions ? 'Qəbul' : canAccessJournal ? 'Jurnal' : 'Qeydlər'}
        </NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={
            isAdmissions
              ? { default: 'person.badge.plus', selected: 'person.badge.plus' }
              : canAccessJournal
                ? { default: 'checklist', selected: 'checklist' }
                : { default: 'note.text', selected: 'note.text' }
          }
          md={isAdmissions ? 'how_to_reg' : canAccessJournal ? 'fact_check' : 'description'}
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="assignments">
        <NativeTabs.Trigger.Label>
          {isAdmissions ? 'Valideynlər' : 'Tapşırıqlar'}
        </NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={
            isAdmissions
              ? { default: 'person.2', selected: 'person.2.fill' }
              : { default: 'doc.text', selected: 'doc.text.fill' }
          }
          md={isAdmissions ? 'family_restroom' : 'assignment'}
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="settings">
        <NativeTabs.Trigger.Label>Ayarlar</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'gearshape', selected: 'gearshape.fill' }}
          md="settings"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
