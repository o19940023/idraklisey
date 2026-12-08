export const PORTAL_BASE_URL = 'https://portal.idrak.edu.az';

export const PORTAL_URLS = {
  dashboard: `${PORTAL_BASE_URL}/panel`,
  login: `${PORTAL_BASE_URL}/panel/auth/login`,
  logout: `${PORTAL_BASE_URL}/panel/auth/logout`,
  schedule: `${PORTAL_BASE_URL}/panel/academic/scheduling`,
  journal: `${PORTAL_BASE_URL}/panel/academic/operations/attendance`,
  assignments: `${PORTAL_BASE_URL}/panel/academic/operations/assignments`,
  notes: `${PORTAL_BASE_URL}/panel/academic/notes`,
  weeklyMenu: `${PORTAL_BASE_URL}/panel/parent/weekly-menu`,
  clubs: `${PORTAL_BASE_URL}/panel/clubs-catalog`,
  libraryBooks: `${PORTAL_BASE_URL}/panel/academic/library/books`,
  libraryLoans: `${PORTAL_BASE_URL}/panel/academic/library/loans`,
  students: `${PORTAL_BASE_URL}/panel/academic/students`,
  admissions: `${PORTAL_BASE_URL}/panel/academic/students/admissions`,
  parents: `${PORTAL_BASE_URL}/panel/academic/parents`,
  invoices: `${PORTAL_BASE_URL}/panel/academic/finance/student-invoices`,
  payments: `${PORTAL_BASE_URL}/panel/academic/finance/student-payments`,
  generalLedger: `${PORTAL_BASE_URL}/panel/academic/finance/general-ledger`,
  bankAccounts: `${PORTAL_BASE_URL}/panel/academic/finance/dictionary/bank-accounts`,
  tickets: `${PORTAL_BASE_URL}/panel/tickets`,
  notifications: `${PORTAL_BASE_URL}/panel/notifications`,
  profile: `${PORTAL_BASE_URL}/panel/profile`,
  employees: `${PORTAL_BASE_URL}/panel/employee/employees`,
  contracts: `${PORTAL_BASE_URL}/panel/employee/contracts`,
  attendances: `${PORTAL_BASE_URL}/panel/employee/attendances`,
  grading: `${PORTAL_BASE_URL}/panel/academic/operations/grading/final`,
  finalGrading: `${PORTAL_BASE_URL}/panel/academic/operations/grading/final`,
  curriculums: `${PORTAL_BASE_URL}/panel/academic/operations/curriculums/manage`,
  admins: `${PORTAL_BASE_URL}/panel/admins`,
  roles: `${PORTAL_BASE_URL}/panel/admins/roles`,
  permissions: `${PORTAL_BASE_URL}/panel/admins/permissions`,
  fileLogs: `${PORTAL_BASE_URL}/panel/file-logs`,
  meet: `${PORTAL_BASE_URL}/panel/meet`,
  psychologyResults: `${PORTAL_BASE_URL}/panel/psicology/psicology_results`,
  psychologyApplications: `${PORTAL_BASE_URL}/panel/psicology/student_first_time_applications`,
  psychologyExceptions: `${PORTAL_BASE_URL}/panel/psicology/transition_exceptions`,
  medicalAmbulatory: `${PORTAL_BASE_URL}/panel/medical/ambulatory_journals`,
  medicalResults: `${PORTAL_BASE_URL}/panel/medical/medical_results`,
  medicalExcuses: `${PORTAL_BASE_URL}/panel/medical/excuses`,
  exams: `${PORTAL_BASE_URL}/panel/exams/exams`,
  examResults: `${PORTAL_BASE_URL}/panel/exams/results`,
  academicClubs: `${PORTAL_BASE_URL}/panel/academic/clubs`,
  academicClasses: `${PORTAL_BASE_URL}/panel/academic/classes`,
  parentRequestsStaff: `${PORTAL_BASE_URL}/panel/parent-requests`,
} as const;

export function menuContainsUrl(items: DrawerMenuItem[], fragment: string): boolean {
  for (const item of items) {
    if (item.url && item.url.includes(fragment)) return true;
    if (item.children && item.children.length > 0 && menuContainsUrl(item.children, fragment)) {
      return true;
    }
  }
  return false;
}

export function isAdmissionsRole(role: string, menu: DrawerMenuItem[] = []): boolean {
  const r = (role || '').trim().toLowerCase();
  if (
    r.includes('qəbul') ||
    r.includes('qebul') ||
    r.includes('valideynlərlə') ||
    r.includes('valideynlerle') ||
    r.includes('admission')
  ) {
    return true;
  }
  // If an explicit non-admissions active role is set (e.g. Türkan's 2nd role such as Müəllim / Admin / Şagird / Valideyn),
  // strictly respect the active role and do NOT override it via menu fallback.
  if (r.length > 0) {
    return false;
  }
  if (
    menu.length > 0 &&
    !menuContainsUrl(menu, '/operations/attendance') &&
    menuContainsUrl(menu, '/academic/students') &&
    (menuContainsUrl(menu, '/academic/students/admissions') || menuContainsUrl(menu, '/academic/parents'))
  ) {
    return true;
  }
  return false;
}

