import { NativeTabs } from 'expo-router/native-tabs';
import { useColorScheme } from 'react-native';
import {
  BRAND_COLORS,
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
} from '@/constants/portal';
import { usePortal } from '@/context/PortalContext';

export default function AppTabs() {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  const { user, menu } = usePortal();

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
  const isAdmissions = isAdmissionsRole(user.role, menu);
  const isStudent = isStudentRole(user.role);
  const isParent = isParentRole(user.role);

  const canAccessJournal =
    !isStudent &&
    !isParent &&
    !isAdmissions &&
    !isHr &&
    !isIt &&
    !isFinance &&
    !isPsy &&
    !isNurse &&
    !isQuality &&
    !isYouth &&
    !isCoord &&
    !isEcon &&
    (isTeacher || (menu.length === 0 ? true : menuContainsUrl(menu, '/operations/attendance')));

  // Tab 2 (schedule)
  const psyHasResults = isPsy && menuContainsUrl(menu, '/psicology_results');
  const psyHasApps = isPsy && menuContainsUrl(menu, '/student_first_time_applications');

  const tab2Label = isIt
    ? 'Tiketlər'
    : isFinance
      ? 'Ödənişlər'
      : isHr
        ? 'İşçilər'
        : isAdmissions
          ? 'Şagirdlər'
          : isPsy
            ? psyHasResults
              ? 'Nəticələr'
              : 'İstisnalar'
            : isNurse
              ? 'Ambulator'
              : isQuality
                ? 'İmtahanlar'
                : isYouth
                  ? 'Dərnəklər'
                  : isCoord
                    ? 'Siniflər'
                    : isEcon
                      ? 'Maliyyə'
                      : 'Cədvəl';
  const tab2Sf = (isIt
    ? { default: 'ticket', selected: 'ticket.fill' }
    : isFinance || isEcon
      ? { default: 'creditcard', selected: 'creditcard.fill' }
      : isHr || isAdmissions
        ? { default: 'person.3', selected: 'person.3.fill' }
        : isPsy
          ? { default: 'heart.text.square', selected: 'heart.text.square.fill' }
          : isNurse
            ? { default: 'cross.case', selected: 'cross.case.fill' }
            : isQuality
              ? { default: 'doc.badge.gearshape', selected: 'doc.badge.gearshape.fill' }
              : isYouth
                ? { default: 'star.circle', selected: 'star.circle.fill' }
                : isCoord
                  ? { default: 'building.2', selected: 'building.2.fill' }
                  : { default: 'calendar', selected: 'calendar' }) as { default: any; selected: any };
  const tab2Md = (isIt
    ? 'support_agent'
    : isFinance || isEcon
      ? 'payments'
      : isHr || isAdmissions
        ? 'groups'
        : isPsy
          ? 'psychology'
          : isNurse
            ? 'medical_services'
            : isQuality
              ? 'quiz'
              : isYouth
                ? 'interests'
                : isCoord
                  ? 'meeting_room'
                  : 'calendar_month') as any;

  // Tab 3 (journal)
  const tab3Label = isIt
    ? 'Bildirişlər'
    : isFinance
      ? 'Kassa'
      : isHr
        ? 'Müqavilələr'
        : isAdmissions
          ? 'Qəbul'
          : isPsy || isYouth || isCoord
            ? 'Qeydlər'
            : isNurse
              ? 'Müayinələr'
              : isQuality
                ? 'Nəticələr'
                : isEcon
                  ? 'İşçilər'
                  : canAccessJournal
                    ? 'Jurnal'
                    : 'Qeydlər';
  const tab3Sf = (isIt
    ? { default: 'bell', selected: 'bell.fill' }
    : isFinance
      ? { default: 'book.pages', selected: 'book.pages.fill' }
      : isHr
        ? { default: 'doc.text', selected: 'doc.text.fill' }
        : isAdmissions
          ? { default: 'person.badge.plus', selected: 'person.badge.plus' }
          : isPsy || isYouth || isCoord
            ? { default: 'note.text', selected: 'note.text' }
            : isNurse
              ? { default: 'stethoscope', selected: 'stethoscope' }
              : isQuality
                ? { default: 'chart.bar', selected: 'chart.bar.fill' }
                : isEcon
                  ? { default: 'person.3', selected: 'person.3.fill' }
                  : canAccessJournal
                    ? { default: 'checklist', selected: 'checklist' }
                    : { default: 'note.text', selected: 'note.text' }) as { default: any; selected: any };
  const tab3Md = (isIt
    ? 'notifications'
    : isFinance
      ? 'account_balance_wallet'
      : isHr
        ? 'description'
        : isAdmissions
          ? 'how_to_reg'
          : isPsy || isYouth || isCoord
            ? 'description'
            : isNurse
              ? 'health_and_safety'
              : isQuality
                ? 'bar_chart'
                : isEcon
                  ? 'groups'
                  : canAccessJournal
                    ? 'fact_check'
                    : 'description') as any;

  // Tab 4 (assignments)
  const tab4Label = isIt
    ? 'Profil'
    : isFinance
      ? 'Hesablar'
      : isHr
        ? 'Davamiyyət'
        : isAdmissions
          ? 'Valideynlər'
          : isPsy
            ? psyHasApps
              ? 'Müayinələr'
              : 'İdrak Meet'
            : isNurse
              ? 'Arayışlar'
              : isQuality || isYouth || isCoord
                ? 'Cədvəl'
                : isEcon
                  ? 'Müraciətlər'
                  : 'Tapşırıqlar';
  const tab4Sf = (isIt
    ? { default: 'person.circle', selected: 'person.circle.fill' }
    : isFinance
      ? { default: 'building.columns', selected: 'building.columns.fill' }
      : isHr
        ? { default: 'checklist', selected: 'checklist' }
        : isAdmissions
          ? { default: 'person.2', selected: 'person.2.fill' }
          : isPsy
            ? psyHasApps
              ? { default: 'person.badge.clock', selected: 'person.badge.clock.fill' }
              : { default: 'video', selected: 'video.fill' }
            : isNurse
              ? { default: 'doc.plaintext', selected: 'doc.plaintext.fill' }
              : isQuality || isYouth || isCoord
                ? { default: 'calendar', selected: 'calendar' }
                : isEcon
                  ? { default: 'signature', selected: 'signature' }
                  : { default: 'doc.text', selected: 'doc.text.fill' }) as { default: any; selected: any };
  const tab4Md = (isIt
    ? 'account_circle'
    : isFinance
      ? 'account_balance'
      : isHr
        ? 'fact_check'
        : isAdmissions
          ? 'family_restroom'
          : isPsy
            ? psyHasApps
              ? 'assignment_ind'
              : 'videocam'
            : isNurse
              ? 'medical_information'
              : isQuality || isYouth || isCoord
                ? 'calendar_month'
                : isEcon
                  ? 'draw'
                  : 'assignment') as any;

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
        <NativeTabs.Trigger.Label>{tab2Label}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={tab2Sf} md={tab2Md} />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="journal">
        <NativeTabs.Trigger.Label>{tab3Label}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={tab3Sf} md={tab3Md} />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="assignments">
        <NativeTabs.Trigger.Label>{tab4Label}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={tab4Sf} md={tab4Md} />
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
