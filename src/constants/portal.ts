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
  tickets: `${PORTAL_BASE_URL}/panel/tickets`,
  notifications: `${PORTAL_BASE_URL}/panel/notifications`,
  profile: `${PORTAL_BASE_URL}/panel/profile`,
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