export function isItRole(role: string, menu: DrawerMenuItem[] = []): boolean {
  if (
    isNurseRole(role, menu) ||
    isQualityRole(role) ||
    isYouthRole(role) ||
    isCoordinatorRole(role) ||
    isEconomicAdvisorRole(role) ||
    isPsychologistRole(role, menu) ||
    isFinanceRole(role, menu) ||
    isAdmissionsRole(role, menu)
  ) {
    return false;
  }
  const r = (role || '')
    .trim()
    .toLowerCase()
    .replace(/ə/g, 'e')
    .replace(/ı/g, 'i')
    .replace(/ş/g, 's')
    .replace(/ç/g, 'c')
    .replace(/ğ/g, 'g')
    .replace(/ö/g, 'o')
    .replace(/ü/g, 'u')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
  if (r.includes('insan resurs') || r === 'hr' || r.includes('kadr')) {
    return false;
  }
  if (r && !r.includes('super')) {
    if (
      r.includes('innovativ') ||
      r.includes('nnovativ') ||
      r.includes('texnologiya') ||
      r.includes('ittd') ||
      r === 'it' ||
      r.startsWith('it ') ||
      r.includes(' it') ||
      r.includes('informasiya') ||
      r.includes('texniki destek') ||
      r.includes('texniki d') ||
      r.includes('sistem inzibat') ||
      r.includes('helpdesk') ||
      r.includes('proqramci') ||
      r.includes('ticket') ||
      r.includes('texnik')
    ) {
      return true;
    }
  }

  // Robust menu fallback: ONLY when role string is empty and user has tickets without other module links
  if (!r && menu && menu.length > 0) {
    const hasTickets = menuContainsUrl(menu, '/tickets');
    const hasJournal = menuContainsUrl(menu, '/operations/attendance');
    const hasHr = menuContainsUrl(menu, '/employee/employees') || menuContainsUrl(menu, '/structure');
    const hasAdmissions = menuContainsUrl(menu, '/academic/students/admissions');
    const hasExams = menuContainsUrl(menu, '/exams/');
    const hasMedical = menuContainsUrl(menu, '/medical/');
    const hasPsy = menuContainsUrl(menu, '/psicology/');
    const hasClasses = menuContainsUrl(menu, '/academic/classes');

    if (hasTickets && !hasJournal && !hasHr && !hasAdmissions && !hasExams && !hasMedical && !hasPsy && !hasClasses) {
      return true;
    }
  }

  return false;
}

export function isFinanceRole(role: string, menu: DrawerMenuItem[] = []): boolean {
  const r = (role || '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
  if (r && !r.includes('super')) {
    if (
      r.includes('xezinedar') ||
      r.includes('xəzinədar') ||
      r.includes('kassir') ||
      r.includes('cashier') ||
      r.includes('treasurer') ||
      r.includes('muhasib') ||
      r.includes('mühasib')
    ) {
      return true;
    }
  }
  if (
    menu.length > 0 &&
    menuContainsUrl(menu, '/general-ledger') &&
    !menuContainsUrl(menu, '/operations/attendance') &&
    !menuContainsUrl(menu, '/employee/employees') &&
    !menuContainsUrl(menu, '/admins/roles')
  ) {
    return true;
  }
  return false;
}

export function isHrRole(role: string, menu: DrawerMenuItem[] = []): boolean {
  if (isItRole(role, menu) || isFinanceRole(role, menu)) return false;
  const r = (role || '').trim().toLowerCase();
  if (
    r === 'hr' ||
    r.startsWith('hr ') ||
    r.includes(' hr') ||
    r.includes('insan resurs') ||
    r.includes('kadr') ||
    r.includes('human resource')
  ) {
    return true;
  }
  if (
    menu.length > 0 &&
    menuContainsUrl(menu, '/employee/employees') &&
    !menuContainsUrl(menu, '/operations/attendance') &&
    !menuContainsUrl(menu, '/admins/roles')
  ) {
    return true;
  }
  return false;
}

export function isPsychologistRole(role: string, menu: DrawerMenuItem[] = []): boolean {
  const r = (role || '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
  if (r && !r.includes('super')) {
    if (r.includes('psixoloq') || r.includes('psixolog') || r.includes('psycholog')) {
      return true;
    }
    return false;
  }
  if (
    menu.length > 0 &&
    menuContainsUrl(menu, '/psicology/') &&
    !menuContainsUrl(menu, '/operations/attendance') &&
    !menuContainsUrl(menu, '/admins/roles')
  ) {
    return true;
  }
  return false;
}

export function isNurseRole(role: string, menu: DrawerMenuItem[] = []): boolean {
  const r = (role || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  if (r && !r.includes('super')) {
    if (r.includes('tibb') || r.includes('hekim') || r.includes('nurse')) return true;
    return false;
  }
  return menu.length > 0 && menuContainsUrl(menu, '/medical/ambulatory_journals') && !menuContainsUrl(menu, '/admins/roles');
}

export function isQualityRole(role: string): boolean {
  const r = (role || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return !!r && !r.includes('super') && (r.includes('keyfiyyet') || r.includes('keyfiyyət'));
}

export function isYouthRole(role: string): boolean {
  const r = (role || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return !!r && !r.includes('super') && (r.includes('usaq birliy') || r.includes('uşaq birliy'));
}

export function isCoordinatorRole(role: string): boolean {
  const r = (role || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return !!r && !r.includes('super') && r.includes('koordinator');
}

export function isEconomicAdvisorRole(role: string): boolean {
  const r = (role || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return !!r && !r.includes('super') && r.includes('iqtisadi') && (r.includes('meslehet') || r.includes('məsləhət'));
}

export function isTeacherRole(role: string, menu: DrawerMenuItem[] = []): boolean {
  if (
    isNurseRole(role, menu) ||
    isQualityRole(role) ||
    isYouthRole(role) ||
    isCoordinatorRole(role) ||
    isEconomicAdvisorRole(role) ||
    isPsychologistRole(role, menu) ||
    isAdmissionsRole(role, menu) ||
    isStudentRole(role) ||
    isParentRole(role) ||
    isHrRole(role, menu) ||
    isItRole(role, menu) ||
    isFinanceRole(role, menu)
  ) {
    return false;
  }
  const r = (role || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  if (r.includes('sinif r') || r.includes('sinif rehber') || r.includes('homeroom')) {
    return false;
  }
  if (
    r.includes('müəllim') ||
    r.includes('muellim') ||
    r.includes('teacher') ||
    r.includes('pedaqoq') ||
    r.includes('tərbiyəçi') ||
    r.includes('terbiye')
  ) {
    return true;
  }
  // If user has access to Journal or Schedule and is not super admin / admissions / hr
  if (
    menu.length > 0 &&
    (menuContainsUrl(menu, '/operations/attendance') || menuContainsUrl(menu, '/academic/scheduling')) &&
    !menuContainsUrl(menu, '/employee/employees')
  ) {
    return true;
  }
  return false;
}

export function isStudentRole(role: string): boolean {
  if (isAdmissionsRole(role)) return false;
  const r = (role || '').trim().toLowerCase();
  return (
    r === 'şagird' ||
    r === 'sagird' ||
    r === 'tələbə' ||
    r === 'telebe' ||
    r === 'student' ||
    r.includes('tələbə') ||
    r.includes('telebe') ||
    (r.includes('şagird') && !r.includes('rəhbər') && !r.includes('mütəxəssis') && !r.includes('departament')) ||
    (r.includes('sagird') && !r.includes('rehber') && !r.includes('mutexessis') && !r.includes('departament')) ||
    r.includes('student')
  );
}

export function isParentRole(role: string): boolean {
  if (isAdmissionsRole(role)) return false;
  const r = (role || '').trim().toLowerCase();
  return (
    r === 'valideyn' ||
    r === 'parent' ||
    (r.includes('valideyn') && !r.includes('valideynlərlə') && !r.includes('valideynlerle') && !r.includes('rəhbər') && !r.includes('mütəxəssis'))
  );
}

export const BRAND_COLORS = {
  navy: '#0F172A',
  navyLight: '#1E293B',
  royal: '#2563EB',
  royalDark: '#1D4ED8',
  indigo: '#4F46E5',
  gold: '#D97706',
  emerald: '#10B981',
  danger: '#EF4444',
  surfaceLight: '#F8FAFC',
  surfaceDark: '#0B1120',
  cardLight: '#FFFFFF',
  cardDark: '#111827',
  borderLight: '#E2E8F0',
  borderDark: '#1F2937',
  textPrimaryLight: '#0F172A',
  textSecondaryLight: '#64748B',
  textPrimaryDark: '#F8FAFC',
  textSecondaryDark: '#94A3B8',
} as const;

export interface DrawerMenuItem {
  title: string;
  url: string | null;
  active: boolean;
  iconHint?: string;
  children: DrawerMenuItem[];
}

export interface PortalUserInfo {
  name: string;
  role: string;
  unreadCount: number;
}

export interface RoleSwitchOption {
  kind: 'role' | 'guard';
  value: string;
  label: string;
  active: boolean;
}
