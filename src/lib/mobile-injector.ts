/**
 * Client-side CSS + JS injector for portal.idrak.edu.az.
 * Zero changes required on the Laravel server.
 *
 * Restyles all Web Dashboard views (Admin, Staff, Teacher, Parent, Student)
 * into clean Flutter-style rounded cards under the NativeDashboardHero while
 * keeping 100% of real Web data, filters, permissions, and endpoints intact.
 */

import { STUDENTS_MOBILE_CSS, STUDENTS_MOBILE_JS } from '@/lib/modules/students-mobile';
import { PARENTS_MOBILE_CSS, PARENTS_MOBILE_JS } from '@/lib/modules/parents-mobile';
import { FINANCE_MOBILE_CSS, FINANCE_MOBILE_JS } from '@/lib/modules/finance-mobile';
import { GENERAL_LEDGER_MOBILE_CSS, GENERAL_LEDGER_MOBILE_JS } from '@/lib/modules/general-ledger-mobile';
import { BANK_ACCOUNTS_MOBILE_CSS, BANK_ACCOUNTS_MOBILE_JS } from '@/lib/modules/bank-accounts-mobile';
import { TUITION_FEES_MOBILE_CSS, TUITION_FEES_MOBILE_JS } from '@/lib/modules/tuition-fees-mobile';
import { ACADEMIC_FOUNDATIONS_MOBILE_CSS, ACADEMIC_FOUNDATIONS_MOBILE_JS } from '@/lib/modules/academic-foundations-mobile';
import { EMPLOYEES_MOBILE_CSS, EMPLOYEES_MOBILE_JS } from '@/lib/modules/employees-mobile';
import { TRANSITIONS_MOBILE_CSS, TRANSITIONS_MOBILE_JS } from '@/lib/modules/transitions-mobile';
import { ADMISSIONS_MOBILE_CSS, ADMISSIONS_MOBILE_JS } from '@/lib/modules/admissions-mobile';
import { GRADUATIONS_MOBILE_CSS, GRADUATIONS_MOBILE_JS } from '@/lib/modules/graduations-mobile';
import { CLASSES_MOBILE_CSS, CLASSES_MOBILE_JS } from '@/lib/modules/classes-mobile';
import { JOURNAL_MOBILE_CSS, JOURNAL_MOBILE_JS } from '@/lib/modules/journal-mobile';
import { SCHEDULE_MOBILE_CSS, SCHEDULE_MOBILE_JS } from '@/lib/modules/schedule-mobile';
import { PARALLEL_LESSONS_MOBILE_CSS, PARALLEL_LESSONS_MOBILE_JS } from '@/lib/modules/parallel-lessons-mobile';
import { ASSIGNMENTS_MOBILE_CSS, ASSIGNMENTS_MOBILE_JS } from '@/lib/modules/assignments-mobile';
import { NOTES_MOBILE_CSS, NOTES_MOBILE_JS } from '@/lib/modules/notes-mobile';
import { CLUBS_MOBILE_CSS, CLUBS_MOBILE_JS } from '@/lib/modules/clubs-mobile';
import { LIBRARY_MOBILE_CSS, LIBRARY_MOBILE_JS } from '@/lib/modules/library-mobile';
import { PARENT_CONTRACTS_MOBILE_CSS, PARENT_CONTRACTS_MOBILE_JS } from '@/lib/modules/parent-contracts-mobile';
import { PARENT_REQUESTS_MOBILE_CSS, PARENT_REQUESTS_MOBILE_JS } from '@/lib/modules/parent-requests-mobile';
import { PSYCHOLOGY_MOBILE_CSS, PSYCHOLOGY_MOBILE_JS } from '@/lib/modules/psychology-mobile';
import { NOTIFICATIONS_MOBILE_CSS, NOTIFICATIONS_MOBILE_JS } from '@/lib/modules/notifications-mobile';
import { ADMISSIONS_HOME_MOBILE_CSS, ADMISSIONS_HOME_MOBILE_JS } from '@/lib/modules/admissions-home-mobile';
import { ADMISSIONS_SPECIALIST_HOME_MOBILE_CSS, ADMISSIONS_SPECIALIST_HOME_MOBILE_JS } from '@/lib/modules/admissions-specialist-home-mobile';
import { LIBRARY_HOME_MOBILE_CSS, LIBRARY_HOME_MOBILE_JS } from '@/lib/modules/library-home-mobile';
import { PSYCHOLOGIST_HOME_MOBILE_CSS, PSYCHOLOGIST_HOME_MOBILE_JS } from '@/lib/modules/psychologist-home-mobile';
import { EXTRA_ROLES_HOME_MOBILE_CSS, EXTRA_ROLES_HOME_MOBILE_JS } from '@/lib/modules/extra-roles-home-mobile';
import { METOD_HOME_MOBILE_CSS, METOD_HOME_MOBILE_JS } from '@/lib/modules/metod-home-mobile';
import { NEZARETCI_HOME_MOBILE_CSS, NEZARETCI_HOME_MOBILE_JS } from '@/lib/modules/nezaretci-home-mobile';
import { HR_HOME_MOBILE_CSS, HR_HOME_MOBILE_JS } from '@/lib/modules/hr-home-mobile';
import { TEACHER_HOME_MOBILE_CSS, TEACHER_HOME_MOBILE_JS } from '@/lib/modules/teacher-home-mobile';
import { MEDICAL_MOBILE_CSS, MEDICAL_MOBILE_JS } from '@/lib/modules/medical-mobile';
import { EXAMS_MOBILE_CSS, EXAMS_MOBILE_JS } from '@/lib/modules/exams-mobile';
import { TICKETS_MOBILE_CSS, TICKETS_MOBILE_JS } from '@/lib/modules/tickets-mobile';
import { STRUCTURE_MOBILE_CSS, STRUCTURE_MOBILE_JS } from '@/lib/modules/structure-mobile';
import { DOCUMENTS_MOBILE_CSS, DOCUMENTS_MOBILE_JS } from '@/lib/modules/documents-mobile';
import { ATTENDANCE_MOBILE_CSS, ATTENDANCE_MOBILE_JS } from '@/lib/modules/attendance-mobile';
import { DYNAMIC_SECTIONS_MOBILE_CSS, DYNAMIC_SECTIONS_MOBILE_JS } from '@/lib/modules/dynamic-sections-mobile';
import { SYSTEM_ADMIN_MOBILE_CSS, SYSTEM_ADMIN_MOBILE_JS } from '@/lib/modules/system-admin-mobile';
import { FINAL_GRADING_MOBILE_CSS, FINAL_GRADING_MOBILE_JS } from '@/lib/modules/final-grading-mobile';
import { CURRICULUM_MOBILE_CSS, CURRICULUM_MOBILE_JS } from '@/lib/modules/curriculum-mobile';
import { IT_HOME_MOBILE_CSS, IT_HOME_MOBILE_JS } from '@/lib/modules/it-home-mobile';
import { SINIF_REHBERI_HOME_MOBILE_CSS, SINIF_REHBERI_HOME_MOBILE_JS } from '@/lib/modules/sinif-rehberi-home-mobile';
import { DIREKTOR_MUAVINI_HOME_MOBILE_CSS, DIREKTOR_MUAVINI_HOME_MOBILE_JS } from '@/lib/modules/direktor-muavini-home-mobile';
import { DIREKTOR_HOME_MOBILE_CSS, DIREKTOR_HOME_MOBILE_JS } from '@/lib/modules/direktor-home-mobile';
import { FINANCE_HOME_MOBILE_CSS, FINANCE_HOME_MOBILE_JS } from '@/lib/modules/finance-home-mobile';
import { TEACHERS_MOBILE_CSS, TEACHERS_MOBILE_JS } from '@/lib/modules/teachers-mobile';
import { ATTENDANCE_STATS_MOBILE_CSS, ATTENDANCE_STATS_MOBILE_JS } from '@/lib/modules/attendance-statistics-mobile';
import { WORKLOAD_REPORT_MOBILE_CSS, WORKLOAD_REPORT_MOBILE_JS } from '@/lib/modules/workload-report-mobile';

export const MOBILE_CUSTOM_CSS = `
  /* Hide web chrome — replaced by native Liquid Glass tabs, native header/hero, and native drawer */
  html body #page-topbar,
  html body[data-sidebar] #page-topbar,
  html body .vertical-menu,
  html body[data-sidebar] .vertical-menu,
  html body.vertical-collpsed .vertical-menu,
  html body.sidebar-enable .vertical-menu,
  html body #layout-wrapper .vertical-menu,
  html body .right-bar,
  html body .rightbar-overlay,
  html body footer.footer,
  html body .page-title-box {
    display: none !important;
    visibility: hidden !important;
    width: 0 !important;
    height: 0 !important;
    overflow: hidden !important;
    opacity: 0 !important;
    pointer-events: none !important;
    position: fixed !important;
    left: -9999px !important;
  }

  :root {
    --idrak-tab-clearance: 26px;
    --idrak-page-bottom: 82px;
    --idrak-fab-bottom: 18px;
  }

  html.idrak-ios {
    --idrak-tab-clearance: calc(108px + env(safe-area-inset-bottom, 20px));
    --idrak-page-bottom: calc(128px + env(safe-area-inset-bottom, 20px));
    --idrak-fab-bottom: calc(104px + env(safe-area-inset-bottom, 20px));
  }

  /* Clean Flutter-like light canvas + smooth single-container scroll */
  html,
  body {
    background-color: #F4F6FB !important;
    height: auto !important;
    min-height: 100% !important;
    max-height: none !important;
    overflow-x: hidden !important;
    overflow-y: auto !important;
    overscroll-behavior-y: auto !important;
    -webkit-overflow-scrolling: touch !important;
    -webkit-tap-highlight-color: transparent !important;
    touch-action: pan-y pinch-zoom !important;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
  }

  /* IMPORTANT (iOS WKWebView): Do NOT put -webkit-overflow-scrolling: touch on layout wrappers
     because it creates a stacking context that traps nested Bootstrap .modal elements BEHIND .modal-backdrop! */
  #layout-wrapper,
  .main-content,
  .container-fluid,
  [data-simplebar] .simplebar-content-wrapper {
    margin-left: 0 !important;
    margin-right: 0 !important;
    padding-top: 0 !important;
    height: auto !important;
    min-height: 0 !important;
    max-height: none !important;
    overflow-y: visible !important;
  }

  .page-content {
    padding: 8px 10px var(--idrak-page-bottom) 10px !important;
    height: auto !important;
    max-height: none !important;
    overflow: visible !important;
  }

  /* Compact, executive Flutter card aesthetics globally */
  .card,
  .kpi-card,
  .metric-card,
  .dashboard-card,
  .st-feature-box,
  .pr-feature-box {
    background: #FFFFFF !important;
    border-radius: 16px !important;
    border: 1px solid rgba(15, 23, 42, 0.055) !important;
    box-shadow: 0 3px 12px rgba(15, 23, 42, 0.035) !important;
  }

  .card {
    margin-bottom: 9px !important;
  }

  .card-header {
    background: transparent !important;
    border-bottom: 1px solid rgba(15, 23, 42, 0.055) !important;
    border-top-left-radius: 16px !important;
    border-top-right-radius: 16px !important;
    padding: 10px 13px !important;
  }

  .card-body {
    padding: 11px 12px !important;
  }

  /* Compact dashboard KPI / stat typography */
  .dashboard-page .row {
    --bs-gutter-x: 8px !important;
    --bs-gutter-y: 8px !important;
  }
  .dashboard-page h3,
  .dashboard-page h4 {
    font-size: 16px !important;
    letter-spacing: -0.2px !important;
  }
  .dashboard-page h5,
  .dashboard-page .card-title {
    font-size: 13.5px !important;
    font-weight: 700 !important;
  }
  .dashboard-page p,
  .dashboard-page .text-muted {
    font-size: 11.5px !important;
  }

  /* =========================================================
     FLUTTER-STYLE DASHBOARD RE-DESIGN (ALL ROLES, 100% REAL DATA)
     ========================================================= */

  /* 1. Flatten dark web hero box into clean Flutter section wrapper
        because NativeDashboardHero sits as an absolute GPU-animated overlay above /panel */
  .page-content.dashboard-page {
    padding-top: var(--idrak-hero-h, 268px) !important;
    padding-bottom: var(--idrak-page-bottom) !important;
  }

  .dashboard-page .dash-hero-banner {
    background: transparent !important;
    background-image: none !important;
    border: none !important;
    box-shadow: none !important;
    padding: 0 !important;
    margin: 0 !important;
    color: #0F172A !important;
  }

  /* Hide duplicate welcome/date AND Journal Fill widget on mobile dashboard */
  .dashboard-page .dash-hero-banner > div:first-child,
  .dashboard-page #journal-leader-widget,
  .dashboard-page .calendar-widget-card,
  .dashboard-page #contractsChart,
  .dashboard-page #incomeExpenseChart,
  .dashboard-page #paymentMethodChart,
  .dashboard-page #calculator-card,
  .dashboard-page #calcForm,
  .dashboard-page canvas#contractsChart,
  .dashboard-page canvas#incomeExpenseChart,
  .dashboard-page canvas#paymentMethodChart,
  .dashboard-page .row:has(#contractsChart),
  .dashboard-page .row:has(#incomeExpenseChart),
  .dashboard-page .row:has(#paymentMethodChart),
  .dashboard-page .row:has(#calculator-card),
  .idrak-mobile-hidden {
    display: none !important;
    visibility: hidden !important;
  }

  /* 2. Quick Shortcuts Row inside hero banner -> Clean 3-column Flutter grid (for Admin & standard roles) */
  .dashboard-page .dash-hero-banner > div.d-flex.flex-wrap.gap-2.mt-4,
  .dashboard-page .dash-hero-banner > div.d-flex.align-items-center.flex-wrap.gap-2.mt-4 {
    display: grid !important;
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    gap: 8px !important;
    margin: 4px 0 14px 0 !important;
    padding: 0 !important;
    border-top: none !important;
  }

  .dashboard-page .dash-hero-banner > div.d-flex.flex-wrap.gap-2.mt-4 > span:first-child,
  .dashboard-page .dash-hero-banner > div.d-flex.align-items-center.flex-wrap.gap-2.mt-4 > span:first-child {
    grid-column: 1 / -1 !important;
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
    color: #475569 !important;
    font-size: 11px !important;
    font-weight: 800 !important;
    letter-spacing: 0.4px !important;
    margin: 2px 0 2px 0 !important;
    padding-left: 8px !important;
    border-left: 3px solid #2563EB !important;
  }

  .dashboard-page .dash-hero-banner > div.d-flex.flex-wrap.gap-2.mt-4 > span:first-child i,
  .dashboard-page .dash-hero-banner > div.d-flex.align-items-center.flex-wrap.gap-2.mt-4 > span:first-child i {
    display: none !important;
  }

  .dashboard-page .dash-hero-banner > div.d-flex.flex-wrap.gap-2.mt-4 > a.btn,
  .dashboard-page .dash-hero-banner > div.d-flex.align-items-center.flex-wrap.gap-2.mt-4 > a.btn {
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    border-radius: 16px !important;
    padding: 12px 6px 10px 6px !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 7px !important;
    text-align: center !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    color: #0F172A !important;
    box-shadow: 0 3px 10px rgba(15, 23, 42, 0.04) !important;
    margin: 0 !important;
    min-height: 78px !important;
    line-height: 1.2 !important;
  }

  .dashboard-page .dash-hero-banner > div.d-flex.flex-wrap.gap-2.mt-4 > a.btn i,
  .dashboard-page .dash-hero-banner > div.d-flex.align-items-center.flex-wrap.gap-2.mt-4 > a.btn i {
    width: 34px !important;
    height: 34px !important;
    border-radius: 11px !important;
    background: #F1F5F9 !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 15px !important;
    margin: 0 !important;
  }

  /* Hide web shortcuts row ONLY when a role-tailored mobile hub (#idrak-staff-mobile-hub) replaces it */
  .dashboard-page.idrak-has-staff-hub .dash-hero-banner > div.d-flex.flex-wrap.gap-2.mt-4,
  .dashboard-page.idrak-has-staff-hub .dash-hero-banner > div.d-flex.align-items-center.flex-wrap.gap-2.mt-4 {
    display: none !important;
  }

  /* 3. Metric Cards Grid -> Symmetrical, Clean 2-Column Executive KPI Cards */
  .dashboard-page .row.g-3.mb-4 {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 8px !important;
    margin: 0 0 12px 0 !important;
    align-items: stretch !important;
  }

  .dashboard-page .row.g-3.mb-4 > [class*="col-"] {
    width: 100% !important;
    max-width: 100% !important;
    padding: 0 !important;
    margin: 0 !important;
    display: flex !important;
  }

  .dashboard-page .metric-card {
    padding: 11px 12px !important;
    width: 100% !important;
    height: 100% !important;
    min-height: 0 !important;
    border-radius: 15px !important;
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.055) !important;
    box-shadow: 0 3px 10px rgba(15, 23, 42, 0.03) !important;
    display: flex !important;
    flex-direction: column !important;
    justify-content: space-between !important;
    gap: 8px !important;
  }

  .dashboard-page .metric-card > .d-flex.align-items-start.justify-content-between {
    margin-bottom: 0 !important;
    align-items: center !important;
    gap: 6px !important;
  }

  .dashboard-page .metric-card .metric-label {
    font-size: 9px !important;
    font-weight: 800 !important;
    color: #64748B !important;
    letter-spacing: 0.2px !important;
    text-transform: uppercase !important;
    line-height: 1.25 !important;
    display: block !important;
    margin-bottom: 3px !important;
  }

  .dashboard-page .metric-card .metric-num {
    font-size: 17.5px !important;
    font-weight: 900 !important;
    color: #0F172A !important;
    margin: 0 !important;
    line-height: 1.15 !important;
    letter-spacing: -0.4px !important;
  }

  .dashboard-page .metric-card .metric-icon-wrap {
    width: 30px !important;
    height: 30px !important;
    border-radius: 9px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    flex-shrink: 0 !important;
    font-size: 13px !important;
  }

  /* Compact, uniform micro-pills inside the 4 KPI cards (tight, aligned, no blank gaps) */
  .dashboard-page .metric-card .border-top,
  .dashboard-page .metric-card .mt-3,
  .dashboard-page .metric-card .mt-4,
  .dashboard-page .metric-card .pt-2,
  .dashboard-page .metric-card .pt-3 {
    margin-top: 0 !important;
    padding-top: 7px !important;
    border-top: 1px solid #F1F5F9 !important;
  }

  .dashboard-page .metric-card .badge,
  .dashboard-page .metric-card .metric-pill,
  .dashboard-page .metric-card .d-flex.flex-wrap > span,
  .dashboard-page .metric-card .d-flex.flex-wrap > a {
    font-size: 9px !important;
    font-weight: 700 !important;
    padding: 2.5px 6px !important;
    border-radius: 6px !important;
    line-height: 1.25 !important;
    border: none !important;
    box-shadow: none !important;
    white-space: nowrap !important;
  }

  .dashboard-page .metric-card .d-flex.flex-wrap {
    gap: 4px !important;
    align-items: center !important;
  }

  /* Compact upcoming birthdays / activity lists */
  .dashboard-page .list-group-item {
    padding: 8px 10px !important;
    font-size: 12.5px !important;
  }

  /* 4. Parent & Student Hero Cards -> Clean White Flutter Cards (hide redundant bg photo/title) */
  .dashboard-page .pr-hero-card,
  .dashboard-page .st-hero-card {
    background: #FFFFFF !important;
    background-image: none !important;
    color: #0F172A !important;
    min-height: auto !important;
    border-radius: 20px !important;
    border: 1px solid rgba(15, 23, 42, 0.05) !important;
    box-shadow: 0 4px 16px rgba(15, 23, 42, 0.04) !important;
  }

  .dashboard-page .pr-hero-card .text-white,
  .dashboard-page .st-hero-card .text-white,
  .dashboard-page .pr-hero-card h2,
  .dashboard-page .st-hero-card h2,
  .dashboard-page .pr-hero-card h3,
  .dashboard-page .st-hero-card h3 {
    color: #0F172A !important;
  }

  .dashboard-page .pr-hero-card .text-white-50,
  .dashboard-page .st-hero-card .text-white-50 {
    color: #64748B !important;
  }

  .dashboard-page .pr-badge,
  .dashboard-page .st-badge {
    background: rgba(37, 99, 235, 0.1) !important;
    color: #2563EB !important;
  }

  .dashboard-page .pr-banner-pattern,
  .dashboard-page .st-banner-pattern,
  .dashboard-page .school-hero-card {
    display: none !important;
  }

  /* 4b. Student Mobile Command Hub (#idrak-student-mobile-hub — 100% Mobile-Only) */
  /* Zero-flash: immediately hide bulky student web rows before first paint so old layout NEVER flashes! */
  .dashboard-page:has(.st-hero-card) > .container-fluid > .row:not(:has(#dashboardBannerCarousel)):not(:has(.banner-card-item)) {
    display: none !important;
  }

  #idrak-student-mobile-hub {
    margin: 4px 0 12px !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
  }

  .idrak-st-radar-card {
    background: linear-gradient(145deg, #0F172A 0%, #172554 55%, #1E3A8A 100%) !important;
    border-radius: 20px !important;
    padding: 13px 14px !important;
    color: #FFFFFF !important;
    box-shadow: 0 8px 24px rgba(15, 23, 42, 0.16) !important;
    border: 1px solid rgba(255, 255, 255, 0.1) !important;
  }

  .idrak-st-top-row {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
    margin-bottom: 10px !important;
  }

  .idrak-st-class-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    background: rgba(255, 255, 255, 0.12) !important;
    border: 1px solid rgba(255, 255, 255, 0.18) !important;
    color: #E2E8F0 !important;
    border-radius: 999px !important;
    padding: 4px 10px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
  }

  .idrak-st-gpa-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    background: rgba(255, 255, 255, 0.96) !important;
    color: #0F172A !important;
    border-radius: 999px !important;
    padding: 4px 11px !important;
    font-size: 12px !important;
    font-weight: 800 !important;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.18) !important;
  }

  .idrak-st-gpa-rank {
    font-size: 10.5px !important;
    font-weight: 700 !important;
    padding: 1px 6px !important;
    border-radius: 999px !important;
    background: rgba(16, 185, 129, 0.14) !important;
    color: #059669 !important;
  }

  .idrak-st-lesson-box {
    border-radius: 14px !important;
    padding: 10px 12px !important;
    margin-bottom: 10px !important;
    display: block !important;
    text-decoration: none !important;
    color: #FFFFFF !important;
  }

  .idrak-st-lesson-box.is-live {
    background: linear-gradient(135deg, rgba(16, 185, 129, 0.24) 0%, rgba(5, 150, 105, 0.34) 100%) !important;
    border: 1px solid rgba(52, 211, 153, 0.5) !important;
  }

  .idrak-st-lesson-box.is-upcoming {
    background: linear-gradient(135deg, rgba(245, 158, 11, 0.22) 0%, rgba(217, 119, 6, 0.3) 100%) !important;
    border: 1px solid rgba(251, 191, 36, 0.5) !important;
  }

  .idrak-st-lesson-box.is-done {
    background: rgba(255, 255, 255, 0.08) !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
  }

  .idrak-st-lesson-head {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 6px !important;
    margin-bottom: 4px !important;
  }

  .idrak-st-status-tag {
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    font-size: 10px !important;
    font-weight: 800 !important;
    letter-spacing: 0.4px !important;
    text-transform: uppercase !important;
  }

  .idrak-st-pulse-dot {
    width: 7px !important;
    height: 7px !important;
    border-radius: 50% !important;
    display: inline-block !important;
    animation: idrakStPulse 1.6s infinite !important;
  }

  @keyframes idrakStPulse {
    0% { transform: scale(0.9); opacity: 1; }
    50% { transform: scale(1.35); opacity: 0.55; }
    100% { transform: scale(0.9); opacity: 1; }
  }

  .idrak-st-lesson-title {
    font-size: 14.5px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    line-height: 1.25 !important;
    margin-bottom: 3px !important;
  }

  .idrak-st-lesson-meta {
    font-size: 11px !important;
    color: rgba(255, 255, 255, 0.82) !important;
    display: flex !important;
    flex-wrap: wrap !important;
    gap: 8px !important;
    align-items: center !important;
  }

  .idrak-st-progress-track {
    height: 4px !important;
    border-radius: 999px !important;
    background: rgba(255, 255, 255, 0.18) !important;
    overflow: hidden !important;
    margin-top: 8px !important;
  }

  .idrak-st-progress-fill {
    height: 100% !important;
    border-radius: 999px !important;
    background: #34D399 !important;
  }

  .idrak-st-kpi-strip {
    display: grid !important;
    grid-template-columns: repeat(4, 1fr) !important;
    gap: 6px !important;
  }

  .idrak-st-kpi-cell {
    background: rgba(255, 255, 255, 0.09) !important;
    border: 1px solid rgba(255, 255, 255, 0.12) !important;
    border-radius: 12px !important;
    padding: 7px 6px !important;
    text-align: center !important;
  }

  .idrak-st-kpi-val {
    font-size: 14px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    line-height: 1.15 !important;
  }

  .idrak-st-kpi-lbl {
    font-size: 9.5px !important;
    font-weight: 600 !important;
    color: rgba(255, 255, 255, 0.72) !important;
    margin-top: 2px !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .idrak-st-shortcuts {
    display: grid !important;
    grid-template-columns: repeat(3, 1fr) !important;
    gap: 8px !important;
  }

  .idrak-st-shortcut {
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    border-radius: 16px !important;
    padding: 10px 8px !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 5px !important;
    text-decoration: none !important;
    box-shadow: 0 2px 10px rgba(15, 23, 42, 0.04) !important;
    position: relative !important;
    transition: transform 0.12s ease !important;
  }

  .idrak-st-shortcut:active {
    transform: scale(0.95) !important;
    background: #F8FAFC !important;
  }

  .idrak-st-shortcut-ico {
    width: 36px !important;
    height: 36px !important;
    border-radius: 11px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 16px !important;
  }

  .idrak-st-shortcut-lbl {
    font-size: 11.5px !important;
    font-weight: 700 !important;
    color: #0F172A !important;
    text-align: center !important;
    line-height: 1.15 !important;
  }

  .idrak-st-shortcut-badge {
    position: absolute !important;
    top: 6px !important;
    right: 8px !important;
    min-width: 18px !important;
    height: 18px !important;
    padding: 0 5px !important;
    border-radius: 999px !important;
    background: #EF4444 !important;
    color: #FFFFFF !important;
    font-size: 10px !important;
    font-weight: 800 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
  }

  /* =========================================================
     4b. 2026 STAFF / ADMIN / ADMISSIONS ROLE HOME HUB
     ========================================================= */
  #idrak-staff-mobile-hub {
    display: flex !important;
    flex-direction: column !important;
    gap: 12px !important;
    margin-bottom: 14px !important;
  }

  .idrak-staff-hero-card {
    background: linear-gradient(135deg, #081028 0%, #0E1D42 58%, #162E63 100%) !important;
    background-color: #081028 !important;
    border-radius: 22px !important;
    padding: 14px 14px 13px !important;
    color: #FFFFFF !important;
    border: 1px solid rgba(255, 255, 255, 0.1) !important;
    box-shadow: 0 10px 26px rgba(8, 16, 40, 0.2) !important;
  }

  .idrak-staff-hero-top {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
    margin-bottom: 11px !important;
  }

  .idrak-staff-role-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    background: rgba(255, 255, 255, 0.11) !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    color: #F1F5F9 !important;
    border-radius: 999px !important;
    padding: 4px 10px !important;
    font-size: 11px !important;
    font-weight: 700 !important;
    max-width: 76% !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    white-space: nowrap !important;
  }

  .idrak-staff-live-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    background: rgba(16, 185, 129, 0.18) !important;
    border: 1px solid rgba(52, 211, 153, 0.35) !important;
    color: #6EE7B7 !important;
    border-radius: 999px !important;
    padding: 3px 9px !important;
    font-size: 10.5px !important;
    font-weight: 800 !important;
    flex-shrink: 0 !important;
  }

  .idrak-staff-kpi-row {
    display: grid !important;
    gap: 8px !important;
  }

  .idrak-staff-kpi-box {
    background: rgba(255, 255, 255, 0.08) !important;
    border: 1px solid rgba(255, 255, 255, 0.12) !important;
    border-radius: 14px !important;
    padding: 9px 10px !important;
    text-decoration: none !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 3px !important;
    min-width: 0 !important;
  }

  .idrak-staff-kpi-lbl {
    font-size: 10px !important;
    font-weight: 700 !important;
    color: rgba(203, 213, 225, 0.85) !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .idrak-staff-kpi-val {
    font-size: 17px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    letter-spacing: -0.3px !important;
    line-height: 1.15 !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .idrak-staff-sec-title {
    font-size: 12.5px !important;
    font-weight: 800 !important;
    color: #334155 !important;
    letter-spacing: 0.1px !important;
    margin: 0 2px -4px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
  }

  .dashboard-page .list-group-item .btn-sm {
    padding: 4px 10px !important;
    min-height: 28px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    border-radius: 8px !important;
    line-height: 1.2 !important;
  }

  /* =========================================================
     GLOBAL 2026 MOBILE FILTER PANEL STANDARD (.filter-area)
     Applies cleanly across ALL pages in the mobile app!
     ========================================================= */
  .filter-area.card {
    border-radius: 20px !important;
    border: 1px solid rgba(15, 23, 42, 0.07) !important;
    box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06) !important;
    background: #FFFFFF !important;
    margin-bottom: 12px !important;
    overflow: hidden !important;
  }

  .filter-area .filter-form.card-body {
    padding: 14px !important;
  }

  .filter-area .filter-fields-wrapper {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 10px !important;
    width: 100% !important;
  }

  .filter-area .filtering_items {
    width: 100% !important;
    max-width: 100% !important;
    flex: none !important;
    padding: 0 !important;
    margin: 0 !important;
  }

  .filter-area .filtering_items:has(.input-group) {
    grid-column: span 2 !important;
  }

  .filter-area .form-group {
    margin-bottom: 0 !important;
    width: 100% !important;
  }

  .filter-area .form-label,
  .filter-area label {
    font-size: 11px !important;
    font-weight: 700 !important;
    color: #475569 !important;
    margin-bottom: 4px !important;
    display: block !important;
  }

  .filter-area .form-control,
  .filter-area .form-select,
  .filter-area .select2-container,
  .filter-area .select2-selection--single {
    width: 100% !important;
    min-width: 0 !important;
    height: 40px !important;
    min-height: 40px !important;
    border-radius: 12px !important;
    border-color: #E2E8F0 !important;
    font-size: 13px !important;
    background-color: #F8FAFC !important;
  }

  .filter-area .select2-selection--single {
    display: flex !important;
    align-items: center !important;
    padding: 0 28px 0 11px !important;
  }

  .filter-area .select2-selection__rendered {
    line-height: 38px !important;
    padding: 0 !important;
    color: #0F172A !important;
    font-weight: 600 !important;
  }

  .filter-area .select2-selection__arrow {
    height: 38px !important;
    right: 6px !important;
  }

  .filter-area .input-group {
    display: flex !important;
    flex-wrap: nowrap !important;
    gap: 6px !important;
  }

  .filter-area .input-group .form-control {
    flex: 1 !important;
    border-radius: 12px !important;
  }

  .filter-area .scan-barcode-btn {
    width: 40px !important;
    height: 40px !important;
    border-radius: 12px !important;
    padding: 0 !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    background: #F1F5F9 !important;
    border-color: #CBD5E1 !important;
    color: #0F172A !important;
    flex-shrink: 0 !important;
  }

  .filter-area .filter-buttons,
  .filter-area .filtering_items:has(button[type="submit"]),
  .filter-area .d-flex:has(button[type="submit"]) {
    grid-column: span 2 !important;
    display: flex !important;
    gap: 8px !important;
    margin-top: 4px !important;
    width: 100% !important;
  }

  .filter-area button[type="submit"],
  .filter-area .btn-primary,
  .filter-area .btn-secondary,
  .filter-area .btn-outline-secondary,
  .filter-area a.btn {
    flex: 1 !important;
    height: 40px !important;
    min-height: 40px !important;
    border-radius: 12px !important;
    font-size: 13px !important;
    font-weight: 700 !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 6px !important;
    padding: 0 14px !important;
    white-space: nowrap !important;
  }

  .filter-area button[type="submit"],
  .filter-area .btn-primary {
    background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%) !important;
    border: none !important;
    color: #FFFFFF !important;
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.25) !important;
  }

  .filter-area .btn-secondary,
  .filter-area .btn-outline-secondary {
    background: #F1F5F9 !important;
    border: 1px solid #CBD5E1 !important;
    color: #334155 !important;
  }

  /* =========================================================
     4c. 2026-2027 FLAGSHIP TITANIUM NFC STUDENT ID CARD
     Apple Wallet / Revolut Ultra aesthetic + 3D Flip + NFC Radar
     ========================================================= */
  .idrak-idcard-preview {
    position: relative !important;
    border-radius: 22px !important;
    padding: 15px 16px 13px !important;
    background:
      radial-gradient(120% 90% at 100% 0%, rgba(56, 189, 248, 0.22) 0%, transparent 52%),
      radial-gradient(90% 90% at 0% 100%, rgba(245, 158, 11, 0.16) 0%, transparent 55%),
      linear-gradient(140deg, #060B18 0%, #0D1936 48%, #152C62 84%, #09132B 100%) !important;
    color: #FFFFFF !important;
    overflow: hidden !important;
    cursor: pointer !important;
    border: 1px solid rgba(253, 224, 71, 0.32) !important;
    box-shadow:
      0 14px 32px rgba(6, 11, 24, 0.28),
      0 2px 6px rgba(6, 11, 24, 0.16),
      inset 0 1px 0 rgba(255, 255, 255, 0.18) !important;
    transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s ease !important;
    user-select: none !important;
    -webkit-tap-highlight-color: transparent !important;
  }

  .idrak-idcard-preview:active {
    transform: scale(0.965) !important;
    box-shadow: 0 6px 18px rgba(6, 11, 24, 0.3) !important;
  }

  /* Security micro-dot guilloché texture */
  .idrak-idcard-grid {
    position: absolute !important;
    inset: 0 !important;
    background-image: radial-gradient(rgba(255, 255, 255, 0.09) 1px, transparent 1px) !important;
    background-size: 14px 14px !important;
    mask-image: linear-gradient(135deg, rgba(0,0,0,0.65), transparent 78%) !important;
    -webkit-mask-image: linear-gradient(135deg, rgba(0,0,0,0.65), transparent 78%) !important;
    pointer-events: none !important;
    z-index: 0 !important;
  }

  /* Prismatic titanium sheen sweep */
  .idrak-idcard-preview::before,
  .idrak-idcard-face::before {
    content: '' !important;
    position: absolute !important;
    inset: -20% !important;
    background: linear-gradient(
      115deg,
      transparent 30%,
      rgba(255, 255, 255, 0.05) 44%,
      rgba(253, 230, 138, 0.16) 50%,
      rgba(125, 211, 252, 0.12) 54%,
      transparent 68%
    ) !important;
    transform: translateX(-120%) !important;
    animation: idrakTitaniumSweep 5.8s cubic-bezier(0.4, 0, 0.2, 1) infinite !important;
    pointer-events: none !important;
    z-index: 1 !important;
  }

  @keyframes idrakTitaniumSweep {
    0%, 52% { transform: translateX(-120%); }
    100% { transform: translateX(120%); }
  }

  .idrak-idcard-top {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    margin-bottom: 12px !important;
    position: relative !important;
    z-index: 2 !important;
  }

  .idrak-idcard-brand {
    display: flex !important;
    align-items: center !important;
    gap: 9px !important;
  }

  .idrak-idcard-crest {
    width: 30px !important;
    height: 30px !important;
    border-radius: 9px !important;
    background: linear-gradient(145deg, #FDE68A 0%, #F59E0B 52%, #B45309 100%) !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    color: #060B18 !important;
    font-size: 13px !important;
    font-weight: 900 !important;
    letter-spacing: -0.5px !important;
    box-shadow: 0 3px 10px rgba(245, 158, 11, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.55) !important;
  }

  .idrak-idcard-brand-title {
    font-size: 11px !important;
    font-weight: 800 !important;
    letter-spacing: 1.4px !important;
    color: #FEF3C7 !important;
    line-height: 1.15 !important;
  }

  .idrak-idcard-brand-sub {
    font-size: 8.5px !important;
    font-weight: 700 !important;
    letter-spacing: 1.2px !important;
    color: rgba(148, 163, 184, 0.9) !important;
    text-transform: uppercase !important;
  }

  .idrak-idcard-nfc-row {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
  }

  .idrak-idcard-nfc-badge {
    display: inline-flex !important;
    align-items: center !important;
    gap: 4px !important;
    background: rgba(16, 185, 129, 0.16) !important;
    border: 1px solid rgba(52, 211, 153, 0.45) !important;
    color: #6EE7B7 !important;
    font-size: 9.5px !important;
    font-weight: 800 !important;
    letter-spacing: 0.8px !important;
    padding: 3.5px 8px !important;
    border-radius: 999px !important;
  }

  .idrak-idcard-mid {
    display: flex !important;
    align-items: center !important;
    gap: 12px !important;
    position: relative !important;
    z-index: 2 !important;
    margin-bottom: 11px !important;
  }

  .idrak-idcard-avatar {
    width: 46px !important;
    height: 46px !important;
    border-radius: 14px !important;
    object-fit: cover !important;
    border: 2px solid rgba(253, 224, 71, 0.6) !important;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35) !important;
    background: rgba(255, 255, 255, 0.08) !important;
    flex-shrink: 0 !important;
  }

  .idrak-idcard-name {
    font-size: 15.5px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    letter-spacing: -0.25px !important;
    line-height: 1.2 !important;
  }

  .idrak-idcard-meta {
    font-size: 11px !important;
    color: rgba(226, 232, 240, 0.82) !important;
    margin-top: 3px !important;
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
    flex-wrap: wrap !important;
  }

  .idrak-idcard-foot {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    padding-top: 9px !important;
    border-top: 1px solid rgba(255, 255, 255, 0.1) !important;
    position: relative !important;
    z-index: 2 !important;
    font-size: 10.5px !important;
    color: rgba(148, 163, 184, 0.92) !important;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace !important;
  }

  .idrak-idcard-open-hint {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
    background: rgba(253, 224, 71, 0.14) !important;
    border: 1px solid rgba(253, 224, 71, 0.35) !important;
    color: #FDE68A !important;
    font-weight: 700 !important;
    font-size: 10.5px !important;
    padding: 3px 9px !important;
    border-radius: 999px !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 4px !important;
  }

  /* =========================================================
     FULL-SCREEN 2026 APPLE WALLET SHEET + 3D FLIP CARD MODAL
     ========================================================= */
  #idrak-idcard-modal {
    position: fixed !important;
    inset: 0 !important;
    z-index: 99999 !important;
    display: flex !important;
    flex-direction: column !important;
    justify-content: flex-end !important;
    background: rgba(2, 6, 23, 0.8) !important;
    backdrop-filter: blur(18px) !important;
    -webkit-backdrop-filter: blur(18px) !important;
    opacity: 0 !important;
    pointer-events: none !important;
    transition: opacity 0.3s ease !important;
  }

  #idrak-idcard-modal.is-open {
    opacity: 1 !important;
    pointer-events: auto !important;
  }

  .idrak-idcard-sheet {
    background: linear-gradient(180deg, #0B1224 0%, #070C18 100%) !important;
    border-top: 1px solid rgba(255, 255, 255, 0.12) !important;
    border-top-left-radius: 30px !important;
    border-top-right-radius: 30px !important;
    padding: 12px 18px 34px !important;
    max-height: 94vh !important;
    overflow-y: auto !important;
    transform: translateY(100%) scale(0.95) !important;
    transition: transform 0.42s cubic-bezier(0.16, 1, 0.3, 1) !important;
    box-shadow: 0 -20px 60px rgba(0, 0, 0, 0.6) !important;
    color: #FFFFFF !important;
  }

  #idrak-idcard-modal.is-open .idrak-idcard-sheet {
    transform: translateY(0) scale(1) !important;
  }

  .idrak-idcard-handle {
    width: 44px !important;
    height: 4.5px !important;
    border-radius: 999px !important;
    background: rgba(255, 255, 255, 0.22) !important;
    margin: 0 auto 14px !important;
  }

  .idrak-idcard-sheet-head {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    margin-bottom: 16px !important;
  }

  .idrak-idcard-sheet-title {
    font-size: 16px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    letter-spacing: -0.2px !important;
  }

  .idrak-idcard-close-btn {
    width: 34px !important;
    height: 34px !important;
    border-radius: 50% !important;
    border: 1px solid rgba(255, 255, 255, 0.14) !important;
    background: rgba(255, 255, 255, 0.08) !important;
    color: #FFFFFF !important;
    font-size: 15px !important;
    font-weight: 700 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    cursor: pointer !important;
  }

  /* 3D Flip Scene */
  .idrak-flip-scene {
    perspective: 1200px !important;
    margin-bottom: 16px !important;
  }

  .idrak-flip-card {
    position: relative !important;
    width: 100% !important;
    min-height: 212px !important;
    transform-style: preserve-3d !important;
    transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1) !important;
    cursor: pointer !important;
  }

  .idrak-flip-card.is-flipped {
    transform: rotateY(180deg) !important;
  }

  .idrak-idcard-face {
    position: absolute !important;
    inset: 0 !important;
    backface-visibility: hidden !important;
    -webkit-backface-visibility: hidden !important;
    border-radius: 24px !important;
    overflow: hidden !important;
    border: 1.5px solid rgba(253, 224, 71, 0.42) !important;
    box-shadow:
      0 20px 44px rgba(0, 0, 0, 0.55),
      inset 0 1px 0 rgba(255, 255, 255, 0.22) !important;
  }

  .idrak-idcard-front {
    padding: 18px 18px 15px !important;
    background:
      radial-gradient(120% 90% at 100% 0%, rgba(56, 189, 248, 0.28) 0%, transparent 55%),
      radial-gradient(100% 90% at 0% 100%, rgba(245, 158, 11, 0.2) 0%, transparent 55%),
      linear-gradient(138deg, #050914 0%, #0E1D42 46%, #1B3B85 82%, #0A1533 100%) !important;
    display: flex !important;
    flex-direction: column !important;
    justify-content: space-between !important;
  }

  .idrak-idcard-back {
    transform: rotateY(180deg) !important;
    background: linear-gradient(145deg, #0A1122 0%, #132248 100%) !important;
    display: flex !important;
    flex-direction: column !important;
    justify-content: space-between !important;
  }

  .idrak-magstripe {
    height: 36px !important;
    background: linear-gradient(90deg, #020617 0%, #1E293B 50%, #020617 100%) !important;
    margin-top: 14px !important;
    width: 100% !important;
  }

  .idrak-back-body {
    padding: 12px 16px 14px !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
    flex: 1 !important;
    justify-content: center !important;
  }

  .idrak-barcode-strip {
    background: #FFFFFF !important;
    border-radius: 12px !important;
    padding: 10px 12px 8px !important;
    text-align: center !important;
  }

  /* Animated Concentric NFC Radar Box */
  .idrak-nfc-radar-panel {
    background: rgba(16, 185, 129, 0.08) !important;
    border: 1px solid rgba(52, 211, 153, 0.28) !important;
    border-radius: 18px !important;
    padding: 12px 14px !important;
    display: flex !important;
    align-items: center !important;
    gap: 12px !important;
    margin-bottom: 14px !important;
  }

  .idrak-nfc-pulse-orb {
    position: relative !important;
    width: 42px !important;
    height: 42px !important;
    border-radius: 50% !important;
    background: rgba(16, 185, 129, 0.2) !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    color: #34D399 !important;
    flex-shrink: 0 !important;
  }

  .idrak-nfc-pulse-orb::after {
    content: '' !important;
    position: absolute !important;
    inset: -4px !important;
    border-radius: 50% !important;
    border: 1.5px solid rgba(52, 211, 153, 0.55) !important;
    animation: idrakNfcRing 2s ease-out infinite !important;
  }

  @keyframes idrakNfcRing {
    0% { transform: scale(0.85); opacity: 0.9; }
    100% { transform: scale(1.38); opacity: 0; }
  }

  .idrak-idcard-details-grid {
    display: grid !important;
    grid-template-columns: repeat(2, 1fr) !important;
    gap: 8px !important;
    margin-bottom: 14px !important;
  }

  .idrak-idcard-detail-item {
    background: rgba(255, 255, 255, 0.06) !important;
    border: 1px solid rgba(255, 255, 255, 0.1) !important;
    border-radius: 14px !important;
    padding: 10px 12px !important;
  }

  .idrak-idcard-detail-lbl {
    font-size: 9.5px !important;
    font-weight: 700 !important;
    color: #94A3B8 !important;
    text-transform: uppercase !important;
    letter-spacing: 0.5px !important;
  }

  .idrak-idcard-detail-val {
    font-size: 13.5px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    margin-top: 3px !important;
  }

  .idrak-flip-action-btn {
    width: 100% !important;
    border: 1px solid rgba(253, 224, 71, 0.35) !important;
    background: linear-gradient(135deg, rgba(37, 99, 235, 0.28) 0%, rgba(29, 78, 216, 0.45) 100%) !important;
    color: #FFFFFF !important;
    border-radius: 14px !important;
    padding: 12px 16px !important;
    font-size: 13.5px !important;
    font-weight: 700 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 8px !important;
    cursor: pointer !important;
  }

  .idrak-flip-action-btn:active {
    transform: scale(0.98) !important;
  }

  /* Compact, modern Upcoming Birthdays card pinned at bottom of mobile dashboard */
  .dashboard-page .idrak-mobile-birthdays-row {
    margin-top: 8px !important;
    margin-bottom: 6px !important;
  }

  .dashboard-page .idrak-mobile-birthdays-card {
    background: #FFFFFF !important;
    border-radius: 18px !important;
    border: 1px solid rgba(15, 23, 42, 0.05) !important;
    box-shadow: 0 3px 12px rgba(15, 23, 42, 0.04) !important;
    overflow: hidden !important;
  }

  .dashboard-page .idrak-mobile-birthdays-card .card-body {
    padding: 12px 13px !important;
  }

  .dashboard-page .idrak-mobile-birthdays-card .card-title {
    font-size: 13px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    margin-bottom: 8px !important;
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
  }

  .dashboard-page .idrak-mobile-birthdays-card .list-group {
    max-height: 195px !important;
    overflow-y: auto !important;
    margin: 0 !important;
  }

  .dashboard-page .idrak-mobile-birthdays-card .list-group-item {
    padding: 7px 2px !important;
    border-color: rgba(15, 23, 42, 0.05) !important;
    font-size: 12.5px !important;
    font-weight: 600 !important;
    color: #1E293B !important;
    background: transparent !important;
  }

  .dashboard-page .idrak-mobile-birthdays-card .list-group-item i.fa-birthday-cake {
    width: 26px !important;
    height: 26px !important;
    border-radius: 9px !important;
    background: rgba(244, 63, 94, 0.1) !important;
    color: #F43F5E !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 12px !important;
    flex-shrink: 0 !important;
    margin-right: 8px !important;
  }

  .dashboard-page .idrak-mobile-birthdays-card .list-group-item > span.badge {
    background: #EFF6FF !important;
    color: #2563EB !important;
    font-size: 11px !important;
    font-weight: 700 !important;
    padding: 4px 8px !important;
    border-radius: 8px !important;
  }

  /* Sleek mobile-native Toastr floating pill notifications (never block half the screen) */
  #toast-container,
  #toast-container.toast-top-right,
  #toast-container.toast-top-left,
  #toast-container.toast-top-center,
  #toast-container.toast-top-full-width,
  #toast-container.toast-bottom-right,
  #toast-container.toast-bottom-full-width {
    position: fixed !important;
    top: 8px !important;
    left: 10px !important;
    right: 10px !important;
    bottom: auto !important;
    width: auto !important;
    max-width: none !important;
    margin: 0 !important;
    padding: 0 !important;
    z-index: 99999 !important;
    pointer-events: none !important;
  }

  #toast-container > div,
  #toast-container > div.toast {
    pointer-events: auto !important;
    position: relative !important;
    width: 100% !important;
    max-width: 100% !important;
    min-width: 0 !important;
    margin: 0 0 6px 0 !important;
    padding: 9px 34px 9px 13px !important;
    min-height: 0 !important;
    border-radius: 14px !important;
    background: rgba(255, 255, 255, 0.96) !important;
    background-color: rgba(255, 255, 255, 0.96) !important;
    background-image: none !important;
    backdrop-filter: blur(18px) !important;
    -webkit-backdrop-filter: blur(18px) !important;
    border: 1px solid rgba(15, 23, 42, 0.08) !important;
    border-left: 4px solid #2563EB !important;
    box-shadow: 0 8px 24px rgba(15, 23, 42, 0.14) !important;
    color: #0F172A !important;
    opacity: 1 !important;
    overflow: hidden !important;
  }

  #toast-container > div.toast-info,
  #toast-container > div.toast-primary {
    background: rgba(255, 255, 255, 0.96) !important;
    background-image: none !important;
    border: 1px solid rgba(37, 99, 235, 0.18) !important;
    border-left: 4px solid #2563EB !important;
  }

  #toast-container > div.toast-success {
    background: rgba(255, 255, 255, 0.96) !important;
    background-image: none !important;
    border: 1px solid rgba(16, 185, 129, 0.22) !important;
    border-left: 4px solid #10B981 !important;
  }

  #toast-container > div.toast-warning {
    background: rgba(255, 255, 255, 0.96) !important;
    background-image: none !important;
    border: 1px solid rgba(245, 158, 11, 0.24) !important;
    border-left: 4px solid #F59E0B !important;
  }

  #toast-container > div.toast-error {
    background: rgba(255, 255, 255, 0.96) !important;
    background-image: none !important;
    border: 1px solid rgba(239, 68, 68, 0.22) !important;
    border-left: 4px solid #EF4444 !important;
  }

  /* Hide extra stacked toasts beyond 2 so notifications never bury the page */
  #toast-container > div.toast:nth-child(n+3) {
    display: none !important;
  }

  #toast-container .toast-title {
    color: #0F172A !important;
    font-size: 12.5px !important;
    font-weight: 800 !important;
    line-height: 1.25 !important;
    margin: 0 0 1px 0 !important;
    letter-spacing: -0.15px !important;
  }

  #toast-container .toast-message {
    color: #475569 !important;
    font-size: 11.5px !important;
    font-weight: 500 !important;
    line-height: 1.3 !important;
    display: -webkit-box !important;
    -webkit-line-clamp: 2 !important;
    -webkit-box-orient: vertical !important;
    overflow: hidden !important;
  }

  #toast-container .toast-close-button {
    position: absolute !important;
    top: 6px !important;
    right: 7px !important;
    float: none !important;
    width: 22px !important;
    height: 22px !important;
    border-radius: 999px !important;
    background: rgba(15, 23, 42, 0.06) !important;
    color: #64748B !important;
    font-size: 15px !important;
    line-height: 20px !important;
    text-align: center !important;
    padding: 0 !important;
    margin: 0 !important;
    text-shadow: none !important;
    opacity: 1 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
  }

  #toast-container .toast-progress {
    height: 2px !important;
    opacity: 0.45 !important;
    background-color: #2563EB !important;
  }

  #toast-container .toast-success .toast-progress { background-color: #10B981 !important; }
  #toast-container .toast-warning .toast-progress { background-color: #F59E0B !important; }
  #toast-container .toast-error .toast-progress { background-color: #EF4444 !important; }

  /* =========================================================
     PREMIUM MOBILE PARENT DASHBOARD HUB (MOBILE-ONLY)
     ========================================================= */
  #idrak-parent-mobile-hub {
    display: flex !important;
    flex-direction: column !important;
    gap: 12px !important;
    margin-bottom: 14px !important;
  }

  .ip-debt-strip {
    display: flex !important;
    align-items: center !important;
    gap: 10px !important;
    padding: 10px 12px !important;
    border-radius: 15px !important;
    background: linear-gradient(135deg, #FEF2F2 0%, #FFF1F2 100%) !important;
    border: 1px solid #FECACA !important;
    box-shadow: 0 3px 12px rgba(220, 38, 38, 0.08) !important;
    text-decoration: none !important;
  }

  .ip-debt-strip.is-warn {
    background: linear-gradient(135deg, #FFFBEB 0%, #FFF7ED 100%) !important;
    border-color: #FED7AA !important;
    box-shadow: 0 3px 12px rgba(234, 88, 12, 0.08) !important;
  }

  .ip-debt-icon {
    width: 30px !important;
    height: 30px !important;
    border-radius: 10px !important;
    background: rgba(220, 38, 38, 0.12) !important;
    color: #DC2626 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 13px !important;
    flex-shrink: 0 !important;
  }

  .ip-debt-strip.is-warn .ip-debt-icon {
    background: rgba(234, 88, 12, 0.12) !important;
    color: #EA580C !important;
  }

  .ip-debt-body {
    flex: 1 !important;
    min-width: 0 !important;
  }

  .ip-debt-title {
    font-size: 12px !important;
    font-weight: 800 !important;
    color: #991B1B !important;
    line-height: 1.25 !important;
  }

  .ip-debt-strip.is-warn .ip-debt-title {
    color: #9A3412 !important;
  }

  .ip-debt-sub {
    font-size: 11px !important;
    font-weight: 600 !important;
    color: #DC2626 !important;
    margin-top: 1px !important;
  }

  .ip-debt-strip.is-warn .ip-debt-sub {
    color: #EA580C !important;
  }

  .ip-debt-arrow {
    width: 24px !important;
    height: 24px !important;
    border-radius: 999px !important;
    background: rgba(220, 38, 38, 0.1) !important;
    color: #DC2626 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 11px !important;
    flex-shrink: 0 !important;
  }

  .ip-section-head {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    padding: 0 2px !important;
  }

  .ip-section-title {
    font-size: 14px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    padding-left: 9px !important;
    border-left: 3.5px solid #2563EB !important;
    line-height: 1.2 !important;
  }

  .ip-section-link {
    font-size: 12px !important;
    font-weight: 700 !important;
    color: #2563EB !important;
    text-decoration: none !important;
  }

  .ip-child-strip {
    display: flex !important;
    flex-direction: row !important;
    gap: 8px !important;
    overflow-x: auto !important;
    padding: 2px 1px 4px 1px !important;
    -webkit-overflow-scrolling: touch !important;
    scrollbar-width: none !important;
  }

  .ip-child-strip::-webkit-scrollbar {
    display: none !important;
  }

  .ip-child-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 8px !important;
    padding: 7px 13px 7px 7px !important;
    border-radius: 999px !important;
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.08) !important;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04) !important;
    color: #1E293B !important;
    font-size: 12.5px !important;
    font-weight: 700 !important;
    white-space: nowrap !important;
    flex-shrink: 0 !important;
    cursor: pointer !important;
    transition: all 0.18s ease !important;
  }

  .ip-child-pill.active {
    background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%) !important;
    border-color: #2563EB !important;
    color: #FFFFFF !important;
    box-shadow: 0 6px 16px rgba(37, 99, 235, 0.28) !important;
  }

  .ip-child-avatar {
    width: 26px !important;
    height: 26px !important;
    border-radius: 999px !important;
    background: #EFF6FF !important;
    color: #2563EB !important;
    font-size: 11px !important;
    font-weight: 900 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
  }

  .ip-child-pill.active .ip-child-avatar {
    background: rgba(255, 255, 255, 0.22) !important;
    color: #FFFFFF !important;
  }

  /* Unified 4-Stat "Övlad icmalı" Overview Card (Flutter-inspired, elevated) */
  .ip-overview-card {
    background: #FFFFFF !important;
    border-radius: 22px !important;
    border: 1px solid rgba(15, 23, 42, 0.05) !important;
    box-shadow: 0 6px 22px rgba(15, 23, 42, 0.05) !important;
    padding: 15px 14px 16px 14px !important;
  }

  .ip-overview-head {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    padding-bottom: 12px !important;
    border-bottom: 1px solid #F1F5F9 !important;
  }

  .ip-overview-title-wrap {
    display: flex !important;
    align-items: center !important;
    gap: 9px !important;
  }

  .ip-overview-ico {
    width: 32px !important;
    height: 32px !important;
    border-radius: 10px !important;
    background: #EFF6FF !important;
    color: #2563EB !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 14px !important;
  }

  .ip-overview-title {
    font-size: 15px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    letter-spacing: -0.25px !important;
  }

  .ip-overview-right {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
  }

  .ip-live-badge {
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    background: #ECFDF5 !important;
    color: #059669 !important;
    font-size: 11px !important;
    font-weight: 800 !important;
    padding: 4px 10px !important;
    border-radius: 999px !important;
  }

  .ip-live-dot {
    width: 6px !important;
    height: 6px !important;
    border-radius: 999px !important;
    background: #10B981 !important;
  }

  .ip-refresh-btn {
    width: 28px !important;
    height: 28px !important;
    border-radius: 999px !important;
    border: none !important;
    background: #F8FAFC !important;
    color: #64748B !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 12px !important;
    cursor: pointer !important;
  }

  .ip-stat-4grid {
    display: grid !important;
    grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
    gap: 6px !important;
    padding-top: 14px !important;
  }

  .ip-stat-col {
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    text-align: center !important;
    text-decoration: none !important;
    cursor: pointer !important;
    position: relative !important;
  }

  .ip-stat-col + .ip-stat-col::before {
    content: "" !important;
    position: absolute !important;
    left: -3px !important;
    top: 18% !important;
    height: 64% !important;
    width: 1px !important;
    background: #F1F5F9 !important;
  }

  .ip-stat-ico {
    width: 36px !important;
    height: 36px !important;
    border-radius: 12px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 15px !important;
    margin-bottom: 8px !important;
  }

  .ip-stat-ico.green { background: #ECFDF5 !important; color: #10B981 !important; }
  .ip-stat-ico.gold { background: #FFFBEB !important; color: #F59E0B !important; }
  .ip-stat-ico.amber { background: #FFF7ED !important; color: #F97316 !important; }
  .ip-stat-ico.blue { background: #EFF6FF !important; color: #2563EB !important; }

  .ip-stat-num {
    font-size: 17px !important;
    font-weight: 900 !important;
    color: #0F172A !important;
    letter-spacing: -0.4px !important;
    line-height: 1.15 !important;
  }

  .ip-stat-lbl {
    font-size: 10px !important;
    font-weight: 600 !important;
    color: #64748B !important;
    margin-top: 3px !important;
    line-height: 1.15 !important;
  }

  /* 3-Column Quick Action Tiles */
  .ip-action-3grid {
    display: grid !important;
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    gap: 10px !important;
  }

  .ip-action-tile {
    background: #FFFFFF !important;
    border-radius: 20px !important;
    border: 1px solid rgba(15, 23, 42, 0.05) !important;
    box-shadow: 0 4px 14px rgba(15, 23, 42, 0.04) !important;
    padding: 14px 8px !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 8px !important;
    text-decoration: none !important;
    cursor: pointer !important;
  }

  .ip-action-tile-txt {
    font-size: 12px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
  }

  /* Selected Child Summary + Today's Lessons Card */
  .ip-child-summary-card {
    background: #FFFFFF !important;
    border-radius: 22px !important;
    border: 1px solid rgba(15, 23, 42, 0.05) !important;
    box-shadow: 0 6px 22px rgba(15, 23, 42, 0.05) !important;
    padding: 16px 15px !important;
  }

  .ip-cs-name {
    font-size: 16.5px !important;
    font-weight: 900 !important;
    color: #0F172A !important;
    letter-spacing: -0.3px !important;
  }

  .ip-cs-sub {
    font-size: 12px !important;
    font-weight: 600 !important;
    color: #94A3B8 !important;
    margin-top: 2px !important;
    margin-bottom: 12px !important;
  }

  .ip-cs-row {
    display: flex !important;
    align-items: center !important;
    gap: 12px !important;
    padding: 10px 4px !important;
    border-top: 1px solid #F1F5F9 !important;
    text-decoration: none !important;
  }

  .ip-cs-row-ico {
    width: 38px !important;
    height: 38px !important;
    border-radius: 12px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 15px !important;
    flex-shrink: 0 !important;
  }

  .ip-cs-row-body {
    flex: 1 !important;
    min-width: 0 !important;
  }

  .ip-cs-row-title {
    font-size: 14px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
  }

  .ip-cs-row-sub {
    font-size: 12px !important;
    font-weight: 500 !important;
    color: #64748B !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    margin-top: 1px !important;
  }

  .ip-cs-row-num {
    font-size: 19px !important;
    font-weight: 900 !important;
    color: #0F172A !important;
    padding-left: 6px !important;
  }

  .ip-lessons-mini-strip {
    display: flex !important;
    flex-direction: column !important;
    gap: 6px !important;
    margin-top: 8px !important;
    padding-top: 8px !important;
    border-top: 1px dashed #E2E8F0 !important;
  }

  .ip-lesson-item {
    display: flex !important;
    align-items: center !important;
    gap: 9px !important;
    padding: 8px 10px !important;
    border-radius: 12px !important;
    background: #F8FAFC !important;
    border: 1px solid rgba(15, 23, 42, 0.04) !important;
    text-decoration: none !important;
  }

  .ip-lesson-time {
    width: 46px !important;
    flex-shrink: 0 !important;
    text-align: center !important;
    padding-right: 8px !important;
    border-right: 2.5px solid #2563EB !important;
  }

  .ip-lesson-start {
    font-size: 11.5px !important;
    font-weight: 800 !important;
    color: #1D4ED8 !important;
    line-height: 1.15 !important;
  }

  .ip-lesson-end {
    font-size: 9.5px !important;
    font-weight: 600 !important;
    color: #94A3B8 !important;
    margin-top: 1px !important;
  }

  .ip-lesson-info {
    flex: 1 !important;
    min-width: 0 !important;
  }

  .ip-lesson-subj {
    font-size: 12.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .ip-lesson-meta {
    font-size: 10.5px !important;
    font-weight: 500 !important;
    color: #64748B !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    margin-top: 1px !important;
  }

  .ip-lesson-chev {
    color: #94A3B8 !important;
    font-size: 11px !important;
    flex-shrink: 0 !important;
  }

  .ip-warn-banner {
    background: linear-gradient(135deg, #FEF9C3 0%, #FEF3C7 100%) !important;
    border: 1px solid #FDE68A !important;
    border-radius: 18px !important;
    padding: 13px 15px !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 5px !important;
    cursor: pointer !important;
  }

  .ip-warn-head {
    display: flex !important;
    align-items: center !important;
    gap: 7px !important;
    font-size: 13.5px !important;
    font-weight: 800 !important;
    color: #92400E !important;
  }

  .ip-warn-body {
    font-size: 12px !important;
    font-weight: 600 !important;
    color: #B45309 !important;
  }

  #idrak-gpa-modal-backdrop {
    position: fixed !important;
    inset: 0 !important;
    background: rgba(6, 13, 31, 0.55) !important;
    backdrop-filter: blur(4px) !important;
    z-index: 99998 !important;
    display: flex !important;
    align-items: flex-end !important;
    justify-content: center !important;
  }

  #idrak-gpa-modal-sheet {
    width: 100% !important;
    max-height: 82vh !important;
    background: #FFFFFF !important;
    border-top-left-radius: 24px !important;
    border-top-right-radius: 24px !important;
    padding: 16px 14px 24px 14px !important;
    overflow-y: auto !important;
    box-shadow: 0 -10px 40px rgba(15, 23, 42, 0.25) !important;
  }

  /* Touch-friendly buttons and inputs across all pages (Apple HIG compliant) */
  .btn {
    border-radius: 12px !important;
    min-height: 44px !important;
    font-weight: 600 !important;
  }

  .form-control,
  .form-select,
  .select2-container--default .select2-selection--single,
  .select2-container--default .select2-selection--multiple,
  .select2-search__field {
    border-radius: 12px !important;
    min-height: 44px !important;
    font-size: 16px !important;
    -webkit-text-size-adjust: 100% !important;
  }

  .form-select {
    padding-right: 2.25rem !important;
    text-overflow: ellipsis !important;
    font-size: 16px !important;
  }

  /* Universal iOS Safari/WKWebView Auto-Zoom Prevention */
  input,
  select,
  textarea,
  .form-control,
  .form-select,
  .select2-selection,
  .select2-search__field {
    font-size: 16px !important; /* Strictly >= 16px prevents iOS Safari auto-zoom */
    -webkit-text-size-adjust: 100% !important;
  }

  /* Smooth horizontal scrolling for wide DataTables and Journals */
  .table-responsive,
  .dataTables_wrapper {
    overflow-x: auto !important;
    -webkit-overflow-scrolling: touch !important;
  }

  /* Mobile-friendly modals & right-side drawer forms (#cerate-modal) */
  /* CRITICAL iOS WKWebView FIX: Never allow .modal-backdrop to sit above or block taps on .modal! */
  .modal-backdrop,
  .modal-backdrop.fade,
  .modal-backdrop.show {
    z-index: 100010 !important;
    pointer-events: none !important;
  }

  .modal,
  .modal.fade,
  .modal.show,
  #cerate-modal {
    z-index: 100020 !important;
    pointer-events: auto !important;
  }

  .modal .modal-dialog,
  .modal .modal-content,
  .modal .modal-header,
  .modal .modal-body,
  .modal .modal-footer {
    pointer-events: auto !important;
  }

  .select2-container--open,
  .select2-dropdown,
  .flatpickr-calendar,
  .datepicker {
    z-index: 100030 !important;
  }

  .swal2-container {
    z-index: 100040 !important;
  }

  .modal-content {
    border-radius: 22px !important;
    border: none !important;
    box-shadow: 0 20px 50px rgba(15, 23, 42, 0.22) !important;
  }

  .modal-dialog.modal-right-side {
    width: 100% !important;
    max-width: 100vw !important;
    margin: 0 !important;
    height: 100% !important;
    height: 100vh !important;
    height: 100dvh !important;
    transform: none !important;
    -webkit-transform: none !important;
    z-index: 99991 !important;
  }

  .modal-dialog.modal-right-side .modal-content {
    border-radius: 0 !important;
    background: #F4F6FB !important;
    height: 100% !important;
    max-height: 100% !important;
    display: flex !important;
    flex-direction: column !important;
    overflow: hidden !important;
  }

  .modal-dialog.modal-right-side .modal-header {
    background: #FFFFFF !important;
    padding: 14px 16px !important;
    border-bottom: 1px solid #E2E8F0 !important;
    flex-shrink: 0 !important;
  }

  .modal-dialog.modal-right-side .modal-title {
    font-size: 16px !important;
    font-weight: 900 !important;
    color: #0F172A !important;
  }

  .modal-dialog.modal-right-side .modal-body,
  #cerate-modal .modal-body,
  #cerate-modal #form-wrap {
    flex: 1 1 auto !important;
    min-height: 0 !important;
    height: auto !important;
    max-height: none !important;
    overflow-y: auto !important;
    overflow-x: hidden !important;
    -webkit-overflow-scrolling: touch !important;
    padding: 14px 14px 36px 14px !important;
    background: #F4F6FB !important;
  }

  .modal-dialog.modal-right-side .modal-body .form-label {
    font-size: 12px !important;
    font-weight: 700 !important;
    color: #334155 !important;
    margin-bottom: 5px !important;
  }

  .modal-dialog.modal-right-side .modal-body .form-control,
  .modal-dialog.modal-right-side .modal-body .form-select {
    background: #FFFFFF !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 13px !important;
    min-height: 44px !important;
  }

  .modal-dialog.modal-right-side .modal-footer {
    background: #FFFFFF !important;
    border-top: 1px solid #E2E8F0 !important;
    padding: 12px 16px calc(14px + env(safe-area-inset-bottom)) 16px !important;
    display: flex !important;
    gap: 10px !important;
    flex-shrink: 0 !important;
  }

  html.idrak-ios .modal-dialog.modal-right-side .modal-footer {
    padding: 12px 16px calc(96px + env(safe-area-inset-bottom, 20px)) 16px !important;
  }

  html.idrak-ios .modal-dialog:not(.modal-right-side) {
    margin-bottom: calc(96px + env(safe-area-inset-bottom, 20px)) !important;
  }

  /* Unfix bottom floating bars when iOS software keyboard is active so inputs remain visible */
  body.keyboard-open .idrak-employee-save-bar,
  body.keyboard-open .iedm-bottom-bar,
  body.keyboard-open .modal-dialog.modal-right-side .modal-footer,
  html.idrak-ios body.keyboard-open .modal-dialog.modal-right-side .modal-footer {
    position: static !important;
    box-shadow: none !important;
    padding-bottom: 14px !important;
  }

  /* Global iOS Liquid Glass Tab Bar clearance for ALL module bottom sheets & fixed bars */
  html.idrak-ios .ist-sheet-body,
  html.idrak-ios #idrak-parent-sheet,
  html.idrak-ios #idrak-employee-sheet,
  html.idrak-ios #idrak-club-sheet,
  html.idrak-ios #idrak-ex-sheet,
  html.idrak-ios #idrak-med-sheet,
  html.idrak-ios .itk-sheet-body,
  html.idrak-ios .idm-sheet-body,
  html.idrak-ios .clm-sheet,
  html.idrak-ios .clm-sheet-body,
  html.idrak-ios .grm-sheet,
  html.idrak-ios .txm-sheet {
    padding-bottom: calc(116px + env(safe-area-inset-bottom, 20px)) !important;
  }

  .idrak-modal-scroll-body {
    flex: 1 1 auto !important;
    min-height: 0 !important;
    overflow-y: auto !important;
    overflow-x: hidden !important;
    -webkit-overflow-scrolling: touch !important;
    overscroll-behavior: contain !important;
    touch-action: pan-y !important;
    padding: 14px 14px calc(32px + env(safe-area-inset-bottom, 16px)) 14px !important;
  }

  html.idrak-ios .idrak-modal-scroll-body {
    padding-bottom: calc(120px + env(safe-area-inset-bottom, 24px)) !important;
  }

  #idrak-debt-ack-backdrop .idrak-debt-scroll {
    flex: 1 1 auto !important;
    min-height: 0 !important;
    overflow-y: auto !important;
    overflow-x: hidden !important;
    -webkit-overflow-scrolling: touch !important;
    overscroll-behavior: contain !important;
    touch-action: pan-y !important;
    padding: 12px 14px !important;
  }

  html.idrak-ios .idrak-employee-save-bar,
  html.idrak-ios .iedm-bottom-bar {
    bottom: calc(92px + env(safe-area-inset-bottom, 20px)) !important;
  }

  .modal-dialog.modal-right-side .modal-footer .btn {
    flex: 1 !important;
    height: 46px !important;
    border-radius: 14px !important;
    font-weight: 800 !important;
  }

  .modal-dialog.modal-right-side .modal-footer #save-form-btn {
    background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%) !important;
    border: none !important;
    box-shadow: 0 6px 16px rgba(37, 99, 235, 0.25) !important;
  }

  /* Centered / Standard Bootstrap Modals & SweetAlert2 globally */
  .modal-dialog:not(.modal-right-side) {
    margin: 12px !important;
    max-width: calc(100vw - 24px) !important;
  }

  .modal-dialog:not(.modal-right-side) .modal-header {
    background: #FFFFFF !important;
    padding: 14px 16px !important;
    border-bottom: 1px solid #F1F5F9 !important;
    border-top-left-radius: 22px !important;
    border-top-right-radius: 22px !important;
  }

  .modal-dialog:not(.modal-right-side) .modal-title {
    font-size: 15px !important;
    font-weight: 900 !important;
    color: #0F172A !important;
  }

  .modal-dialog:not(.modal-right-side) .modal-body {
    padding: 14px 16px !important;
    max-height: 70vh !important;
    overflow-y: auto !important;
  }

  .modal-dialog:not(.modal-right-side) .modal-footer {
    padding: 12px 16px !important;
    border-top: 1px solid #F1F5F9 !important;
    display: flex !important;
    gap: 8px !important;
  }

  .modal-dialog:not(.modal-right-side) .modal-footer .btn {
    flex: 1 !important;
    min-height: 42px !important;
    border-radius: 13px !important;
    font-weight: 800 !important;
  }

  .swal2-popup {
    border-radius: 24px !important;
    padding: 20px 18px !important;
    width: calc(100vw - 36px) !important;
    max-width: 380px !important;
    box-shadow: 0 20px 50px rgba(15, 23, 42, 0.25) !important;
  }

  .swal2-title {
    font-size: 17px !important;
    font-weight: 900 !important;
    color: #0F172A !important;
  }

  .swal2-actions {
    gap: 8px !important;
    width: 100% !important;
  }

  .swal2-actions button {
    border-radius: 13px !important;
    font-weight: 800 !important;
    min-height: 42px !important;
    padding: 8px 16px !important;
  }

  /* AI Assistant floating button cleanly above iOS Liquid Glass Tab Bar */
  #ai-assistant-toggle,
  .ai-assistant-fab,
  .ai-widget-button,
  #idrak-ai-trigger-container {
    bottom: var(--idrak-fab-bottom) !important;
    right: 14px !important;
    transform: scale(0.84) !important;
    z-index: 9990 !important;
  }

  /* =========================================================
     NATIVE-APP PROFILE SCREEN (APPLE / BANKING GRADE)
     ========================================================= */
  .idrak-profile-page > .container-fluid > .row,
  .idrak-profile-page > .container-fluid > .alert,
  .idrak-profile-page #ai-assistant-toggle,
  .idrak-profile-page .ai-assistant-fab,
  .idrak-profile-page .ai-widget-button,
  .idrak-profile-page #idrak-ai-trigger-container {
    display: none !important;
  }

  #idrak-profile-native-shell {
    display: flex !important;
    flex-direction: column !important;
    gap: 14px !important;
    padding: 6px 2px 24px 2px !important;
  }

  .ipr-top-identity {
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    text-align: center !important;
    padding: 6px 12px 2px 12px !important;
  }

  .ipr-avatar-btn {
    position: relative !important;
    width: 90px !important;
    height: 90px !important;
    border-radius: 45px !important;
    padding: 3px !important;
    background: linear-gradient(135deg, #2563EB 0%, #60A5FA 100%) !important;
    box-shadow: 0 10px 26px rgba(37, 99, 235, 0.24) !important;
    cursor: pointer !important;
    border: none !important;
  }

  .ipr-avatar-inner {
    width: 100% !important;
    height: 100% !important;
    border-radius: 42px !important;
    border: 2.5px solid #FFFFFF !important;
    overflow: hidden !important;
    background: linear-gradient(145deg, #0F172A 0%, #1E3A8A 60%, #2563EB 100%) !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
  }

  .ipr-avatar-img {
    width: 100% !important;
    height: 100% !important;
    object-fit: cover !important;
    display: block !important;
  }

  .ipr-avatar-initials {
    color: #FFFFFF !important;
    font-size: 28px !important;
    font-weight: 900 !important;
    letter-spacing: 1px !important;
  }

  .ipr-avatar-cam {
    position: absolute !important;
    right: -1px !important;
    bottom: -1px !important;
    width: 28px !important;
    height: 28px !important;
    border-radius: 14px !important;
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.08) !important;
    color: #2563EB !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 11px !important;
    box-shadow: 0 4px 12px rgba(15, 23, 42, 0.16) !important;
  }

  .ipr-name {
    margin-top: 12px !important;
    font-size: 20px !important;
    font-weight: 900 !important;
    color: #0F172A !important;
    letter-spacing: -0.45px !important;
  }

  .ipr-subline {
    margin-top: 3px !important;
    font-size: 12.5px !important;
    font-weight: 600 !important;
    color: #64748B !important;
  }

  .ipr-badges {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    flex-wrap: wrap !important;
    gap: 6px !important;
    margin-top: 8px !important;
  }

  .ipr-role-chip {
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    padding: 4px 11px !important;
    border-radius: 999px !important;
    background: rgba(37, 99, 235, 0.1) !important;
    color: #1D4ED8 !important;
    font-size: 11px !important;
    font-weight: 800 !important;
  }

  .ipr-code-chip {
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    padding: 4px 11px !important;
    border-radius: 999px !important;
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.08) !important;
    color: #334155 !important;
    font-size: 11px !important;
    font-weight: 700 !important;
  }

  .ipr-segmented {
    display: flex !important;
    gap: 4px !important;
    background: rgba(15, 23, 42, 0.06) !important;
    padding: 4px !important;
    border-radius: 15px !important;
  }

  .ipr-seg-btn {
    flex: 1 !important;
    border: none !important;
    background: transparent !important;
    border-radius: 11px !important;
    padding: 9px 8px !important;
    font-size: 12.5px !important;
    font-weight: 700 !important;
    color: #64748B !important;
    cursor: pointer !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 6px !important;
    transition: all 0.16s ease !important;
  }

  .ipr-seg-btn.active {
    background: #FFFFFF !important;
    color: #0F172A !important;
    font-weight: 800 !important;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.08) !important;
  }

  .ipr-group-card {
    background: #FFFFFF !important;
    border-radius: 20px !important;
    border: 1px solid rgba(15, 23, 42, 0.05) !important;
    box-shadow: 0 4px 18px rgba(15, 23, 42, 0.04) !important;
    padding: 2px 15px !important;
  }

  .ipr-group-label {
    font-size: 11px !important;
    font-weight: 800 !important;
    color: #64748B !important;
    letter-spacing: 0.7px !important;
    text-transform: uppercase !important;
    padding: 0 4px !important;
    margin-bottom: -6px !important;
  }

  .ipr-info-row {
    display: flex !important;
    align-items: center !important;
    gap: 12px !important;
    padding: 12px 0 !important;
    border-bottom: 1px solid #F1F5F9 !important;
    cursor: pointer !important;
  }

  .ipr-info-row:last-child {
    border-bottom: none !important;
  }

  .ipr-row-ico {
    width: 36px !important;
    height: 36px !important;
    border-radius: 11px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 14px !important;
    flex-shrink: 0 !important;
  }

  .ipr-row-body {
    flex: 1 !important;
    min-width: 0 !important;
  }

  .ipr-row-k {
    font-size: 11px !important;
    font-weight: 600 !important;
    color: #94A3B8 !important;
    line-height: 1.2 !important;
  }

  .ipr-row-v {
    font-size: 13.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    margin-top: 2px !important;
    word-break: break-word !important;
  }

  .ipr-copy-ico {
    color: #CBD5E1 !important;
    font-size: 12px !important;
    flex-shrink: 0 !important;
  }

  .ipr-lock-note {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
    padding: 10px 13px !important;
    border-radius: 14px !important;
    background: rgba(15, 23, 42, 0.04) !important;
    color: #64748B !important;
    font-size: 11.5px !important;
    font-weight: 600 !important;
    line-height: 1.4 !important;
  }

  .ipr-form-card {
    background: #FFFFFF !important;
    border-radius: 20px !important;
    border: 1px solid rgba(15, 23, 42, 0.05) !important;
    box-shadow: 0 4px 18px rgba(15, 23, 42, 0.04) !important;
    padding: 16px !important;
  }

  .ipr-form-card .form-label {
    font-size: 12px !important;
    font-weight: 800 !important;
    color: #334155 !important;
    margin-bottom: 6px !important;
  }

  .ipr-form-card .input-group {
    background: #F8FAFC !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 14px !important;
    overflow: hidden !important;
    padding-right: 4px !important;
  }

  .ipr-form-card .input-group .form-control {
    border: none !important;
    background: transparent !important;
    min-height: 46px !important;
    font-size: 16px !important;
    font-weight: 600 !important;
    box-shadow: none !important;
  }

  .ipr-form-card .input-group .toggle-password {
    border: none !important;
    background: transparent !important;
    color: #64748B !important;
    min-height: 44px !important;
  }

  .ipr-form-card button[type="submit"] {
    flex: 1 !important;
    height: 48px !important;
    border-radius: 14px !important;
    background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%) !important;
    border: none !important;
    font-weight: 800 !important;
    font-size: 14px !important;
    box-shadow: 0 6px 16px rgba(37, 99, 235, 0.25) !important;
  }

  .ipr-form-card button[type="reset"] {
    height: 48px !important;
    border-radius: 14px !important;
    background: #F1F5F9 !important;
    border: none !important;
    color: #475569 !important;
    font-weight: 700 !important;
  }

  .ipr-logout-row {
    background: #FFFFFF !important;
    border-radius: 18px !important;
    border: 1px solid rgba(239, 68, 68, 0.16) !important;
    box-shadow: 0 4px 14px rgba(15, 23, 42, 0.035) !important;
    padding: 13px 16px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    text-decoration: none !important;
    color: #DC2626 !important;
    font-size: 14px !important;
    font-weight: 800 !important;
  }
`;

const ANTI_FLASH_CSS = `
  html {
    background-color: #F4F6FB !important;
  }
  html:not(.idrak-v2-ready) body {
    opacity: 0 !important;
    visibility: hidden !important;
  }
  html.idrak-v2-ready body {
    opacity: 1 !important;
    visibility: visible !important;
    transition: opacity 0.14s ease-out !important;
  }
`;

function minifyCss(css: string): string {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{}:;,])\s*/g, '$1')
    .replace(/;}/g, '}')
    .trim();
}

interface MobileModuleBundle {
  match: (path: string) => boolean;
  css: string;
  js: string;
}

const MOBILE_MODULE_BUNDLES: MobileModuleBundle[] = [
  { match: (p) => p.includes('/academic/students') && !p.includes('/admissions'), css: STUDENTS_MOBILE_CSS, js: STUDENTS_MOBILE_JS },
  { match: (p) => p.includes('/admissions'), css: ADMISSIONS_MOBILE_CSS, js: ADMISSIONS_MOBILE_JS },
  { match: (p) => p === '/panel' || p === '/panel/' || p.includes('/dashboard') || p === '/', css: ADMISSIONS_HOME_MOBILE_CSS, js: ADMISSIONS_HOME_MOBILE_JS },
  { match: (p) => p === '/panel' || p === '/panel/' || p.includes('/dashboard') || p === '/', css: ADMISSIONS_SPECIALIST_HOME_MOBILE_CSS, js: ADMISSIONS_SPECIALIST_HOME_MOBILE_JS },
  { match: (p) => p === '/panel' || p === '/panel/' || p.includes('/dashboard') || p === '/', css: LIBRARY_HOME_MOBILE_CSS, js: LIBRARY_HOME_MOBILE_JS },
  { match: (p) => p === '/panel' || p === '/panel/' || p.includes('/dashboard') || p === '/', css: PSYCHOLOGIST_HOME_MOBILE_CSS, js: PSYCHOLOGIST_HOME_MOBILE_JS },
  { match: (p) => p === '/panel' || p === '/panel/' || p.includes('/dashboard') || p === '/', css: METOD_HOME_MOBILE_CSS, js: METOD_HOME_MOBILE_JS },
  { match: (p) => p === '/panel' || p === '/panel/' || p.includes('/dashboard') || p === '/', css: NEZARETCI_HOME_MOBILE_CSS, js: NEZARETCI_HOME_MOBILE_JS },
  { match: (p) => p === '/panel' || p === '/panel/' || p.includes('/dashboard') || p === '/', css: HR_HOME_MOBILE_CSS, js: HR_HOME_MOBILE_JS },
  { match: (p) => p === '/panel' || p === '/panel/' || p.includes('/dashboard') || p === '/', css: TEACHER_HOME_MOBILE_CSS, js: TEACHER_HOME_MOBILE_JS },
  { match: (p) => p === '/panel' || p === '/panel/' || p.includes('/dashboard') || p === '/', css: SINIF_REHBERI_HOME_MOBILE_CSS, js: SINIF_REHBERI_HOME_MOBILE_JS },
  { match: (p) => p === '/panel' || p === '/panel/' || p.includes('/dashboard') || p === '/', css: DIREKTOR_MUAVINI_HOME_MOBILE_CSS, js: DIREKTOR_MUAVINI_HOME_MOBILE_JS },
  { match: (p) => p === '/panel' || p === '/panel/' || p.includes('/dashboard') || p === '/', css: DIREKTOR_HOME_MOBILE_CSS, js: DIREKTOR_HOME_MOBILE_JS },
  { match: (p) => p === '/panel' || p === '/panel/' || p.includes('/dashboard') || p === '/', css: FINANCE_HOME_MOBILE_CSS, js: FINANCE_HOME_MOBILE_JS },
  { match: (p) => p === '/panel' || p === '/panel/' || p.includes('/dashboard') || p === '/', css: IT_HOME_MOBILE_CSS, js: IT_HOME_MOBILE_JS },
  { match: (p) => p === '/panel' || p === '/panel/' || p.includes('/dashboard') || p === '/', css: EXTRA_ROLES_HOME_MOBILE_CSS, js: EXTRA_ROLES_HOME_MOBILE_JS },
  { match: (p) => p.includes('/academic/parents'), css: PARENTS_MOBILE_CSS, js: PARENTS_MOBILE_JS },
  { match: (p) => p.includes('/finance') || p.includes('/invoice') || p.includes('/payment') || p.includes('/contract'), css: FINANCE_MOBILE_CSS, js: FINANCE_MOBILE_JS },
  { match: (p) => p.includes('/general-ledger'), css: GENERAL_LEDGER_MOBILE_CSS, js: GENERAL_LEDGER_MOBILE_JS },
  { match: (p) => p.includes('/bank-accounts'), css: BANK_ACCOUNTS_MOBILE_CSS, js: BANK_ACCOUNTS_MOBILE_JS },
  { match: (p) => p.includes('/tuition-fees'), css: TUITION_FEES_MOBILE_CSS, js: TUITION_FEES_MOBILE_JS },
  { match: (p) => p.includes('/academic-years') || (p.includes('/foundations/subjects') && !p.includes('/categories')), css: ACADEMIC_FOUNDATIONS_MOBILE_CSS, js: ACADEMIC_FOUNDATIONS_MOBILE_JS },
  { match: (p) => p.includes('/psicology/'), css: PSYCHOLOGY_MOBILE_CSS, js: PSYCHOLOGY_MOBILE_JS },
  { match: (p) => p.includes('/parent/requests') || p.includes('/parent-requests'), css: PARENT_REQUESTS_MOBILE_CSS, js: PARENT_REQUESTS_MOBILE_JS },
  { match: (p) => (p.includes('/contract') || p.includes('/finance') || p.includes('/parent')) && !p.includes('/parent/requests') && !p.includes('/parent-requests'), css: PARENT_CONTRACTS_MOBILE_CSS, js: PARENT_CONTRACTS_MOBILE_JS },
  { match: (p) => p.includes('/employees') || p.includes('/hr/'), css: EMPLOYEES_MOBILE_CSS, js: EMPLOYEES_MOBILE_JS },
  { match: (p) => p.includes('/transition'), css: TRANSITIONS_MOBILE_CSS, js: TRANSITIONS_MOBILE_JS },
  { match: (p) => p.includes('/graduation'), css: GRADUATIONS_MOBILE_CSS, js: GRADUATIONS_MOBILE_JS },
  { match: (p) => p.includes('/classes'), css: CLASSES_MOBILE_CSS, js: CLASSES_MOBILE_JS },
  { match: (p) => p.includes('/statistics/attendance'), css: ATTENDANCE_STATS_MOBILE_CSS, js: ATTENDANCE_STATS_MOBILE_JS },
  { match: (p) => (p.includes('/operations/attendance') || p.includes('/journal') || (p.includes('/attendance') && !p.includes('/attendances') && !p.includes('/statistics/attendance'))), css: JOURNAL_MOBILE_CSS, js: JOURNAL_MOBILE_JS },
  { match: (p) => p.includes('/scheduling') || p.includes('/schedules') || p.includes('/academic/lesson'), css: SCHEDULE_MOBILE_CSS, js: SCHEDULE_MOBILE_JS },
  { match: (p) => p.includes('/parallel'), css: PARALLEL_LESSONS_MOBILE_CSS, js: PARALLEL_LESSONS_MOBILE_JS },
  { match: (p) => p.includes('/assignment'), css: ASSIGNMENTS_MOBILE_CSS, js: ASSIGNMENTS_MOBILE_JS },
  { match: (p) => p.includes('/notes'), css: NOTES_MOBILE_CSS, js: NOTES_MOBILE_JS },
  { match: (p) => p.includes('/clubs'), css: CLUBS_MOBILE_CSS, js: CLUBS_MOBILE_JS },
  { match: (p) => p.includes('/library'), css: LIBRARY_MOBILE_CSS, js: LIBRARY_MOBILE_JS },
  { match: (p) => p.includes('/notification'), css: NOTIFICATIONS_MOBILE_CSS, js: NOTIFICATIONS_MOBILE_JS },
  { match: (p) => p.includes('/medical') || p.includes('/ambulatory-requests'), css: MEDICAL_MOBILE_CSS, js: MEDICAL_MOBILE_JS },
  { match: (p) => p.includes('/exams') || p.includes('/results') || p.includes('show-booklet') || p.includes('generate-booklet'), css: EXAMS_MOBILE_CSS, js: EXAMS_MOBILE_JS },
  { match: (p) => p.includes('/tickets'), css: TICKETS_MOBILE_CSS, js: TICKETS_MOBILE_JS },
  { match: (p) => p.includes('/structure/structures') || p.includes('/structure/positions') || p.includes('/structure/staffing_tables'), css: STRUCTURE_MOBILE_CSS, js: STRUCTURE_MOBILE_JS },
  { match: (p) => p.includes('/contracts') || p.includes('/employee_documents') || p.includes('/document_types') || p.includes('/document_templates'), css: DOCUMENTS_MOBILE_CSS, js: DOCUMENTS_MOBILE_JS },
  { match: (p) => p.includes('/attendances') || p.includes('/teqvim'), css: ATTENDANCE_MOBILE_CSS, js: ATTENDANCE_MOBILE_JS },
  { match: (p) => p.includes('/field_groups') || p.includes('/fields') || p.includes('/field_values'), css: DYNAMIC_SECTIONS_MOBILE_CSS, js: DYNAMIC_SECTIONS_MOBILE_JS },
  { match: (p) => p.includes('/admins') || p.includes('/file-logs'), css: SYSTEM_ADMIN_MOBILE_CSS, js: SYSTEM_ADMIN_MOBILE_JS },
  { match: (p) => p.includes('/operations/grading') || p.includes('/grading/final') || (p.includes('/grading') && !p.includes('/fields')), css: FINAL_GRADING_MOBILE_CSS, js: FINAL_GRADING_MOBILE_JS },
  { match: (p) => p.includes('/curriculum'), css: CURRICULUM_MOBILE_CSS, js: CURRICULUM_MOBILE_JS },
  { match: (p) => p.includes('/workload-report'), css: WORKLOAD_REPORT_MOBILE_CSS, js: WORKLOAD_REPORT_MOBILE_JS },
  { match: (p) => (p.includes('/academic/teachers/teachers') || (p.includes('/academic/teachers') && !p.includes('/classes') && !p.includes('/curriculum'))) && !p.includes('/statistics') && !p.includes('/workload-report'), css: TEACHERS_MOBILE_CSS, js: TEACHERS_MOBILE_JS },
];

function extractPathname(url?: string): string {
  if (!url) return '';
  try {
    const idx = url.indexOf('://');
    const rest = idx !== -1 ? url.slice(idx + 3) : url;
    const slash = rest.indexOf('/');
    const pathAndQuery = slash !== -1 ? rest.slice(slash) : '/';
    const q = pathAndQuery.indexOf('?');
    return (q !== -1 ? pathAndQuery.slice(0, q) : pathAndQuery).toLowerCase();
  } catch {
    return url.toLowerCase();
  }
}

function getCoreMobileCss(): string {
  return minifyCss(ANTI_FLASH_CSS + MOBILE_CUSTOM_CSS);
}

const GLOBAL_SHEET_TAB_CLEARANCE_CSS = `
  html.idrak-ios [id$="-sheet"],
  html.idrak-ios .adm-sheet,
  html.idrak-ios .clm-sheet,
  html.idrak-ios .grm-sheet,
  html.idrak-ios .itc-sheet,
  html.idrak-ios .txm-sheet {
    padding-bottom: 16px !important;
    max-height: 88vh !important;
    overflow-y: auto !important;
    -webkit-overflow-scrolling: touch !important;
  }

  /* WebKit flex-column ignores padding-bottom in scroll height; real ::after spacer guarantees clearance above iOS tab bar */
  html.idrak-ios [id$="-sheet"]::after,
  html.idrak-ios .adm-sheet::after,
  html.idrak-ios .clm-sheet::after,
  html.idrak-ios .grm-sheet::after,
  html.idrak-ios .itc-sheet::after,
  html.idrak-ios .txm-sheet::after {
    content: '' !important;
    display: block !important;
    flex: 0 0 calc(122px + env(safe-area-inset-bottom, 20px)) !important;
    height: calc(122px + env(safe-area-inset-bottom, 20px)) !important;
    min-height: calc(122px + env(safe-area-inset-bottom, 20px)) !important;
    width: 100% !important;
    pointer-events: none !important;
  }

  html.idrak-ios body .modal .modal-footer,
  html.idrak-ios body .modal-content > .modal-footer {
    padding-bottom: calc(118px + env(safe-area-inset-bottom, 20px)) !important;
  }
`;

function getMatchedModules(url?: string): { css: string; js: string } {
  const path = extractPathname(url);
  if (!path) {
    return { css: '', js: '' };
  }
  const cssParts: string[] = [];
  const jsParts: string[] = [];
  for (const mod of MOBILE_MODULE_BUNDLES) {
    if (mod.match(path)) {
      cssParts.push(mod.css);
      jsParts.push(mod.js);
    }
  }
  if (cssParts.length > 0) {
    cssParts.push(GLOBAL_SHEET_TAB_CLEARANCE_CSS);
  }
  return {
    css: cssParts.length > 0 ? minifyCss(cssParts.join('\n')) : '',
    js: jsParts.join('\n'),
  };
}

export function buildInjectedBeforeLoadScript(): string {
  const escapedCss = JSON.stringify(getCoreMobileCss());
  return `
    (function() {
      try {
        // 0a. Silence DataTables warning alerts globally before ANY page scripts run
        try {
          var _origAlert = window.alert;
          window.alert = function(msg) {
            if (typeof msg === 'string' && (
              msg.indexOf('DataTables warning') !== -1 ||
              msg.indexOf('datatables.net') !== -1 ||
              msg.indexOf('Cannot reinitialise DataTable') !== -1
            )) {
              console.warn('[Idrak DataTables Alert Suppressed]:', msg);
              return;
            }
            if (_origAlert) return _origAlert.apply(this, arguments);
          };

          // Continually hook jQuery/DataTables errMode to 'none' as soon as loaded
          var dtHookInt = setInterval(function() {
            try {
              if (window.jQuery && window.jQuery.fn && window.jQuery.fn.dataTable) {
                if (window.jQuery.fn.dataTable.ext) {
                  window.jQuery.fn.dataTable.ext.errMode = 'none';
                }
              }
            } catch (e) {}
          }, 25);
          setTimeout(function() { clearInterval(dtHookInt); }, 15000);
        } catch (e) {}

        // 0b. Immediate route tag for seamless dark headers (zero white gap)
        try {
          var pName = window.location.pathname || '';
          if (pName.indexOf('/academic/students') !== -1) {
            document.documentElement.classList.add('idrak-students-route');
          }
          if (pName.indexOf('/academic/parents') !== -1) {
            document.documentElement.classList.add('idrak-parents-route');
          }
          if (pName.indexOf('/academic/scheduling') !== -1 || pName.indexOf('/academic/schedules') !== -1 || pName.indexOf('/academic/lesson/') !== -1) {
            document.documentElement.classList.add('idrak-schedule-route');
          }
          if (pName.indexOf('/academic/lesson/') !== -1 && pName.indexOf('/details') !== -1) {
            document.documentElement.classList.add('idrak-lesson-details-route');
          }
          if (pName.indexOf('/clubs-catalog') !== -1 || pName.indexOf('/academic/clubs') !== -1) {
            document.documentElement.classList.add('idrak-clubs-route');
          }
          if (pName.indexOf('/medical') !== -1 || pName.indexOf('/ambulatory-requests') !== -1) {
            document.documentElement.classList.add('idrak-medical-route');
          }
          if (pName.indexOf('/exams') !== -1 || pName.indexOf('/results') !== -1) {
            document.documentElement.classList.add('idrak-exams-route');
          }
          if (pName.indexOf('/tickets') !== -1) {
            document.documentElement.classList.add('idrak-tickets-route');
          }
          if (pName.indexOf('/structure/structures') !== -1 || pName.indexOf('/structure/positions') !== -1 || pName.indexOf('/structure/staffing_tables') !== -1) {
            document.documentElement.classList.add('idrak-structure-route');
          }
          if (pName.indexOf('/contracts') !== -1 || pName.indexOf('/employee_documents') !== -1 || pName.indexOf('/document_types') !== -1 || pName.indexOf('/document_templates') !== -1) {
            document.documentElement.classList.add('idrak-documents-route');
          }
          if (pName.indexOf('/attendances') !== -1 || pName.indexOf('/teqvims') !== -1 || pName.indexOf('/teqvim_days') !== -1) {
            document.documentElement.classList.add('idrak-attendance-route');
          }
          if (pName.indexOf('/field_groups') !== -1 || pName.indexOf('/fields') !== -1 || pName.indexOf('/field_values') !== -1) {
            document.documentElement.classList.add('idrak-dynamic-route');
          }
          if (pName.indexOf('/admins') !== -1 || pName.indexOf('/file-logs') !== -1) {
            document.documentElement.classList.add('idrak-admin-roles-route');
          }
          if (pName.indexOf('/operations/grading') !== -1 || pName.indexOf('/grading/final') !== -1 || (pName.indexOf('/grading') !== -1 && pName.indexOf('/fields') === -1)) {
            document.documentElement.classList.add('idrak-final-grading-route');
          }
          if (pName.indexOf('/curriculum') !== -1) {
            document.documentElement.classList.add('idrak-curriculum-route');
          }
          if (pName.indexOf('/academic/teachers/teachers') !== -1 || (pName.indexOf('/academic/teachers') !== -1 && pName.indexOf('/classes') === -1)) {
            document.documentElement.classList.add('idrak-teachers-route');
          }
          if (pName.indexOf('/academic/teachers/teachers') !== -1 && pName.indexOf('/profile') !== -1) {
            document.documentElement.classList.add('idrak-teacher-profile-route');
          }
          if (pName.indexOf('/academic/operations/attendance') !== -1 || (pName.indexOf('/attendance') !== -1 && pName.indexOf('/attendances') === -1)) {
            document.documentElement.classList.add('idrak-journal-route');
          }
          if (pName.indexOf('/attendance/show') !== -1) {
            document.documentElement.classList.add('idrak-journal-show-route');
          }
        } catch (e) {}

        try {
          var uaStr = navigator.userAgent || '';
          var isIosDevice = /iPhone|iPad|iPod|iOS-IdrakLiseyi|\biOS\b/i.test(uaStr) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
          if (isIosDevice) {
            document.documentElement.classList.add('idrak-ios');
          }
        } catch (e) {}

        var ensureViewport = function() {
          var head = document.head || document.documentElement;
          if (!head) return;
          var vp = document.querySelector('meta[name="viewport"]');
          if (!vp) {
            vp = document.createElement('meta');
            vp.setAttribute('name', 'viewport');
            head.appendChild(vp);
          }
          vp.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover');
        };
        ensureViewport();

        var ensureStyleAtEnd = function() {
          var head = document.head || document.documentElement;
          if (!head) return;
          var style = document.getElementById('idrak-mobile-v2-style');
          if (!style) {
            style = document.createElement('style');
            style.id = 'idrak-mobile-v2-style';
            style.type = 'text/css';
            style.appendChild(document.createTextNode(${escapedCss}));
            head.appendChild(style);
          } else if (head.lastElementChild !== style) {
            head.appendChild(style);
          }
        };
        ensureStyleAtEnd();

        if (typeof MutationObserver !== 'undefined' && !window.__idrakStylePinObserver) {
          window.__idrakStylePinObserver = new MutationObserver(function() {
            ensureViewport();
            ensureStyleAtEnd();
          });
          var targetRoot = document.head || document.documentElement;
          if (targetRoot) {
            window.__idrakStylePinObserver.observe(targetRoot, { childList: true });
          }
        }

        // Reveal ONLY after afterLoadJs finishes building mobile cards (safety cap 1600ms)
        document.addEventListener('DOMContentLoaded', function() {
          ensureViewport();
          ensureStyleAtEnd();
          var profileTabs = document.getElementById('profile-tabs');
          if (profileTabs) {
            var pc = document.querySelector('.page-content');
            if (pc) pc.classList.add('idrak-profile-page');
            var af = document.getElementById('avatar-form');
            if (af && af.closest) {
              var ac = af.closest('.card');
              if (ac) ac.classList.add('idrak-profile-avatar-card');
            }
          }
        });
        setTimeout(function() {
          document.documentElement.classList.add('idrak-v2-ready');
        }, 1600);
      } catch (e) {}
    })();
    true;
  `;
}

export function buildHomeHubScript(currentUrl?: string): string {
  const path = extractPathname(currentUrl).replace(/\/+$/, '');
  if (path !== '/panel' && path !== '/panel/dashboard' && path !== '') {
    return 'true;';
  }
  return `
    (function() {
      // Idempotent: re-running the hub re-initializes modules and makes the
      // dashboard visibly "restart". Guard with a per-navigation flag.
      if (window.__idmHubApplied === 'v2') return;
      window.__idmHubApplied = 'v2';
      try {
        ${TEACHER_HOME_MOBILE_JS}
        ${IT_HOME_MOBILE_JS}
        ${SINIF_REHBERI_HOME_MOBILE_JS}
        ${DIREKTOR_MUAVINI_HOME_MOBILE_JS}
        ${DIREKTOR_HOME_MOBILE_JS}
        ${FINANCE_HOME_MOBILE_JS}
        ${ADMISSIONS_SPECIALIST_HOME_MOBILE_JS}
        ${LIBRARY_HOME_MOBILE_JS}
        ${PSYCHOLOGIST_HOME_MOBILE_JS}
        ${METOD_HOME_MOBILE_JS}
        ${NEZARETCI_HOME_MOBILE_JS}
        ${EXTRA_ROLES_HOME_MOBILE_JS}
      } catch (e) {}
    })();
    true;
  `;
}

export function buildInjectedAfterLoadScript(currentUrl?: string): string {
  const matched = getMatchedModules(currentUrl);
  const escapedModuleCss = JSON.stringify(matched.css);
  return `
    (function() {
      try {
        // 0. Ensure DataTables warning alert popup is completely silenced
        try {
          if (typeof window.alert === 'function') {
            var _origAlert2 = window.alert;
            window.alert = function(msg) {
              if (typeof msg === 'string' && (
                msg.indexOf('DataTables warning') !== -1 ||
                msg.indexOf('datatables.net') !== -1 ||
                msg.indexOf('Cannot reinitialise DataTable') !== -1
              )) {
                console.warn('[Idrak DataTables Alert Suppressed]:', msg);
                return;
              }
              return _origAlert2 ? _origAlert2.apply(this, arguments) : undefined;
            };
          }
          if (window.jQuery && window.jQuery.fn && window.jQuery.fn.dataTable && window.jQuery.fn.dataTable.ext) {
            window.jQuery.fn.dataTable.ext.errMode = 'none';
          }
        } catch (de) {}

        // 0b. Guarantee html.idrak-ios is applied on iOS WebView (custom UA starts with "iOS-IdrakLiseyi")
        try {
          var uaAfter = navigator.userAgent || '';
          if (/iPhone|iPad|iPod|iOS-IdrakLiseyi|\biOS\b/i.test(uaAfter) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) {
            document.documentElement.classList.add('idrak-ios');
          }
        } catch (ie) {}

        // 1. Re-pin core style + inject route-specific module CSS at the very end of head
        var headEl = document.head || document.documentElement;
        var existingStyle = document.getElementById('idrak-mobile-v2-style');
        if (existingStyle && headEl) {
          headEl.appendChild(existingStyle);
        }
        var modCssTxt = ${escapedModuleCss};
        if (modCssTxt && headEl) {
          var modStyle = document.getElementById('idrak-mobile-v2-mod-style');
          if (!modStyle) {
            modStyle = document.createElement('style');
            modStyle.id = 'idrak-mobile-v2-mod-style';
            modStyle.type = 'text/css';
          }
          modStyle.textContent = modCssTxt;
          headEl.appendChild(modStyle);
        }
        // 1b. Global bottom-tab-bar safe clearance for ALL bottom sheets & modals across EVERY page
        if (headEl) {
          var safeStyle = document.getElementById('idrak-mobile-v2-safe-bottom-style');
          if (!safeStyle) {
            safeStyle = document.createElement('style');
            safeStyle.id = 'idrak-mobile-v2-safe-bottom-style';
            safeStyle.type = 'text/css';
          }
          safeStyle.textContent =
            '[id$="-sheet"]:not(:has([class*="-sheet-body"])), ' +
            '[class*="-sheet-body"], ' +
            '[id$="-sheet-body"], ' +
            '.clm-sheet-body, ' +
            '.adm-sheet-body, ' +
            '.ist-sheet-body, ' +
            '.idm-sheet-body { ' +
              'padding-bottom: calc(88px + env(safe-area-inset-bottom, 0px)) !important; ' +
            '} ' +
            '.modal .modal-footer { ' +
              'padding-bottom: calc(84px + env(safe-area-inset-bottom, 0px)) !important; ' +
            '} ' +
            '#cerate-modal #form-wrap { ' +
              'padding-bottom: calc(96px + env(safe-area-inset-bottom, 0px)) !important; ' +
            '}';
          headEl.appendChild(safeStyle);
        }
        if (document.body) {
          document.body.classList.remove('sidebar-enable');
        }

        // 2. Ensure viewport prevents pinch-zoom jitter
        var vp = document.querySelector('meta[name="viewport"]');
        if (!vp) {
          vp = document.createElement('meta');
          vp.setAttribute('name', 'viewport');
          (document.head || document.documentElement).appendChild(vp);
        }
        vp.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover');

        // 2b. iOS Viewport & Software Keyboard Handling
        if (typeof window.visualViewport !== 'undefined' && window.visualViewport) {
          var handleVpResize = function() {
            var isKb = window.visualViewport.height < (window.innerHeight - 80);
            if (document.body) {
              if (isKb) {
                document.body.classList.add('keyboard-open');
              } else {
                document.body.classList.remove('keyboard-open');
              }
            }
          };
          window.visualViewport.addEventListener('resize', handleVpResize);
        }

        // Smooth scroll focused input into center view on iOS keyboard open
        if (!window.__idrakFocusInBound) {
          window.__idrakFocusInBound = true;
          document.addEventListener('focusin', function(e) {
            var tag = e.target && e.target.tagName;
            if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
              setTimeout(function() {
                if (e.target && typeof e.target.scrollIntoView === 'function') {
                  e.target.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
              }, 300);
            }
          });
        }

        function post(payload) {
          if (window.ReactNativeWebView && window.ReactNativeWebView.postMessage) {
            window.ReactNativeWebView.postMessage(JSON.stringify(payload));
          }
        }

        // 3. Detect Login Page
        var loginForm = document.getElementById('gopanelAuthFrom');
        var isLoginPage = !!loginForm || window.location.pathname.indexOf('/auth/login') !== -1;

        if (isLoginPage) {
          var errEl = document.querySelector('.auth-alert span, .alert-danger');
          var errMsg = errEl ? (errEl.textContent || '').trim() : null;
          post({
            type: 'LOGIN_PAGE',
            url: window.location.href,
            error: errMsg
          });
          return;
        }

        // 3b. Detect No-Role / No-Permission Screen (.no-role-fullscreen-wrapper)
        var noRoleEl = document.querySelector('.no-role-fullscreen-wrapper');
        if (noRoleEl) {
          var nrTitleEl = noRoleEl.querySelector('h4, .modal-title');
          var nrMsgEl = noRoleEl.querySelector('p');
          var nrLogoutEl = noRoleEl.querySelector('a[href]');
          var nrNameEl = document.querySelector('#page-header-user-dropdown span.fw-semibold, .vertical-menu h6');
          post({
            type: 'NO_ROLE_REQUIRED',
            title: nrTitleEl ? (nrTitleEl.textContent || '').replace(/\\s+/g, ' ').trim() : 'Sizin İcazəniz Yoxdur',
            message: nrMsgEl ? (nrMsgEl.textContent || '').replace(/\\s+/g, ' ').trim() : '',
            logoutUrl: nrLogoutEl ? (nrLogoutEl.href || nrLogoutEl.getAttribute('href') || '') : '',
            userName: nrNameEl ? (nrNameEl.textContent || '').replace(/\\s+/g, ' ').trim() : ''
          });
          return;
        }

        // 4. Extract Real Permission-Filtered Sidebar Menu from #side-menu
        function parseMenuList(ul) {
          var items = [];
          if (!ul) return items;
          var children = ul.children;
          for (var i = 0; i < children.length; i++) {
            var li = children[i];
            if (li.tagName !== 'LI') continue;
            var link = null;
            var subUl = null;
            for (var j = 0; j < li.children.length; j++) {
              if (li.children[j].tagName === 'A') link = li.children[j];
              if (li.children[j].tagName === 'UL') subUl = li.children[j];
            }
            if (!link) continue;
            var span = link.querySelector('span');
            var title = (span ? span.textContent : link.textContent || '').replace(/\\s+/g, ' ').trim();
            if (!title) continue;
            var href = link.getAttribute('href') || '';
            var resolvedHref = link.href || href;
            var isVoid = !href || href === '#' || href.indexOf('javascript:') === 0;
            var iconEl = link.querySelector('i');
            var iconHint = iconEl ? (iconEl.className || '') : '';
            var active = link.classList.contains('active') || li.classList.contains('mm-active');
            var subItems = subUl ? parseMenuList(subUl) : [];
            if (!isVoid || subItems.length > 0) {
              items.push({
                title: title,
                url: isVoid ? null : resolvedHref,
                active: active,
                iconHint: iconHint,
                children: subItems
              });
            }
          }
          return items;
        }

        var sideMenu = document.getElementById('side-menu');
        var menu = parseMenuList(sideMenu);

        // 5. Extract User Profile, Notification Count & Available Role/Guard Switch Options
        var nameEl = document.querySelector('#page-header-user-dropdown span.fw-semibold, .vertical-menu h6');
        var roleEl = document.querySelector('#page-header-user-dropdown small, .vertical-menu small');
        if (roleEl && roleEl.textContent) {
          window.__IDRAK_USER_ROLE = roleEl.textContent.trim();
        }
        var notifBadge = document.querySelector('#page-header-notifications-dropdown .badge, .noti-icon .badge');
        var unreadCount = 0;
        if (notifBadge) {
          var n = parseInt(((notifBadge.textContent || '0') + '').replace(/[^0-9]/g, ''), 10);
          if (!isNaN(n)) unreadCount = n;
        }

        // Sync live unread count (notifications + ticket notifications) to native bell & OS app icon badge
        if (!window.__IDRAK_BADGE_SYNC_BOUND) {
          window.__IDRAK_BADGE_SYNC_BOUND = true;
          var syncLiveBadge = function() {
            fetch(window.location.origin + '/panel/notifications/get-latest', {
              credentials: 'same-origin',
              headers: { 'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json' }
            }).then(function(r) { return r.ok ? r.json() : null; }).then(function(d) {
              if (d && typeof d.unread_count !== 'undefined') {
                post({ type: 'BADGE_COUNT', count: Math.max(0, parseInt(d.unread_count, 10) || 0) });
              }
            }).catch(function() {});
          };
          syncLiveBadge();
          document.addEventListener('click', function(ev) {
            var t = ev.target;
            if (t && t.closest && (t.closest('#mark-all-read-btn') || t.closest('.idrak-notif-markall-btn') || t.closest('.notification-card-item'))) {
              setTimeout(syncLiveBadge, 650);
            }
          }, true);
        }

        var roleOptions = [];
        var seenRoleKeys = {};
        var switchForms = document.querySelectorAll('form[action*="switch-role"], form[action*="switch-guard"]');
        for (var f = 0; f < switchForms.length; f++) {
          var form = switchForms[f];
          var action = form.getAttribute('action') || '';
          var isGuard = action.indexOf('switch-guard') !== -1;
          var inputEl = form.querySelector(isGuard ? 'input[name="target_guard"]' : 'input[name="role"]');
          var btnEl = form.querySelector('button[type="submit"]');
          if (inputEl && btnEl) {
            var rKind = isGuard ? 'guard' : 'role';
            var rVal = (inputEl.value || '').trim();
            var rLabel = (btnEl.textContent || '').replace(/\\s+/g, ' ').trim();
            var rActive = btnEl.classList.contains('active');
            var rKey = rKind + ':' + (rVal || rLabel).toLowerCase();
            if (typeof seenRoleKeys[rKey] === 'number') {
              if (rActive) roleOptions[seenRoleKeys[rKey]].active = true;
              continue;
            }
            seenRoleKeys[rKey] = roleOptions.length;
            roleOptions.push({
              kind: rKind,
              value: rVal,
              label: rLabel,
              active: rActive
            });
          }
        }

        var pName = window.location.pathname || '/';
        while (pName.length > 1 && pName.slice(-1) === '/') {
          pName = pName.slice(0, -1);
        }
        var isDashboard = !!document.querySelector('.dashboard-page') || pName === '/panel' || pName === '/panel/dashboard';

        var pageTitleEl = document.querySelector('.page-title-box h4, .page-title-box .page-title');
        var rawTitle = pageTitleEl ? (pageTitleEl.textContent || '').trim() : document.title.replace(/Gopanel\\s*\\|\\s*/i, '').trim();
        var pageTitle = rawTitle.replace(/\\s+/g, ' ').trim();

        post({
          type: 'PAGE_READY',
          url: window.location.href,
          isDashboard: isDashboard,
          pageTitle: pageTitle || 'İdrak Liseyi',
          menu: menu,
          roles: roleOptions,
          user: {
            name: nameEl ? (nameEl.textContent || '').replace(/\\s+/g, ' ').trim() : '',
            role: roleEl ? (roleEl.textContent || '').replace(/\\s+/g, ' ').trim() : '',
            unreadCount: unreadCount
          }
        });

        // 6. Tame Toastr notifications for mobile: dedupe + compact stack limit (max 2)
        try {
          if (window.toastr && window.toastr.options) {
            window.toastr.options.newestOnTop = true;
            window.toastr.options.preventDuplicates = true;
            window.toastr.options.timeOut = Math.min(window.toastr.options.timeOut || 4500, 4500);
            window.toastr.options.extendedTimeOut = 1500;
          }
          if (!window.__idrakToastGuardBound && typeof MutationObserver !== 'undefined') {
            window.__idrakToastGuardBound = true;
            var pruneToasts = function() {
              var tc = document.getElementById('toast-container');
              if (!tc) return;
              var seen = {};
              var toasts = tc.querySelectorAll(':scope > div.toast');
              for (var t = toasts.length - 1; t >= 0; t--) {
                var el = toasts[t];
                var key = (el.textContent || '').replace(/\\s+/g, ' ').trim();
                if (seen[key]) {
                  if (el.parentNode) el.parentNode.removeChild(el);
                } else {
                  seen[key] = true;
                }
              }
              var remaining = tc.querySelectorAll(':scope > div.toast');
              while (remaining.length > 2) {
                var oldest = remaining[remaining.length - 1];
                if (oldest && oldest.parentNode) oldest.parentNode.removeChild(oldest);
                remaining = tc.querySelectorAll(':scope > div.toast');
              }
            };
            pruneToasts();
            var toastObserver = new MutationObserver(pruneToasts);
            if (document.body) {
              toastObserver.observe(document.body, { childList: true, subtree: true });
            }
          }
        } catch (te) {}

        // 6b. Mobile-only Dashboard Declutter & Compact Bottom Birthdays
        if (isDashboard) {
          try {
            var purgeDashboardClutter = function() {
              var hideAncestor = function(el, selector) {
                if (!el || !el.closest) return;
                var target = el.closest(selector);
                if (target) {
                  target.style.setProperty('display', 'none', 'important');
                  target.classList.add('idrak-mobile-hidden');
                }
              };

              // Hide HR charts/vacation row (#contractsChart) & Finance/Payment Method row
              hideAncestor(document.getElementById('contractsChart'), '.row');
              hideAncestor(document.getElementById('incomeExpenseChart'), '.row');
              hideAncestor(document.getElementById('paymentMethodChart'), '.row');
              hideAncestor(document.getElementById('calculator-card'), '.row');
              hideAncestor(document.getElementById('calcForm'), '.row');

              // Hide any section headers for HR, Finance charts, or vacations on mobile dashboard
              var dHeadings = document.querySelectorAll('.dashboard-page h4, .dashboard-page h5');
              for (var dh = 0; dh < dHeadings.length; dh++) {
                var dTxt = (dHeadings[dh].textContent || '').toLowerCase();
                if (dTxt.indexOf('insan resursları') !== -1 || dTxt.indexOf('hr') !== -1 || dTxt.indexOf('ödəniş metodu') !== -1 || dTxt.indexOf('gəlir və xərc') !== -1 || dTxt.indexOf('məzuniyyət') !== -1 || dTxt.indexOf('ezamiyyət') !== -1 || dTxt.indexOf('kalkulyator') !== -1) {
                  hideAncestor(dHeadings[dh], '.row');
                }
              }

              // Hide Calendar widget column & collapse empty banner+calendar row when no real carousel exists
              var calCards = document.querySelectorAll('.dashboard-page .calendar-widget-card');
              for (var c = 0; c < calCards.length; c++) {
                var calCol = calCards[c].closest('[class*="col-"]');
                if (calCol) {
                  calCol.style.setProperty('display', 'none', 'important');
                  calCol.classList.add('idrak-mobile-hidden');
                }
                var calRow = calCards[c].closest('.row');
                if (calRow && !calRow.querySelector('#dashboardBannerCarousel') && !calRow.querySelector('.banner-card-item')) {
                  calRow.style.setProperty('display', 'none', 'important');
                  calRow.classList.add('idrak-mobile-hidden');
                }
              }

              // Hide Weekly Food Menu on mobile dashboard (accessible anytime via sidebar)
              hideAncestor(document.getElementById('wm-date-label'), '.row');
            };

            purgeDashboardClutter();
            setInterval(purgeDashboardClutter, 600);

            // Style Upcoming Birthdays compactly and move cleanly to the bottom of dashboard
            var bdayCard = null;
            var cakeIcon = document.querySelector('.dashboard-page .fa-birthday-cake');
            if (cakeIcon && cakeIcon.closest) {
              bdayCard = cakeIcon.closest('.card');
            }
            if (!bdayCard) {
              var titles = document.querySelectorAll('.dashboard-page .card-title');
              for (var ti = 0; ti < titles.length; ti++) {
                var txt = (titles[ti].textContent || '').toLowerCase();
                if (txt.indexOf('doğum') !== -1 || txt.indexOf('dogum') !== -1 || txt.indexOf('birthday') !== -1 || txt.indexOf('рожд') !== -1) {
                  bdayCard = titles[ti].closest('.card');
                  break;
                }
              }
            }
            if (bdayCard) {
              bdayCard.classList.add('idrak-mobile-birthdays-card');
              var bdayRow = bdayCard.closest('.row');
              var dashContainer = document.querySelector('.dashboard-page > .container-fluid');
              if (bdayRow && dashContainer) {
                bdayRow.classList.add('idrak-mobile-birthdays-row');
                dashContainer.appendChild(bdayRow);
              }
            }

            // =================================================================
            // PREMIUM MOBILE STUDENT COMMAND HUB (100% Mobile-Only)
            // Live Lesson Radar, GPA Spotlight, 4-KPI Strip & Permitted Shortcuts
            // =================================================================
            var isStudentDash = !!document.querySelector('.st-hero-card');
            if (isStudentDash && !document.getElementById('idrak-student-mobile-hub')) {
              var sContainer = document.querySelector('.dashboard-page > .container-fluid');
              if (sContainer) {
                var heroCard = document.querySelector('.st-hero-card');
                var classLabel = '';
                var gpaVal = '';
                var gpaRank = '';
                var studentName = '';
                var studentAvatar = '';
                var homeroomTeacher = '';

                var bcActive = document.querySelector('.page-title-box .breadcrumb-item.active');
                if (bcActive) studentName = (bcActive.textContent || '').replace(/\\s+/g, ' ').trim();
                if (!studentName && nameEl) studentName = (nameEl.textContent || '').replace(/\\s+/g, ' ').trim();

                if (heroCard) {
                  var avatarImg = heroCard.querySelector('img');
                  if (avatarImg && avatarImg.src) studentAvatar = avatarImg.src;
                  var hrStrong = heroCard.querySelector('p strong');
                  if (hrStrong) homeroomTeacher = (hrStrong.textContent || '').replace(/\\s+/g, ' ').trim();

                  var stBadges = heroCard.querySelectorAll('.st-badge');
                  for (var sb = 0; sb < stBadges.length; sb++) {
                    var bTxt = (stBadges[sb].textContent || '').replace(/\\s+/g, ' ').trim();
                    if (/sinfi/i.test(bTxt)) {
                      classLabel = bTxt;
                    } else if (/GPA:/i.test(bTxt)) {
                      var gpaMatch = bTxt.match(/GPA:\\s*([0-9.,]+)/i);
                      if (gpaMatch) gpaVal = gpaMatch[1];
                      if (bTxt.indexOf('Əlaçı') !== -1) gpaRank = '🌟 Əlaçı';
                      else if (bTxt.indexOf('Zərbəçi') !== -1) gpaRank = '👍 Zərbəçi';
                    }
                  }
                }

                // Scrape KPI counts from .st-feature-box
                var activeTasksCount = '0';
                var borrowedBooksCount = '0';
                var fBoxes = document.querySelectorAll('.dashboard-page .st-feature-box');
                if (fBoxes.length >= 1) {
                  var tH4 = fBoxes[0].querySelector('h4');
                  if (tH4) activeTasksCount = (tH4.textContent || '0').trim();
                }
                if (fBoxes.length >= 3) {
                  var bH4 = fBoxes[2].querySelector('h4');
                  if (bH4) borrowedBooksCount = (bH4.textContent || '0').trim();
                }

                // Scrape today's lessons from Today's Schedule table
                var lessons = [];
                var schedRows = document.querySelectorAll('.dashboard-page table tbody tr');
                for (var sr = 0; sr < schedRows.length; sr++) {
                  var tds = schedRows[sr].querySelectorAll('td');
                  if (tds.length >= 4) {
                    var timeTxt = (tds[0].textContent || '').replace(/\\s+/g, ' ').trim();
                    var mTime = timeTxt.match(/(\\d{1,2}:\\d{2})\\s*-\\s*(\\d{1,2}:\\d{2})/);
                    if (mTime) {
                      var subjEl = tds[1].querySelector('strong');
                      var subjName = subjEl ? (subjEl.textContent || '').trim() : (tds[1].textContent || '').trim();
                      var teacherName = (tds[2].textContent || '').replace(/\\s+/g, ' ').trim();
                      var roomName = (tds[3].textContent || '').replace(/\\s+/g, ' ').trim();
                      var sp = mTime[1].split(':');
                      var ep = mTime[2].split(':');
                      lessons.push({
                        startStr: mTime[1],
                        endStr: mTime[2],
                        startMin: parseInt(sp[0], 10) * 60 + parseInt(sp[1], 10),
                        endMin: parseInt(ep[0], 10) * 60 + parseInt(ep[1], 10),
                        subject: subjName,
                        teacher: teacherName,
                        room: roomName
                      });
                    }
                  }
                }

                var escH = function(s) {
                  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
                };

                var formatMins = function(m) {
                  if (m < 60) return m + ' dəq';
                  var h = Math.floor(m / 60);
                  var r = m % 60;
                  return r > 0 ? (h + ' saat ' + r + ' dəq') : (h + ' saat');
                };

                var buildLessonRadarHtml = function() {
                  var nowD = new Date();
                  var nowMin = nowD.getHours() * 60 + nowD.getMinutes();
                  var cur = null;
                  var nxt = null;
                  for (var li = 0; li < lessons.length; li++) {
                    if (nowMin >= lessons[li].startMin && nowMin <= lessons[li].endMin) {
                      cur = lessons[li];
                      break;
                    }
                    if (nowMin < lessons[li].startMin && !nxt) {
                      nxt = lessons[li];
                    }
                  }
                  var schedUrl = window.location.origin + '/panel/academic/scheduling';
                  if (cur) {
                    var rem = Math.max(1, cur.endMin - nowMin);
                    var total = Math.max(1, cur.endMin - cur.startMin);
                    var pct = Math.min(100, Math.max(6, Math.round(((nowMin - cur.startMin) / total) * 100)));
                    return '<a href="' + schedUrl + '" class="idrak-st-lesson-box is-live">'
                      + '<div class="idrak-st-lesson-head">'
                      + '<span class="idrak-st-status-tag" style="color:#6EE7B7;"><span class="idrak-st-pulse-dot" style="background:#34D399;"></span>DƏRS GEDİR</span>'
                      + '<span style="font-size:11px;font-weight:700;color:#D1FAE5;">' + rem + ' dəq qalıb</span>'
                      + '</div>'
                      + '<div class="idrak-st-lesson-title">' + escH(cur.subject) + '</div>'
                      + '<div class="idrak-st-lesson-meta">'
                      + '<span><i class="far fa-clock"></i> ' + cur.startStr + '–' + cur.endStr + '</span>'
                      + (cur.room && cur.room !== '-' ? '<span><i class="fas fa-door-open"></i> ' + escH(cur.room) + '</span>' : '')
                      + (cur.teacher && cur.teacher !== '-' ? '<span><i class="fas fa-user-tie"></i> ' + escH(cur.teacher) + '</span>' : '')
                      + '</div>'
                      + '<div class="idrak-st-progress-track"><div class="idrak-st-progress-fill" style="width:' + pct + '%;"></div></div>'
                      + '</a>';
                  }
                  if (nxt) {
                    var waitM = Math.max(1, nxt.startMin - nowMin);
                    return '<a href="' + schedUrl + '" class="idrak-st-lesson-box is-upcoming">'
                      + '<div class="idrak-st-lesson-head">'
                      + '<span class="idrak-st-status-tag" style="color:#FDE68A;"><span class="idrak-st-pulse-dot" style="background:#FBBF24;"></span>NÖVBƏTİ DƏRS</span>'
                      + '<span style="font-size:11px;font-weight:700;color:#FEF3C7;">' + formatMins(waitM) + ' sonra</span>'
                      + '</div>'
                      + '<div class="idrak-st-lesson-title">' + escH(nxt.subject) + '</div>'
                      + '<div class="idrak-st-lesson-meta">'
                      + '<span><i class="far fa-clock"></i> ' + nxt.startStr + '–' + nxt.endStr + '</span>'
                      + (nxt.room && nxt.room !== '-' ? '<span><i class="fas fa-door-open"></i> ' + escH(nxt.room) + '</span>' : '')
                      + (nxt.teacher && nxt.teacher !== '-' ? '<span><i class="fas fa-user-tie"></i> ' + escH(nxt.teacher) + '</span>' : '')
                      + '</div>'
                      + '</a>';
                  }
                  if (lessons.length > 0) {
                    return '<a href="' + schedUrl + '" class="idrak-st-lesson-box is-done">'
                      + '<div class="idrak-st-lesson-head">'
                      + '<span class="idrak-st-status-tag" style="color:#A5B4FC;"><i class="fas fa-check-circle"></i> TAMAMLANDI</span>'
                      + '<span style="font-size:11px;color:rgba(255,255,255,0.75);">' + lessons.length + ' dərs</span>'
                      + '</div>'
                      + '<div class="idrak-st-lesson-title" style="font-size:13px;">Bugünkü bütün dərslər başa çatdı</div>'
                      + '</a>';
                  }
                  return '<a href="' + schedUrl + '" class="idrak-st-lesson-box is-done">'
                    + '<div class="idrak-st-lesson-head">'
                    + '<span class="idrak-st-status-tag" style="color:#93C5FD;"><i class="far fa-calendar-check"></i> DƏRS STATUSU</span>'
                    + '<span style="font-size:11px;color:rgba(255,255,255,0.75);">Həftəlik cədvəl →</span>'
                    + '</div>'
                    + '<div class="idrak-st-lesson-title" style="font-size:13px;">Bu gün planlaşdırılmış dərs yoxdur</div>'
                    + '</a>';
                };

                var origin = window.location.origin;
                var tasksNum = parseInt(activeTasksCount, 10) || 0;
                var shortcuts = [
                  { label: 'Cədvəl', url: origin + '/panel/academic/scheduling', icon: 'fas fa-calendar-alt', bg: 'rgba(37,99,235,0.12)', col: '#2563EB' },
                  { label: 'Tapşırıqlar', url: origin + '/panel/academic/operations/assignments', icon: 'fas fa-tasks', bg: 'rgba(245,158,11,0.14)', col: '#D97706', badge: tasksNum > 0 ? tasksNum : 0 },
                  { label: 'Qeydlər', url: origin + '/panel/academic/notes', icon: 'fas fa-sticky-note', bg: 'rgba(16,185,129,0.13)', col: '#059669' },
                  { label: 'Menyu', url: origin + '/panel/parent/weekly-menu', icon: 'fas fa-utensils', bg: 'rgba(6,182,212,0.13)', col: '#0891B2' },
                  { label: 'Dərnəklər', url: origin + '/panel/clubs-catalog', icon: 'fas fa-palette', bg: 'rgba(139,92,246,0.13)', col: '#7C3AED' },
                  { label: 'Kitabxana', url: origin + '/panel/academic/library/books', icon: 'fas fa-book-open', bg: 'rgba(244,63,94,0.12)', col: '#E11D48' }
                ];

                var scHtml = '<div class="idrak-st-shortcuts">';
                for (var si = 0; si < shortcuts.length; si++) {
                  var sc = shortcuts[si];
                  scHtml += '<a href="' + sc.url + '" class="idrak-st-shortcut">'
                    + (sc.badge ? '<span class="idrak-st-shortcut-badge">' + sc.badge + '</span>' : '')
                    + '<div class="idrak-st-shortcut-ico" style="background:' + sc.bg + ';color:' + sc.col + ';"><i class="' + sc.icon + '"></i></div>'
                    + '<div class="idrak-st-shortcut-lbl">' + sc.label + '</div>'
                    + '</a>';
                }
                scHtml += '</div>';

                // Realistic SVG Brushed-Gold EMV Smart Chip + NFC Contactless Waves
                var nfcSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M8.5 16.5a5 5 0 0 1 0-9"/><path d="M12 19a9 9 0 0 1 0-14"/><path d="M15.5 21.5a13 13 0 0 1 0-19"/></svg>';
                var emvChipSvg = '<svg width="34" height="25" viewBox="0 0 36 26" fill="none"><defs><linearGradient id="emvG" x1="0" y1="0" x2="36" y2="26" gradientUnits="userSpaceOnUse"><stop stop-color="#FEF08A"/><stop offset="0.5" stop-color="#F59E0B"/><stop offset="1" stop-color="#B45309"/></linearGradient></defs><rect x="0.75" y="0.75" width="34.5" height="24.5" rx="4.5" fill="url(#emvG)" stroke="rgba(255,255,255,0.45)" stroke-width="1.2"/><path d="M12 1v24M24 1v24M1 9h11M24 9h11M1 17h11M24 17h11M12 13h12" stroke="rgba(15,23,42,0.42)" stroke-width="1.1"/></svg>';
                var passCode = 'IDRK-' + (classLabel.replace(/[^A-Za-z0-9]/g, '').toUpperCase() || 'ST') + '-2026';

                // Compact 2026-2027 Titanium İdrak Student ID Card Preview
                var initials = (studentName || 'İL').split(/\\s+/).filter(Boolean).slice(0, 2).map(function(p) { return p.charAt(0).toUpperCase(); }).join('') || 'İL';
                var avatarHtml = studentAvatar
                  ? '<img src="' + escH(studentAvatar) + '" class="idrak-idcard-avatar" alt="Avatar" />'
                  : '<div class="idrak-idcard-avatar" style="display:flex;align-items:center;justify-content:center;font-weight:800;font-size:15px;color:#FDE68A;">' + escH(initials) + '</div>';

                var idCardPreviewHtml =
                  '<div id="idrak-student-idcard-trigger" class="idrak-idcard-preview" role="button">'
                  + '<div class="idrak-idcard-grid"></div>'
                  + '<div class="idrak-idcard-top">'
                  + '<div class="idrak-idcard-brand">'
                  + '<div class="idrak-idcard-crest">İL</div>'
                  + '<div><div class="idrak-idcard-brand-title">İDRAK LİSEYİ</div><div class="idrak-idcard-brand-sub">STUDENT SMART PASS</div></div>'
                  + '</div>'
                  + '<div class="idrak-idcard-nfc-row">'
                  + emvChipSvg
                  + '<span class="idrak-idcard-nfc-badge">' + nfcSvg + ' NFC</span>'
                  + '</div>'
                  + '</div>'
                  + '<div class="idrak-idcard-mid">'
                  + avatarHtml
                  + '<div style="flex:1;min-width:0;">'
                  + '<div class="idrak-idcard-name">' + escH(studentName || 'İdrak Şagirdi') + '</div>'
                  + '<div class="idrak-idcard-meta">'
                  + '<span>' + escH(classLabel || 'Şagird') + '</span>'
                  + '<span>•</span>'
                  + '<span style="color:#6EE7B7;font-weight:700;">● AKTİV</span>'
                  + '</div>'
                  + '</div>'
                  + '</div>'
                  + '<div class="idrak-idcard-foot">'
                  + '<span>' + escH(passCode) + '</span>'
                  + '<span class="idrak-idcard-open-hint">Kartı aç ↗</span>'
                  + '</div>'
                  + '</div>';

                var hubEl = document.createElement('div');
                hubEl.id = 'idrak-student-mobile-hub';
                hubEl.innerHTML =
                  '<div class="idrak-st-radar-card">'
                  + '<div class="idrak-st-top-row">'
                  + '<span class="idrak-st-class-pill"><i class="fas fa-graduation-cap" style="color:#FBBF24;"></i> ' + escH(classLabel || 'İdrak Şagirdi') + '</span>'
                  + '<span class="idrak-st-gpa-pill">GPA ' + escH(gpaVal || '—') + (gpaRank ? ' <span class="idrak-st-gpa-rank">' + gpaRank + '</span>' : '') + '</span>'
                  + '</div>'
                  + '<div id="idrak-st-lesson-radar-slot">' + buildLessonRadarHtml() + '</div>'
                  + '<div class="idrak-st-kpi-strip">'
                  + '<div class="idrak-st-kpi-cell"><div class="idrak-st-kpi-val">' + escH(gpaVal || '—') + '</div><div class="idrak-st-kpi-lbl">GPA</div></div>'
                  + '<div class="idrak-st-kpi-cell"><div class="idrak-st-kpi-val">' + lessons.length + '</div><div class="idrak-st-kpi-lbl">Bugün dərs</div></div>'
                  + '<div class="idrak-st-kpi-cell"><div class="idrak-st-kpi-val">' + escH(activeTasksCount) + '</div><div class="idrak-st-kpi-lbl">Tapşırıq</div></div>'
                  + '<div class="idrak-st-kpi-cell"><div class="idrak-st-kpi-val">' + escH(borrowedBooksCount) + '</div><div class="idrak-st-kpi-lbl">Kitabxana</div></div>'
                  + '</div>'
                  + '</div>'
                  + scHtml
                  + idCardPreviewHtml;

                // Hide the bulky web hero, 3 feature boxes, AND the 3 heavy web tables (Bugünün cədvəli, Tapşırıqlar, Sonuncu dərs iştirakları) on mobile student home!
                if (heroCard) {
                  var heroRow = heroCard.closest('.row');
                  if (heroRow) {
                    heroRow.style.setProperty('display', 'none', 'important');
                    heroRow.classList.add('idrak-mobile-hidden');
                  }
                }
                var allDashRows = sContainer.querySelectorAll(':scope > .row');
                for (var dr = 0; dr < allDashRows.length; dr++) {
                  if (allDashRows[dr].querySelector('#dashboardBannerCarousel') || allDashRows[dr].querySelector('.banner-card-item')) {
                    continue;
                  }
                  allDashRows[dr].style.setProperty('display', 'none', 'important');
                  allDashRows[dr].classList.add('idrak-mobile-hidden');
                }

                sContainer.insertBefore(hubEl, sContainer.firstChild);

                // Mount 2026-2027 Apple Wallet Slide-Up 3D-Flip ID Card Modal
                if (!document.getElementById('idrak-idcard-modal')) {
                  var barcodeBars = '<svg width="100%" height="46" viewBox="0 0 240 46" preserveAspectRatio="none">'
                    + '<rect x="4" y="0" width="3" height="46" fill="#0F172A"/><rect x="10" y="0" width="2" height="46" fill="#0F172A"/>'
                    + '<rect x="15" y="0" width="5" height="46" fill="#0F172A"/><rect x="23" y="0" width="2" height="46" fill="#0F172A"/>'
                    + '<rect x="29" y="0" width="4" height="46" fill="#0F172A"/><rect x="36" y="0" width="2" height="46" fill="#0F172A"/>'
                    + '<rect x="42" y="0" width="6" height="46" fill="#0F172A"/><rect x="52" y="0" width="2" height="46" fill="#0F172A"/>'
                    + '<rect x="57" y="0" width="3" height="46" fill="#0F172A"/><rect x="64" y="0" width="5" height="46" fill="#0F172A"/>'
                    + '<rect x="73" y="0" width="2" height="46" fill="#0F172A"/><rect x="78" y="0" width="4" height="46" fill="#0F172A"/>'
                    + '<rect x="86" y="0" width="2" height="46" fill="#0F172A"/><rect x="92" y="0" width="5" height="46" fill="#0F172A"/>'
                    + '<rect x="101" y="0" width="3" height="46" fill="#0F172A"/><rect x="108" y="0" width="2" height="46" fill="#0F172A"/>'
                    + '<rect x="114" y="0" width="6" height="46" fill="#0F172A"/><rect x="124" y="0" width="2" height="46" fill="#0F172A"/>'
                    + '<rect x="130" y="0" width="4" height="46" fill="#0F172A"/><rect x="138" y="0" width="3" height="46" fill="#0F172A"/>'
                    + '<rect x="145" y="0" width="5" height="46" fill="#0F172A"/><rect x="154" y="0" width="2" height="46" fill="#0F172A"/>'
                    + '<rect x="160" y="0" width="4" height="46" fill="#0F172A"/><rect x="168" y="0" width="2" height="46" fill="#0F172A"/>'
                    + '<rect x="174" y="0" width="6" height="46" fill="#0F172A"/><rect x="184" y="0" width="3" height="46" fill="#0F172A"/>'
                    + '<rect x="191" y="0" width="2" height="46" fill="#0F172A"/><rect x="197" y="0" width="5" height="46" fill="#0F172A"/>'
                    + '<rect x="206" y="0" width="2" height="46" fill="#0F172A"/><rect x="212" y="0" width="4" height="46" fill="#0F172A"/>'
                    + '<rect x="220" y="0" width="3" height="46" fill="#0F172A"/><rect x="227" y="0" width="5" height="46" fill="#0F172A"/>'
                    + '<rect x="234" y="0" width="2" height="46" fill="#0F172A"/>'
                    + '</svg>';

                  var modalEl = document.createElement('div');
                  modalEl.id = 'idrak-idcard-modal';
                  modalEl.innerHTML =
                    '<div class="idrak-idcard-sheet">'
                    + '<div class="idrak-idcard-handle"></div>'
                    + '<div class="idrak-idcard-sheet-head">'
                    + '<div class="idrak-idcard-sheet-title">İdrak Rəqəmsal ID Kart</div>'
                    + '<button type="button" id="idrak-idcard-close" class="idrak-idcard-close-btn">✕</button>'
                    + '</div>'
                    + '<div class="idrak-flip-scene">'
                    + '<div id="idrak-flip-card" class="idrak-flip-card">'
                    // FRONT FACE
                    + '<div class="idrak-idcard-face idrak-idcard-front">'
                    + '<div class="idrak-idcard-grid"></div>'
                    + '<div class="idrak-idcard-top" style="margin-bottom:14px;">'
                    + '<div class="idrak-idcard-brand">'
                    + '<div class="idrak-idcard-crest" style="width:34px;height:34px;font-size:15px;">İL</div>'
                    + '<div><div class="idrak-idcard-brand-title" style="font-size:12.5px;">İDRAK LİSEYİ</div><div class="idrak-idcard-brand-sub" style="font-size:9.5px;">OFFICIAL STUDENT SMART ID</div></div>'
                    + '</div>'
                    + '<div class="idrak-idcard-nfc-row">'
                    + emvChipSvg
                    + '<span class="idrak-idcard-nfc-badge" style="padding:4px 9px;font-size:10px;">' + nfcSvg + ' NFC</span>'
                    + '</div>'
                    + '</div>'
                    + '<div class="idrak-idcard-mid" style="margin-bottom:16px;gap:14px;">'
                    + (studentAvatar
                        ? '<img src="' + escH(studentAvatar) + '" class="idrak-idcard-avatar" style="width:62px;height:62px;border-radius:16px;" alt="Avatar" />'
                        : '<div class="idrak-idcard-avatar" style="width:62px;height:62px;border-radius:16px;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:20px;color:#FDE68A;">' + escH(initials) + '</div>')
                    + '<div style="flex:1;min-width:0;">'
                    + '<div style="font-size:9.5px;font-weight:800;letter-spacing:1px;color:#6EE7B7;text-transform:uppercase;margin-bottom:2px;">● ŞAGİRD • TƏSDİQLƏNİB</div>'
                    + '<div class="idrak-idcard-name" style="font-size:18px;">' + escH(studentName || 'İdrak Şagirdi') + '</div>'
                    + '<div class="idrak-idcard-meta" style="font-size:12px;margin-top:4px;">'
                    + '<span>' + escH(classLabel || 'İdrak Liseyi') + '</span>'
                    + (gpaVal ? '<span>•</span><span style="color:#FDE68A;font-weight:800;">GPA ' + escH(gpaVal) + '</span>' : '')
                    + '</div>'
                    + '</div>'
                    + '</div>'
                    + '<div class="idrak-idcard-foot" style="font-size:11px;">'
                    + '<span>' + escH(passCode) + '</span>'
                    + '<span style="color:#FDE68A;font-weight:700;font-family:-apple-system,sans-serif;">Çevir ↻</span>'
                    + '</div>'
                    + '</div>'
                    // BACK FACE (Barcode + Verification)
                    + '<div class="idrak-idcard-face idrak-idcard-back">'
                    + '<div class="idrak-magstripe"></div>'
                    + '<div class="idrak-back-body">'
                    + '<div class="idrak-barcode-strip">'
                    + barcodeBars
                    + '<div style="font-size:11px;font-weight:800;letter-spacing:2.4px;color:#0F172A;margin-top:5px;font-family:ui-monospace,monospace;">' + escH(passCode) + '</div>'
                    + '</div>'
                    + '<div style="display:flex;justify-content:space-between;align-items:center;font-size:10px;color:rgba(226,232,240,0.72);">'
                    + '<span>portal.idrak.edu.az</span>'
                    + '<span style="color:#FDE68A;font-weight:700;">Ön üz ↻</span>'
                    + '</div>'
                    + '</div>'
                    + '</div>'
                    + '</div>'
                    + '</div>'
                    + '<div class="idrak-nfc-radar-panel">'
                    + '<div class="idrak-nfc-pulse-orb">' + nfcSvg + '</div>'
                    + '<div style="flex:1;min-width:0;">'
                    + '<div style="font-size:13px;font-weight:800;color:#FFFFFF;">NFC Smart Keçid Aktivdir</div>'
                    + '<div style="font-size:11px;color:#94A3B8;margin-top:2px;">Məktəb girişi, kitabxana və yeməkxana oxuyucusuna yaxınlaşdırın</div>'
                    + '</div>'
                    + '</div>'
                    + '<div class="idrak-idcard-details-grid">'
                    + '<div class="idrak-idcard-detail-item"><div class="idrak-idcard-detail-lbl">Sinif</div><div class="idrak-idcard-detail-val">' + escH(classLabel || '—') + '</div></div>'
                    + '<div class="idrak-idcard-detail-item"><div class="idrak-idcard-detail-lbl">Akademik GPA</div><div class="idrak-idcard-detail-val">' + escH(gpaVal || '—') + (gpaRank ? ' ' + gpaRank : '') + '</div></div>'
                    + '<div class="idrak-idcard-detail-item"><div class="idrak-idcard-detail-lbl">Sinif Rəhbəri</div><div class="idrak-idcard-detail-val" style="font-size:12px;">' + escH(homeroomTeacher || '—') + '</div></div>'
                    + '<div class="idrak-idcard-detail-item"><div class="idrak-idcard-detail-lbl">Aktiv Tapşırıq</div><div class="idrak-idcard-detail-val">' + escH(activeTasksCount) + ' ədəd</div></div>'
                    + '</div>'
                    + '<button type="button" id="idrak-flip-toggle-btn" class="idrak-flip-action-btn"><i class="fas fa-sync-alt"></i> Kartı Çevir (Barkod / Ön Üz)</button>'
                    + '</div>';
                  document.body.appendChild(modalEl);

                  var flipCardEl = document.getElementById('idrak-flip-card');
                  var toggleFlip = function() {
                    if (flipCardEl) flipCardEl.classList.toggle('is-flipped');
                  };
                  if (flipCardEl) flipCardEl.addEventListener('click', toggleFlip);
                  var flipBtn = document.getElementById('idrak-flip-toggle-btn');
                  if (flipBtn) flipBtn.addEventListener('click', toggleFlip);

                  var closeModal = function() {
                    modalEl.classList.remove('is-open');
                    if (flipCardEl) flipCardEl.classList.remove('is-flipped');
                  };
                  var closeBtn = document.getElementById('idrak-idcard-close');
                  if (closeBtn) closeBtn.addEventListener('click', closeModal);
                  modalEl.addEventListener('click', function(ev) {
                    if (ev.target === modalEl) closeModal();
                  });
                }

                var cardTrigger = document.getElementById('idrak-student-idcard-trigger');
                if (cardTrigger) {
                  cardTrigger.addEventListener('click', function() {
                    var m = document.getElementById('idrak-idcard-modal');
                    if (m) m.classList.add('is-open');
                  });
                }

                // Refresh live lesson countdown every 30s
                setInterval(function() {
                  var slot = document.getElementById('idrak-st-lesson-radar-slot');
                  if (slot) slot.innerHTML = buildLessonRadarHtml();
                }, 30000);
              }
            }

            // =================================================================
            // PREMIUM MOBILE PARENT DASHBOARD HUB (Child Switcher, Debt Strip,
            // Live GPA, Attendance & Today's Clickable Lessons)
            // =================================================================
            var isParentDash = !isStudentDash && (!!document.getElementById('new_excuse_child_select') || !!document.querySelector('.pr-hero-card')) && !document.querySelector('.dash-hero-banner');
            if (isParentDash && !document.getElementById('idrak-parent-mobile-hub')) {
              var pContainer = document.querySelector('.dashboard-page > .container-fluid');
              if (pContainer) {
                // 1. Convert giant Debt Alert section into compact clickable strip
                var debtInfo = null;
                var allH6 = document.querySelectorAll('.dashboard-page h6');
                for (var h = 0; h < allH6.length; h++) {
                  var hTxt = (allH6[h].textContent || '').toLowerCase();
                  if (hTxt.indexOf('ödənilməsi tələb olunan') !== -1 || hTxt.indexOf('odenilmesi teleb olunan') !== -1) {
                    var debtRow = allH6[h].closest('.row');
                    if (debtRow) {
                      var cLink = debtRow.querySelector('a[href*="/parent/contracts"]');
                      var totalEl = debtRow.querySelector('.fw-bolder.text-danger');
                      var itemCards = debtRow.querySelectorAll('.card-body .col-12');
                      var hasDanger = !!debtRow.querySelector('.fa-exclamation-circle, .text-danger');
                      debtInfo = {
                        url: cLink ? cLink.href : (window.location.origin + '/panel/parent/contracts'),
                        totalText: totalEl ? (totalEl.textContent || '').trim() : '',
                        count: itemCards ? itemCards.length : 1,
                        isDanger: hasDanger
                      };
                      debtRow.classList.add('idrak-mobile-hidden');
                    }
                    break;
                  }
                }

                // 2. Collect children from #side-menu (exact links) + #new_excuse_child_select fallback
                var childrenMap = {};
                var childrenList = [];
                var addOrMergeChild = function(id, name, links) {
                  var key = String(id);
                  if (!key || key === '0') return;
                  if (!childrenMap[key]) {
                    childrenMap[key] = {
                      id: key,
                      name: (name || 'Övlad').trim(),
                      scheduleUrl: window.location.origin + '/panel/academic/scheduling?student_id_filter=' + encodeURIComponent(key),
                      assignmentsUrl: window.location.origin + '/panel/academic/operations/assignments?student_id_filter=' + encodeURIComponent(key),
                      notesUrl: window.location.origin + '/panel/academic/notes?student_id=' + encodeURIComponent(key),
                      clubsUrl: window.location.origin + '/panel/clubs-catalog?student_id_filter=' + encodeURIComponent(key)
                    };
                    childrenList.push(childrenMap[key]);
                  }
                  if (name && name.trim().length > childrenMap[key].name.length) {
                    childrenMap[key].name = name.trim();
                  }
                  if (links) {
                    if (links.scheduleUrl) childrenMap[key].scheduleUrl = links.scheduleUrl;
                    if (links.assignmentsUrl) childrenMap[key].assignmentsUrl = links.assignmentsUrl;
                    if (links.notesUrl) childrenMap[key].notesUrl = links.notesUrl;
                    if (links.clubsUrl) childrenMap[key].clubsUrl = links.clubsUrl;
                  }
                };

                var childSideLis = document.querySelectorAll('#side-menu li');
                for (var si = 0; si < childSideLis.length; si++) {
                  var li = childSideLis[si];
                  var gradIcon = li.querySelector(':scope > a .fa-user-graduate');
                  if (!gradIcon) continue;
                  var cNameEl = li.querySelector(':scope > a span') || li.querySelector(':scope > a');
                  var cName = cNameEl ? (cNameEl.textContent || '').replace(/\\s+/g, ' ').trim() : '';
                  var subLinks = li.querySelectorAll('a[href]');
                  var detectedId = null;
                  var foundLinks = {};
                  for (var sl = 0; sl < subLinks.length; sl++) {
                    var shref = subLinks[sl].href || '';
                    var m = shref.match(/(?:student_id_filter|student_id)=(\\d+)/);
                    if (m && !detectedId) detectedId = m[1];
                    if (shref.indexOf('scheduling') !== -1) foundLinks.scheduleUrl = shref;
                    if (shref.indexOf('assignments') !== -1) foundLinks.assignmentsUrl = shref;
                    if (shref.indexOf('/notes') !== -1) foundLinks.notesUrl = shref;
                    if (shref.indexOf('clubs') !== -1) foundLinks.clubsUrl = shref;
                  }
                  if (detectedId) addOrMergeChild(detectedId, cName, foundLinks);
                }

                var selEl = document.getElementById('new_excuse_child_select');
                if (selEl && selEl.options) {
                  for (var oi = 0; oi < selEl.options.length; oi++) {
                    var opt = selEl.options[oi];
                    if (opt.value) {
                      addOrMergeChild(opt.value, (opt.textContent || '').trim(), null);
                    }
                  }
                }

                // 3. Build Hub DOM
                var hub = document.createElement('div');
                hub.id = 'idrak-parent-mobile-hub';

                var esc = function(s) {
                  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
                };

                var getInit = function(nm) {
                  var ps = String(nm || 'Ş').trim().split(/\\s+/).filter(Boolean);
                  if (ps.length >= 2) return (ps[0][0] + ps[1][0]).toUpperCase();
                  return (ps[0] ? ps[0].slice(0, 2) : 'Ş').toUpperCase();
                };

                var contractsHref = (debtInfo && debtInfo.url) ? debtInfo.url : (window.location.origin + '/panel/parent/contracts');
                var debtHtml = '';
                if (debtInfo) {
                  debtHtml = '<a href="' + esc(debtInfo.url) + '" class="ip-debt-strip' + (debtInfo.isDanger ? '' : ' is-warn') + '">'
                    + '<div class="ip-debt-icon"><i class="fas fa-exclamation-triangle"></i></div>'
                    + '<div class="ip-debt-body">'
                    + '<div class="ip-debt-title">Ödəniş bildirişi (' + debtInfo.count + ')</div>'
                    + '<div class="ip-debt-sub">' + (debtInfo.totalText ? ('Gecikən borc: ' + esc(debtInfo.totalText)) : 'Müqavilə ödənişlərinə baxın') + '</div>'
                    + '</div>'
                    + '<div class="ip-debt-arrow"><i class="fas fa-chevron-right"></i></div>'
                    + '</a>';
                }

                var savedChildId = '';
                try { savedChildId = sessionStorage.getItem('idrak_parent_child_id') || ''; } catch (se) {}
                var activeChild = childrenList[0] || null;
                for (var ci = 0; ci < childrenList.length; ci++) {
                  if (childrenList[ci].id === savedChildId) {
                    activeChild = childrenList[ci];
                    break;
                  }
                }

                var childSwitcherHtml = '';
                if (childrenList.length > 0) {
                  childSwitcherHtml = '<div class="ip-section-head"><div class="ip-section-title">Övladlarınız (' + childrenList.length + ')</div></div>'
                    + '<div class="ip-child-strip" id="ip-child-strip">'
                    + childrenList.map(function(ch) {
                        var isAct = activeChild && activeChild.id === ch.id;
                        return '<button type="button" class="ip-child-pill' + (isAct ? ' active' : '') + '" data-child-id="' + esc(ch.id) + '">'
                          + '<span class="ip-child-avatar">' + esc(getInit(ch.name)) + '</span>'
                          + '<span>' + esc(ch.name) + '</span>'
                          + '</button>';
                      }).join('')
                    + '</div>';
                }

                hub.innerHTML = debtHtml
                  + childSwitcherHtml
                  + (activeChild ? (
                    '<div class="ip-overview-card">'
                    +   '<div class="ip-overview-head">'
                    +     '<div class="ip-overview-title-wrap"><div class="ip-overview-ico"><i class="fas fa-user-graduate"></i></div><div class="ip-overview-title">Övlad icmalı</div></div>'
                    +     '<div class="ip-overview-right"><span class="ip-live-badge"><span class="ip-live-dot"></span>Canlı</span><button type="button" class="ip-refresh-btn" id="ip-refresh-child"><i class="fas fa-sync-alt"></i></button></div>'
                    +   '</div>'
                    +   '<div class="ip-stat-4grid">'
                    +     '<div class="ip-stat-col" id="ip-st-att" role="button"><div class="ip-stat-ico green"><i class="fas fa-check-circle"></i></div><div class="ip-stat-num" id="ip-att-val">...</div><div class="ip-stat-lbl">Davamiyyət</div></div>'
                    +     '<div class="ip-stat-col" id="ip-st-gpa" role="button"><div class="ip-stat-ico gold"><i class="fas fa-star"></i></div><div class="ip-stat-num" id="ip-gpa-val">...</div><div class="ip-stat-lbl">GPA</div></div>'
                    +     '<a class="ip-stat-col" id="ip-st-assign" href="' + esc(activeChild.assignmentsUrl) + '"><div class="ip-stat-ico amber"><i class="fas fa-clipboard-list"></i></div><div class="ip-stat-num" id="ip-assign-val">...</div><div class="ip-stat-lbl">Tapşırıqlar</div></a>'
                    +     '<a class="ip-stat-col" id="ip-st-lessons" href="' + esc(activeChild.scheduleUrl) + '"><div class="ip-stat-ico blue"><i class="far fa-clock"></i></div><div class="ip-stat-num" id="ip-lessons-cnt">...</div><div class="ip-stat-lbl">Bugünkü dərs</div></a>'
                    +   '</div>'
                    + '</div>'
                    + '<div class="ip-action-3grid">'
                    +   '<div class="ip-action-tile" id="ip-tile-grades" role="button"><div class="ip-stat-ico gold" style="margin-bottom:0;"><i class="fas fa-star"></i></div><span class="ip-action-tile-txt">Qiymətlər</span></div>'
                    +   '<div class="ip-action-tile" id="ip-tile-att" role="button"><div class="ip-stat-ico green" style="margin-bottom:0;"><i class="fas fa-check-circle"></i></div><span class="ip-action-tile-txt">Davamiyyət</span></div>'
                    +   '<a class="ip-action-tile" id="ip-tile-assign" href="' + esc(activeChild.assignmentsUrl) + '"><div class="ip-stat-ico blue" style="margin-bottom:0;"><i class="fas fa-clipboard-list"></i></div><span class="ip-action-tile-txt">Tapşırıqlar</span></a>'
                    + '</div>'
                    + '<div class="ip-child-summary-card">'
                    +   '<div class="ip-cs-name" id="ip-cs-name">' + esc(activeChild.name) + '</div>'
                    +   '<div class="ip-cs-sub">Bu gün • Akademik xülasə</div>'
                    +   '<a class="ip-cs-row" id="ip-cs-lessons-row" href="' + esc(activeChild.scheduleUrl) + '">'
                    +     '<div class="ip-cs-row-ico" style="background:#EFF6FF;color:#2563EB;"><i class="fas fa-calendar-day"></i></div>'
                    +     '<div class="ip-cs-row-body"><div class="ip-cs-row-title">Bugünkü Dərslər</div><div class="ip-cs-row-sub" id="ip-cs-first-lesson">Yüklənir...</div></div>'
                    +     '<div class="ip-cs-row-num" id="ip-cs-lessons-num">-</div>'
                    +   '</a>'
                    +   '<div class="ip-lessons-mini-strip" id="ip-lessons-list"></div>'
                    +   '<a class="ip-cs-row" id="ip-cs-assign-row" href="' + esc(activeChild.assignmentsUrl) + '">'
                    +     '<div class="ip-cs-row-ico" style="background:#FFF7ED;color:#F97316;"><i class="far fa-clock"></i></div>'
                    +     '<div class="ip-cs-row-body"><div class="ip-cs-row-title">Ev tapşırığı</div><div class="ip-cs-row-sub" id="ip-cs-assign-sub">Yüklənir...</div></div>'
                    +     '<i class="fas fa-chevron-right ip-lesson-chev"></i>'
                    +   '</a>'
                    +   '<a class="ip-cs-row" id="ip-cs-requests-row" href="' + esc(window.location.origin + '/panel/parent/requests') + '">'
                    +     '<div class="ip-cs-row-ico" style="background:#ECFDF5;color:#059669;"><i class="fas fa-file-signature"></i></div>'
                    +     '<div class="ip-cs-row-body"><div class="ip-cs-row-title">Müraciətlər və Çıxış İcazəsi</div><div class="ip-cs-row-sub">İmzalı ərizə göndər və statusa bax</div></div>'
                    +     '<i class="fas fa-chevron-right ip-lesson-chev"></i>'
                    +   '</a>'
                    +   '<a class="ip-cs-row" id="ip-cs-clubs-row" href="' + esc(activeChild.clubsUrl) + '">'
                    +     '<div class="ip-cs-row-ico" style="background:#F5F3FF;color:#7C3AED;"><i class="fas fa-palette"></i></div>'
                    +     '<div class="ip-cs-row-body"><div class="ip-cs-row-title">Dərnəklər və Klublar</div><div class="ip-cs-row-sub">Kataloqa və qeydiyyata bax</div></div>'
                    +     '<i class="fas fa-chevron-right ip-lesson-chev"></i>'
                    +   '</a>'
                    + '</div>'
                    + '<div id="ip-low-grade-warn" class="ip-warn-banner" style="display:none !important;"></div>'
                  ) : '');

                pContainer.insertBefore(hub, pContainer.firstChild);

                var lastGradeHtml = '';
                var lastGradeItems = [];
                var lastGpaScore = '—';
                var lastAttRecords = [];

                var openGradeModal = function(childName) {
                  var existing = document.getElementById('idrak-gpa-modal-backdrop');
                  if (existing && existing.parentNode) existing.parentNode.removeChild(existing);

                  var cardsHtml = '';
                  if (lastGradeItems.length > 0) {
                    for (var gi = 0; gi < lastGradeItems.length; gi++) {
                      var it = lastGradeItems[gi];
                      var sc = it.score;
                      var pct = Math.min(100, Math.max(0, isNaN(sc) ? 0 : sc));
                      var barCol = sc >= 81 ? '#10B981' : (sc >= 61 ? '#2563EB' : '#EF4444');
                      var pillBg = sc >= 81 ? 'rgba(16,185,129,0.14)' : (sc >= 61 ? 'rgba(37,99,235,0.12)' : 'rgba(239,68,68,0.12)');
                      cardsHtml +=
                        '<div style="background:#FFFFFF;border:1px solid #EEF2F6;border-radius:16px;padding:12px 14px;margin-bottom:9px;box-shadow:0 2px 10px rgba(15,23,42,0.035);">'
                        + '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px;">'
                        +   '<div style="font-size:14px;font-weight:800;color:#0F172A;line-height:1.25;">' + esc(it.subject) + '</div>'
                        +   '<span style="background:' + pillBg + ';color:' + barCol + ';font-size:12.5px;font-weight:800;padding:4px 10px;border-radius:999px;white-space:nowrap;">' + esc(it.scoreText) + '</span>'
                        + '</div>'
                        + '<div style="height:6px;background:#F1F5F9;border-radius:999px;overflow:hidden;margin-bottom:' + (it.details.length ? '8px' : '0') + ';">'
                        +   '<div style="height:100%;width:' + pct + '%;background:' + barCol + ';border-radius:999px;"></div>'
                        + '</div>'
                        + (it.details.length
                            ? '<div style="display:flex;flex-wrap:wrap;gap:5px;">'
                              + it.details.map(function(d) {
                                  return '<span style="background:#F8FAFC;border:1px solid #E2E8F0;color:#475569;font-size:10.5px;font-weight:600;padding:2px 8px;border-radius:7px;">' + esc(d) + '</span>';
                                }).join('')
                              + '</div>'
                            : '')
                        + '</div>';
                    }
                  } else {
                    cardsHtml = '<div style="text-align:center;padding:32px 16px;color:#64748B;">'
                      + '<div style="font-size:30px;color:#CBD5E1;margin-bottom:8px;"><i class="fas fa-award"></i></div>'
                      + '<div style="font-size:14px;font-weight:800;color:#0F172A;">Hələlik qiymət qeydə alınmayıb</div>'
                      + '<div style="font-size:12px;margin-top:3px;">Müəllimlər qiymət daxil etdikdə burada görünəcək</div>'
                      + '</div>';
                  }

                  var prevHtmlOverflow = document.documentElement.style.overflow;
                  var prevBodyOverflow = document.body.style.overflow;
                  document.documentElement.style.overflow = 'hidden';
                  document.body.style.overflow = 'hidden';
                  var closeGpaModal = function() {
                    document.documentElement.style.overflow = prevHtmlOverflow;
                    document.body.style.overflow = prevBodyOverflow;
                    if (bd.parentNode) bd.parentNode.removeChild(bd);
                  };

                  var bd = document.createElement('div');
                  bd.id = 'idrak-gpa-modal-backdrop';
                  bd.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(2,6,23,0.75);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);display:flex;align-items:flex-end;justify-content:center;overscroll-behavior:contain;';
                  bd.innerHTML =
                    '<div style="width:100%;max-height:85vh;max-height:85dvh;background:#F4F7FC;border-radius:28px 28px 0 0;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 -16px 48px rgba(0,0,0,0.4);">'
                    + '<div style="flex-shrink:0;background:linear-gradient(180deg,#081028 0%,#10204A 100%);padding:12px 18px 18px;color:#FFFFFF;">'
                    +   '<div style="width:42px;height:4px;border-radius:999px;background:rgba(255,255,255,0.22);margin:0 auto 12px;"></div>'
                    +   '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">'
                    +     '<div>'
                    +       '<div style="font-size:17px;font-weight:800;color:#FFFFFF;">Akademik Qiymətlər</div>'
                    +       '<div style="font-size:12px;color:#94A3B8;font-weight:600;margin-top:2px;">' + esc(childName) + ' • ' + lastGradeItems.length + ' fənn</div>'
                    +     '</div>'
                    +     '<div style="display:flex;align-items:center;gap:8px;">'
                    +       '<span style="background:rgba(253,224,71,0.16);border:1px solid rgba(253,224,71,0.4);color:#FDE68A;font-size:12.5px;font-weight:800;padding:5px 11px;border-radius:999px;">GPA ' + esc(lastGpaScore) + '</span>'
                    +       '<button type="button" id="ip-gpa-close" style="width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,0.16);background:rgba(255,255,255,0.08);color:#FFFFFF;font-size:16px;font-weight:700;">✕</button>'
                    +     '</div>'
                    +   '</div>'
                    + '</div>'
                    + '<div class="idrak-modal-scroll-body">' + cardsHtml + '</div>'
                    + '</div>';
                  bd.addEventListener('click', function(ev) {
                    if (ev.target === bd || (ev.target && (ev.target.id === 'ip-gpa-close' || (ev.target.closest && ev.target.closest('#ip-gpa-close'))))) {
                      closeGpaModal();
                    }
                  });
                  document.body.appendChild(bd);
                };

                var openAttendanceModal = function(child) {
                  var existing = document.getElementById('idrak-att-modal-backdrop');
                  if (existing && existing.parentNode) existing.parentNode.removeChild(existing);

                  // Collect live excuse buttons for this child from the Parent Dashboard DOM
                  var excuseBtns = document.querySelectorAll('button[data-student-id="' + child.id + '"]');
                  var excuseItems = [];
                  excuseBtns.forEach(function(eb) {
                    var rowEl = eb.closest('tr, .list-group-item, .card-body > div, .d-flex') || eb.parentElement;
                    var rTxt = rowEl ? (rowEl.textContent || '').replace(/\\s+/g, ' ').trim() : '';
                    var dateM = rTxt.match(/\\d{2}\\.\\d{2}\\.\\d{4}/);
                    excuseItems.push({
                      date: dateM ? dateM[0] : 'Qeydə alınıb',
                      desc: rTxt.replace(/üzrlü.*/i, '').slice(0, 90) || 'Dərsdə iştirak edilməyib',
                      btn: eb
                    });
                  });

                  var attListHtml = '';
                  if (excuseItems.length > 0) {
                    attListHtml += '<div style="font-size:11px;font-weight:800;color:#DC2626;text-transform:uppercase;letter-spacing:0.5px;margin:0 0 8px 2px;">İzahat gözləyən qayıblar (' + excuseItems.length + ')</div>';
                    excuseItems.forEach(function(ex, idx) {
                      attListHtml +=
                        '<div style="background:#FFFFFF;border:1px solid rgba(239,68,68,0.22);border-left:4px solid #EF4444;border-radius:16px;padding:12px 14px;margin-bottom:9px;display:flex;align-items:center;justify-content:space-between;gap:10px;">'
                        + '<div style="min-width:0;flex:1;">'
                        +   '<div style="font-size:13px;font-weight:800;color:#0F172A;">' + esc(ex.date) + '</div>'
                        +   '<div style="font-size:11.5px;color:#64748B;margin-top:2px;">' + esc(ex.desc) + '</div>'
                        + '</div>'
                        + '<button type="button" data-att-ex-idx="' + idx + '" style="background:linear-gradient(135deg,#2563EB,#1D4ED8);color:#FFFFFF;border:none;border-radius:10px;padding:7px 11px;font-size:11.5px;font-weight:700;flex-shrink:0;">Üzrlü bildir</button>'
                        + '</div>';
                    });
                  }

                  if (lastAttRecords.length > 0) {
                    attListHtml += '<div style="font-size:11px;font-weight:800;color:#64748B;text-transform:uppercase;letter-spacing:0.5px;margin:10px 0 8px 2px;">Son davamiyyət qeydləri (' + lastAttRecords.length + ')</div>';
                    lastAttRecords.forEach(function(rec) {
                      attListHtml +=
                        '<div style="background:#FFFFFF;border:1px solid #EEF2F6;border-left:4px solid #F59E0B;border-radius:16px;padding:11px 13px;margin-bottom:8px;">'
                        + '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;">'
                        +   '<span style="font-size:13px;font-weight:800;color:#0F172A;">' + esc(rec.subject || 'Davamiyyət') + '</span>'
                        +   '<span style="font-size:11px;font-weight:700;color:#64748B;">' + esc(rec.date) + '</span>'
                        + '</div>'
                        + '<div style="font-size:12px;color:#475569;line-height:1.4;">' + esc(rec.text) + '</div>'
                        + '</div>';
                    });
                  }

                  if (!attListHtml) {
                    attListHtml = '<div style="background:#FFFFFF;border:1px solid rgba(16,185,129,0.22);border-radius:18px;padding:28px 18px;text-align:center;">'
                      + '<div style="width:52px;height:52px;border-radius:16px;background:rgba(16,185,129,0.14);color:#059669;display:inline-flex;align-items:center;justify-content:center;font-size:24px;margin-bottom:10px;"><i class="fas fa-check-circle"></i></div>'
                      + '<div style="font-size:15px;font-weight:800;color:#0F172A;">Əla Davamiyyət!</div>'
                      + '<div style="font-size:12.5px;color:#64748B;margin-top:4px;">' + esc(child.name) + ' üçün izahat gözləyən heç bir qayıb qeydə alınmayıb.</div>'
                      + '</div>';
                  }

                  var prevHtmlOverflowA = document.documentElement.style.overflow;
                  var prevBodyOverflowA = document.body.style.overflow;
                  document.documentElement.style.overflow = 'hidden';
                  document.body.style.overflow = 'hidden';
                  var closeAttModal = function() {
                    document.documentElement.style.overflow = prevHtmlOverflowA;
                    document.body.style.overflow = prevBodyOverflowA;
                    if (bd.parentNode) bd.parentNode.removeChild(bd);
                  };

                  var bd = document.createElement('div');
                  bd.id = 'idrak-att-modal-backdrop';
                  bd.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(2,6,23,0.75);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);display:flex;align-items:flex-end;justify-content:center;overscroll-behavior:contain;';
                  bd.innerHTML =
                    '<div style="width:100%;max-height:85vh;max-height:85dvh;background:#F4F7FC;border-radius:28px 28px 0 0;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 -16px 48px rgba(0,0,0,0.4);">'
                    + '<div style="flex-shrink:0;background:linear-gradient(180deg,#081028 0%,#10204A 100%);padding:12px 18px 18px;color:#FFFFFF;">'
                    +   '<div style="width:42px;height:4px;border-radius:999px;background:rgba(255,255,255,0.22);margin:0 auto 12px;"></div>'
                    +   '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">'
                    +     '<div>'
                    +       '<div style="font-size:17px;font-weight:800;color:#FFFFFF;">Davamiyyət Hesabatı</div>'
                    +       '<div style="font-size:12px;color:#94A3B8;font-weight:600;margin-top:2px;">' + esc(child.name) + '</div>'
                    +     '</div>'
                    +     '<div style="display:flex;align-items:center;gap:8px;">'
                    +       '<span style="background:' + (excuseItems.length > 0 ? 'rgba(239,68,68,0.22)' : 'rgba(16,185,129,0.2)') + ';color:' + (excuseItems.length > 0 ? '#FCA5A5' : '#6EE7B7') + ';font-size:12px;font-weight:800;padding:5px 11px;border-radius:999px;">' + (excuseItems.length > 0 ? (excuseItems.length + ' Qayıb') : '100% İştirak') + '</span>'
                    +       '<button type="button" id="ip-att-close" style="width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,0.16);background:rgba(255,255,255,0.08);color:#FFFFFF;font-size:16px;font-weight:700;">✕</button>'
                    +     '</div>'
                    +   '</div>'
                    + '</div>'
                    + '<div class="idrak-modal-scroll-body">'
                    +   attListHtml
                    +   '<a href="' + esc(child.notesUrl) + '" style="display:flex;align-items:center;justify-content:center;gap:6px;margin-top:12px;background:#FFFFFF;border:1px solid #CBD5E1;color:#0F172A;border-radius:13px;padding:11px;font-size:13px;font-weight:700;text-decoration:none;">Bütün Akademik Qeydlərə Bax <i class="fas fa-arrow-right" style="font-size:11px;"></i></a>'
                    + '</div>'
                    + '</div>';

                  bd.addEventListener('click', function(ev) {
                    if (ev.target === bd || (ev.target && (ev.target.id === 'ip-att-close' || (ev.target.closest && ev.target.closest('#ip-att-close'))))) {
                      closeAttModal();
                    }
                  });
                  document.body.appendChild(bd);

                  bd.querySelectorAll('[data-att-ex-idx]').forEach(function(btn) {
                    btn.addEventListener('click', function() {
                      var idx = parseInt(btn.getAttribute('data-att-ex-idx'), 10);
                      if (excuseItems[idx] && excuseItems[idx].btn) {
                        closeAttModal();
                        excuseItems[idx].btn.click();
                      }
                    });
                  });
                };

                var currentChild = activeChild;
                // D. Overdue Debt Popup on every app launch until paid -> rendered in native full-screen Modal above Header & Tab Bar
                try {
                  var ackShownKey = 'idrak_overdue_ack_shown_v1';
                  var alreadyShownThisLaunch = false;
                  try { alreadyShownThisLaunch = sessionStorage.getItem(ackShownKey) === '1'; } catch (se) {}
                  if (!alreadyShownThisLaunch) {
                    fetch(window.location.origin + '/panel/parent/overdue-debt-status', {
                      credentials: 'same-origin',
                      headers: { 'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json' }
                    }).then(function(r) { return r.ok ? r.json() : null; }).then(function(d) {
                      if (!d || !d.has_overdue || !(d.total_overdue > 0)) return;
                      post({ type: 'SHOW_OVERDUE_DEBT_MODAL', payload: d });
                    }).catch(function() {});
                  }
                } catch (debtErr) {}
                var loadChildData = function(child) {
                  if (!child) return;
                  currentChild = child;
                  try { sessionStorage.setItem('idrak_parent_child_id', child.id); } catch (se) {}
                  post({ type: 'PARENT_CHILD_CHANGED', childId: String(child.id), childName: String(child.name || '') });

                  // Ensure Tapşırıqlar URL is ALWAYS a valid absolute URL
                  var safeAssignUrl = (child.assignmentsUrl && child.assignmentsUrl.indexOf('/assignments') !== -1)
                    ? child.assignmentsUrl
                    : (window.location.origin + '/panel/academic/operations/assignments?student_id_filter=' + encodeURIComponent(child.id));

                  var pills = hub.querySelectorAll('.ip-child-pill');
                  for (var p = 0; p < pills.length; p++) {
                    pills[p].classList.toggle('active', pills[p].getAttribute('data-child-id') === child.id);
                  }
                  var setHref = function(id, href) { var el = document.getElementById(id); if (el) el.href = href; };
                  setHref('ip-st-assign', safeAssignUrl);
                  setHref('ip-st-lessons', child.scheduleUrl);
                  setHref('ip-tile-assign', safeAssignUrl);
                  setHref('ip-cs-lessons-row', child.scheduleUrl);
                  setHref('ip-cs-assign-row', safeAssignUrl);
                  setHref('ip-cs-clubs-row', child.clubsUrl);

                  // Direct click handlers for Tapşırıqlar so it ALWAYS navigates instantaneously
                  ['ip-st-assign', 'ip-tile-assign', 'ip-cs-assign-row'].forEach(function(aid) {
                    var aEl = document.getElementById(aid);
                    if (aEl) {
                      aEl.onclick = function(ev) {
                        ev.preventDefault();
                        window.location.href = safeAssignUrl;
                      };
                    }
                  });

                  var csNameEl = document.getElementById('ip-cs-name');
                  if (csNameEl) csNameEl.textContent = child.name;

                  var gpaValEl = document.getElementById('ip-gpa-val');
                  var attValEl = document.getElementById('ip-att-val');
                  var assignValEl = document.getElementById('ip-assign-val');
                  var assignSubEl = document.getElementById('ip-cs-assign-sub');
                  var lessonsCntEl = document.getElementById('ip-lessons-cnt');
                  var csLessonsNumEl = document.getElementById('ip-cs-lessons-num');
                  var csFirstLessonEl = document.getElementById('ip-cs-first-lesson');
                  var lessonsEl = document.getElementById('ip-lessons-list');
                  var warnEl = document.getElementById('ip-low-grade-warn');

                  if (gpaValEl) gpaValEl.textContent = '...';
                  if (attValEl) { attValEl.textContent = '...'; attValEl.style.color = '#0F172A'; }
                  if (assignValEl) { assignValEl.textContent = '...'; assignValEl.style.color = '#0F172A'; }
                  if (assignSubEl) assignSubEl.textContent = 'Yüklənir...';
                  if (lessonsCntEl) lessonsCntEl.textContent = '...';
                  if (csLessonsNumEl) csLessonsNumEl.textContent = '...';
                  if (csFirstLessonEl) csFirstLessonEl.textContent = 'Yüklənir...';
                  if (lessonsEl) lessonsEl.innerHTML = '';
                  if (warnEl) warnEl.style.setProperty('display', 'none', 'important');
                  lastGradeHtml = '';
                  lastGradeItems = [];
                  lastGpaScore = '—';
                  lastAttRecords = [];
                  var hasOfficialGpa = false;
                  var fallbackAssignAvg = null;

                  var bindGrades = function(id) {
                    var el = document.getElementById(id);
                    if (el) el.onclick = function() { openGradeModal(child.name); };
                  };
                  bindGrades('ip-st-gpa');
                  bindGrades('ip-tile-grades');
                  if (warnEl) warnEl.onclick = function() { openGradeModal(child.name); };

                  var bindAtt = function(id) {
                    var el = document.getElementById(id);
                    if (el) el.onclick = function() { openAttendanceModal(child); };
                  };
                  bindAtt('ip-st-att');
                  bindAtt('ip-tile-att');

                  // A. Fetch live GPA (0-100 scale matching student.blade.php) & Subject Grades
                  fetch(window.location.origin + '/panel/dashboard/grade-detail/' + encodeURIComponent(child.id), {
                    credentials: 'same-origin',
                    headers: { 'X-Requested-With': 'XMLHttpRequest' }
                  }).then(function(r) { return r.ok ? r.text() : ''; }).then(function(html) {
                    lastGradeHtml = html || '';
                    var tmp = document.createElement('div');
                    tmp.innerHTML = html || '';
                    var headCells = [];
                    tmp.querySelectorAll('thead th').forEach(function(th) {
                      headCells.push((th.textContent || '').replace(/\\s+/g, ' ').trim());
                    });
                    var rows = tmp.querySelectorAll('tbody tr');
                    var sum = 0, cnt = 0, lowCnt = 0;
                    var parsedItems = [];
                    for (var ri = 0; ri < rows.length; ri++) {
                      var tds = rows[ri].querySelectorAll('td');
                      if (tds.length >= 2) {
                        var subjEl = tds[0].querySelector('.fw-bold') || tds[0];
                        var subj = (subjEl.textContent || '').replace(/\\s+/g, ' ').trim();
                        var lastTd = tds[tds.length - 1];
                        var scoreText = (lastTd.textContent || '').replace(/\\s+/g, ' ').trim();
                        var num = parseFloat(scoreText.replace(',', '.').replace(/[^0-9.]/g, ''));
                        // Fallback: if final column is 0/empty, check KSQ Ortalama or BSQ badge
                        if ((isNaN(num) || num <= 0) && tds.length >= 3) {
                          var ksqTxt = (tds[1].textContent || '').replace(/\\s+/g, ' ');
                          var ksqM = ksqTxt.match(/Ortalama:\\s*([0-9]+(?:[.,][0-9]+)?)/i);
                          if (ksqM) num = parseFloat(ksqM[1].replace(',', '.'));
                        }
                        var dets = [];
                        for (var di = 1; di < tds.length - 1; di++) {
                          var dv = (tds[di].textContent || '').replace(/\\s+/g, ' ').trim();
                          if (dv && dv !== '-' && dv !== '—') {
                            dets.push((headCells[di] ? (headCells[di] + ': ') : '') + dv);
                          }
                        }
                        if (subj) {
                          parsedItems.push({ subject: subj, score: num, scoreText: (!isNaN(num) && num > 0) ? String(Math.round(num)) : (scoreText || '—'), details: dets });
                        }
                        if (!isNaN(num) && num > 0) {
                          sum += num;
                          cnt++;
                          if (num < 61) lowCnt++;
                        }
                      }
                    }
                    lastGradeItems = parsedItems;
                    if (cnt > 0) {
                      hasOfficialGpa = true;
                      lastGpaScore = (sum / cnt).toFixed(1);
                    } else if (fallbackAssignAvg !== null) {
                      lastGpaScore = fallbackAssignAvg;
                    } else {
                      lastGpaScore = '—';
                    }
                    if (gpaValEl) {
                      gpaValEl.textContent = lastGpaScore;
                    }
                    if (warnEl && lowCnt > 0) {
                      warnEl.innerHTML = '<div class="ip-warn-head"><i class="fas fa-exclamation-triangle"></i> Xəbərdarlıq</div>'
                        + '<div class="ip-warn-body">' + lowCnt + ' fənn üzrə aşağı qiymət (&lt;61%) • Qiymətlərə bax ›</div>';
                      warnEl.style.setProperty('display', 'flex', 'important');
                    }
                  }).catch(function() {
                    if (gpaValEl) gpaValEl.textContent = fallbackAssignAvg !== null ? fallbackAssignAvg : '—';
                  });

                  // A2. Fetch real Assignments stats (Active/Overdue count + Assignment Avg fallback for GPA)
                  fetch(window.location.origin + '/panel/academic/operations/assignments/stats?student_id_filter=' + encodeURIComponent(child.id), {
                    credentials: 'same-origin',
                    headers: { 'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json' }
                  }).then(function(r) { return r.ok ? r.json() : null; }).then(function(res) {
                    var cards = (res && res.data && Array.isArray(res.data.cards)) ? res.data.cards : [];
                    var totalA = cards[0] ? (parseInt(cards[0].value, 10) || 0) : 0;
                    var submittedA = cards[1] ? (parseInt(cards[1].value, 10) || 0) : 0;
                    var pendingA = cards[2] ? (parseInt(cards[2].value, 10) || 0) : 0;
                    var overdueA = cards[3] ? (parseInt(cards[3].value, 10) || 0) : 0;
                    var avgRaw = cards[4] ? cards[4].value : null;
                    var activeTotal = pendingA + overdueA;

                    if (assignValEl) {
                      assignValEl.textContent = String(activeTotal);
                      assignValEl.style.color = overdueA > 0 ? '#DC2626' : (pendingA > 0 ? '#EA580C' : '#059669');
                    }
                    if (assignSubEl) {
                      if (totalA === 0) {
                        assignSubEl.textContent = 'Hazırda tapşırıq yoxdur';
                      } else if (activeTotal === 0) {
                        assignSubEl.textContent = 'Hamısı təhvil verilib (' + submittedA + '/' + totalA + ')';
                      } else {
                        var parts = [];
                        if (pendingA > 0) parts.push(pendingA + ' aktiv');
                        if (overdueA > 0) parts.push(overdueA + ' gecikən');
                        parts.push(totalA + ' cəmi');
                        assignSubEl.textContent = parts.join(' • ');
                      }
                    }

                    // If student has no KSQ/BSQ grades yet, show real assignment average if available
                    if (avgRaw !== null && avgRaw !== '-' && avgRaw !== '' && !isNaN(parseFloat(avgRaw)) && parseFloat(avgRaw) > 0) {
                      fallbackAssignAvg = parseFloat(avgRaw).toFixed(1);
                      if (!hasOfficialGpa) {
                        lastGpaScore = fallbackAssignAvg;
                        if (gpaValEl) gpaValEl.textContent = lastGpaScore;
                      }
                    }
                  }).catch(function() {
                    if (assignValEl) assignValEl.textContent = '0';
                    if (assignSubEl) assignSubEl.textContent = 'Bütün tapşırıqlara bax';
                  });

                  // B. Fetch live Attendance records & pending excuse count
                  var attNotesUrl = child.notesUrl + (child.notesUrl.indexOf('?') !== -1 ? '&' : '?') + 'type=attendance';
                  fetch(attNotesUrl, {
                    credentials: 'same-origin',
                    headers: { 'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json' }
                  }).then(function(r) { return r.ok ? r.json() : null; }).then(function(data) {
                    var pendingBtnCount = document.querySelectorAll('button[data-student-id="' + child.id + '"]').length;
                    if (data && data.html) {
                      var atmp = document.createElement('div');
                      atmp.innerHTML = data.html;
                      var recs = [];
                      atmp.querySelectorAll('.note-card-modern').forEach(function(nc) {
                        var dt = nc.querySelector('.fa-calendar-alt');
                        var dtTxt = dt && dt.parentElement ? (dt.parentElement.textContent || '').trim() : '';
                        var sbj = nc.querySelector('.fa-book-open');
                        var sbjTxt = sbj && sbj.parentElement ? (sbj.parentElement.textContent || '').trim() : 'Davamiyyət';
                        var bub = nc.querySelector('.note-bubble');
                        var bTxt = bub ? (bub.textContent || '').replace(/\\s+/g, ' ').trim() : '';
                        if (bTxt || dtTxt) recs.push({ date: dtTxt, subject: sbjTxt, text: bTxt });
                      });
                      lastAttRecords = recs;
                    }
                    if (attValEl) {
                      if (pendingBtnCount > 0) {
                        attValEl.textContent = pendingBtnCount + ' Qayıb';
                        attValEl.style.color = '#DC2626';
                      } else if (lastAttRecords.length > 0) {
                        attValEl.textContent = lastAttRecords.length + ' Qeyd';
                        attValEl.style.color = '#D97706';
                      } else {
                        attValEl.textContent = '100%';
                        attValEl.style.color = '#059669';
                      }
                    }
                  }).catch(function() {
                    if (attValEl) { attValEl.textContent = '100%'; attValEl.style.color = '#059669'; }
                  });

                  // C. Fetch Today's Lessons from scheduling/get-schedule-data
                  var nowForSched = new Date();
                  var yyyyS = nowForSched.getFullYear();
                  var mmS = String(nowForSched.getMonth() + 1).padStart(2, '0');
                  var ddS = String(nowForSched.getDate()).padStart(2, '0');
                  var todayIso = yyyyS + '-' + mmS + '-' + ddS;

                  var schedBase = child.scheduleUrl.split('?')[0];
                  while (schedBase.length > 1 && schedBase.charAt(schedBase.length - 1) === '/') schedBase = schedBase.slice(0, -1);
                  var schedDataUrl = schedBase + '/get-schedule-data?view_type=calendar&week_start=' + encodeURIComponent(todayIso) + '&student_id_filter=' + encodeURIComponent(child.id);
                  fetch(schedDataUrl, {
                    credentials: 'same-origin',
                    headers: { 'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json' }
                  }).then(function(r) { return r.ok ? r.json() : null; }).then(function(res) {
                    var evs = (res && res.data && Array.isArray(res.data.events)) ? res.data.events : (res && Array.isArray(res.events) ? res.events : []);

                    var todayLessons = [];
                    for (var ei = 0; ei < evs.length; ei++) {
                      var ev = evs[ei];
                      var startStr = String(ev.start || '');
                      if (startStr.indexOf(todayIso) === 0) {
                        var st = startStr.length >= 16 ? startStr.slice(11, 16) : '';
                        var endStr = String(ev.end || '');
                        var et = endStr.length >= 16 ? endStr.slice(11, 16) : '';
                        var ep = ev.extendedProps || {};
                        todayLessons.push({
                          start: st || '—',
                          end: et || '',
                          subject: ep.subject_name || ep.subject || ev.title || 'Dərs',
                          teacher: ep.teacher_name || ep.teacher || '',
                          room: ep.room_name || ep.room || ''
                        });
                      }
                    }
                    todayLessons.sort(function(a, b) { return a.start.localeCompare(b.start); });

                    if (lessonsCntEl) lessonsCntEl.textContent = String(todayLessons.length);
                    if (csLessonsNumEl) csLessonsNumEl.textContent = String(todayLessons.length);

                    if (csFirstLessonEl) {
                      if (todayLessons.length > 0) {
                        var first = todayLessons[0];
                        csFirstLessonEl.textContent = first.subject + (first.start ? (' (' + first.start + (first.end ? (' - ' + first.end) : '') + ')') : '');
                      } else {
                        csFirstLessonEl.textContent = 'Bu gün dərs yoxdur';
                      }
                    }

                    if (lessonsEl) {
                      if (todayLessons.length === 0) {
                        lessonsEl.style.setProperty('display', 'none', 'important');
                      } else {
                        lessonsEl.style.setProperty('display', 'flex', 'important');
                        lessonsEl.innerHTML = todayLessons.slice(0, 5).map(function(ls) {
                          var metaParts = [];
                          if (ls.teacher) metaParts.push(ls.teacher);
                          if (ls.room) metaParts.push('Otaq: ' + ls.room);
                          return '<a href="' + esc(child.scheduleUrl) + '" class="ip-lesson-item">'
                            + '<div class="ip-lesson-time"><div class="ip-lesson-start">' + esc(ls.start) + '</div>'
                            + (ls.end ? '<div class="ip-lesson-end">' + esc(ls.end) + '</div>' : '') + '</div>'
                            + '<div class="ip-lesson-info"><div class="ip-lesson-subj">' + esc(ls.subject) + '</div>'
                            + (metaParts.length ? '<div class="ip-lesson-meta">' + esc(metaParts.join(' • ')) + '</div>' : '') + '</div>'
                            + '<i class="fas fa-chevron-right ip-lesson-chev"></i>'
                            + '</a>';
                        }).join('');
                      }
                    }
                  }).catch(function() {
                    if (lessonsCntEl) lessonsCntEl.textContent = '0';
                    if (csLessonsNumEl) csLessonsNumEl.textContent = '0';
                    if (csFirstLessonEl) csFirstLessonEl.textContent = 'Cədvələ baxmaq üçün toxunun';
                  });
                };

                var refreshBtn = document.getElementById('ip-refresh-child');
                if (refreshBtn) {
                  refreshBtn.addEventListener('click', function() {
                    if (currentChild) loadChildData(currentChild);
                  });
                }

                var stripEl = document.getElementById('ip-child-strip');
                if (stripEl) {
                  stripEl.addEventListener('click', function(ev) {
                    var btn = ev.target && ev.target.closest ? ev.target.closest('.ip-child-pill') : null;
                    if (!btn) return;
                    var cid = btn.getAttribute('data-child-id');
                    if (cid && childrenMap[cid]) {
                      loadChildData(childrenMap[cid]);
                    }
                  });
                }

                if (activeChild) {
                  loadChildData(activeChild);
                }
              }
            }

            // =================================================================
            // 2026 CLEAN STAFF / ADMISSIONS HOME SHORTCUTS (ZERO DUPLICATION)
            // Never adds a second dark card or duplicates existing SÜRƏTLİ KEÇİDLƏR
            // =================================================================
            if (!isStudentDash && !isParentDash && !document.getElementById('idrak-staff-mobile-hub')) {
              var stfContainer = document.querySelector('.dashboard-page > .container-fluid') || document.querySelector('.page-content > .container-fluid');
              if (stfContainer) {
                var escS = function(s) {
                  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
                };

                var roleLow = String((typeof roleEl !== 'undefined' && roleEl ? roleEl.textContent : '') || '').toLowerCase();
                var isAdmissionsDash = roleLow.indexOf('qəbul') !== -1 || roleLow.indexOf('qebul') !== -1 || roleLow.indexOf('valideynlərlə') !== -1 || roleLow.indexOf('valideynlerle') !== -1 || roleLow.indexOf('admission') !== -1;

                // Find if web dashboard ALREADY renders a "SÜRƏTLİ KEÇİDLƏR" section
                var existingQuickSection = null;
                var qHeadings = stfContainer.querySelectorAll('h1, h2, h3, h4, h5, h6, .fw-bold, .text-uppercase, div, span');
                for (var qh = 0; qh < qHeadings.length; qh++) {
                  var qTxt = (qHeadings[qh].textContent || '').replace(/\\s+/g, ' ').trim().toLowerCase();
                  if (qTxt === 'sürətli keçidlər:' || qTxt === 'sürətli keçidlər' || qTxt === 'suretli kecidler:' || qTxt === 'suretli kecidler') {
                    existingQuickSection = qHeadings[qh].closest('.row') || qHeadings[qh].closest('.mb-4, .mb-3, .card') || qHeadings[qh].parentElement;
                    break;
                  }
                }

                // Only inject our role-tailored grid if:
                // (a) Admissions role (replace generic web shortcuts in-place with Admissions-tailored ones), OR
                // (b) Web dashboard has NO shortcuts section at all
                if (isAdmissionsDash || !existingQuickSection) {
                  var sideAnchors = document.querySelectorAll('#side-menu a[href]');
                  var permittedLinks = [];
                  var seenUrls = {};
                  for (var sa = 0; sa < sideAnchors.length; sa++) {
                    var aEl = sideAnchors[sa];
                    var rawHref = aEl.getAttribute('href') || '';
                    if (!rawHref || rawHref === '#' || rawHref.indexOf('javascript:') === 0) continue;
                    var fullHref = aEl.href || rawHref;
                    var lowHref = fullHref.toLowerCase().replace(/\\/+$/, '');
                    if (lowHref.indexOf('/dashboard') !== -1 || lowHref.indexOf('/logout') !== -1 || lowHref.indexOf('/profile') !== -1) continue;
                    if (seenUrls[lowHref]) continue;
                    seenUrls[lowHref] = true;
                    var lblTxt = (aEl.textContent || '').replace(/\\s+/g, ' ').trim();
                    if (!lblTxt) continue;
                    permittedLinks.push({ url: fullHref, low: lowHref, label: lblTxt });
                  }

                  // Strictly unique catalog (key prevents duplicate "Şagird Qəbulu" + "Qəbul")
                  var staffCatalog = [
                    { key: 'admissions', match: '/academic/students/admissions', label: 'Şagird Qəbulu', ico: 'fa-user-plus', bg: '#ECFDF5', fg: '#059669' },
                    { key: 'students', match: '/academic/students', exclude: '/admissions', label: 'Şagirdlər', ico: 'fa-user-graduate', bg: '#EFF6FF', fg: '#2563EB' },
                    { key: 'parents', match: '/academic/parents', label: 'Valideynlər', ico: 'fa-users', bg: '#EEF2FF', fg: '#4F46E5' },
                    { key: 'invoices', match: '/finance/student-invoices', label: 'Müqavilələr', ico: 'fa-file-contract', bg: '#FFFBEB', fg: '#D97706' },
                    { key: 'payments', match: '/finance/student-payments', label: 'Ödənişlər', ico: 'fa-wallet', bg: '#F0FDFA', fg: '#0D9488' },
                    { key: 'schedule', match: '/academic/scheduling', label: 'Dərs Cədvəli', ico: 'fa-calendar-alt', bg: '#ECFEFF', fg: '#0891B2' },
                    { key: 'tickets', match: '/tickets', label: 'Müraciətlər', ico: 'fa-headset', bg: '#FFF1F2', fg: '#E11D48' },
                    { key: 'classes', match: '/academic/classes', label: 'Siniflər', ico: 'fa-chalkboard', bg: '#F0F9FF', fg: '#0284C7' },
                    { key: 'attendance', match: '/operations/attendance', label: 'E-Jurnal', ico: 'fa-clipboard-check', bg: '#EFF6FF', fg: '#1D4ED8' },
                    { key: 'assignments', match: '/operations/assignments', label: 'Tapşırıqlar', ico: 'fa-tasks', bg: '#F5F3FF', fg: '#7C3AED' },
                    { key: 'employees', match: '/employees', label: 'Əməkdaşlar', ico: 'fa-id-badge', bg: '#F1F5F9', fg: '#334155' },
                    { key: 'notes', match: '/academic/notes', label: 'Qeydlər', ico: 'fa-sticky-note', bg: '#FFF7ED', fg: '#EA580C' },
                    { key: 'library', match: '/academic/library/books', label: 'Kitabxana', ico: 'fa-book-open', bg: '#F5F3FF', fg: '#6D28D9' },
                    { key: 'clubs', match: '/academic/clubs', label: 'Dərnəklər', ico: 'fa-puzzle-piece', bg: '#FDF2F8', fg: '#DB2777' }
                  ];

                  var pickedShortcuts = [];
                  var pickedKeys = {};
                  var pickedUrls = {};
                  for (var sc = 0; sc < staffCatalog.length && pickedShortcuts.length < 6; sc++) {
                    var item = staffCatalog[sc];
                    if (pickedKeys[item.key]) continue;
                    for (var pl = 0; pl < permittedLinks.length; pl++) {
                      var lnk = permittedLinks[pl];
                      if (pickedUrls[lnk.low]) continue;
                      if (lnk.low.indexOf(item.match) !== -1 && (!item.exclude || lnk.low.indexOf(item.exclude) === -1)) {
                        pickedKeys[item.key] = true;
                        pickedUrls[lnk.low] = true;
                        pickedShortcuts.push({
                          url: lnk.url,
                          label: item.label,
                          ico: item.ico,
                          bg: item.bg,
                          fg: item.fg
                        });
                        break;
                      }
                    }
                  }

                  if (pickedShortcuts.length > 0) {
                    var dashPgForHub = document.querySelector('.dashboard-page');
                    if (dashPgForHub) dashPgForHub.classList.add('idrak-has-staff-hub');
                    if (existingQuickSection) {
                      existingQuickSection.style.setProperty('display', 'none', 'important');
                      existingQuickSection.classList.add('idrak-mobile-hidden');
                    }

                    var shortcutsHtml = pickedShortcuts.map(function(sc) {
                      return '<a href="' + escS(sc.url) + '" class="idrak-st-shortcut">'
                        + '<div class="idrak-st-shortcut-ico" style="background:' + sc.bg + ' !important;color:' + sc.fg + ' !important;">'
                        + '<i class="fas ' + sc.ico + '"></i></div>'
                        + '<div class="idrak-st-shortcut-lbl">' + escS(sc.label) + '</div>'
                        + '</a>';
                    }).join('');

                    var staffHub = document.createElement('div');
                    staffHub.id = 'idrak-staff-mobile-hub';
                    staffHub.innerHTML = ''
                      + '<div class="idrak-staff-sec-title"><span>Sürətli keçidlər</span></div>'
                      + '<div class="idrak-st-shortcuts">' + shortcutsHtml + '</div>';

                    stfContainer.insertBefore(staffHub, stfContainer.firstChild);
                  }
                }
              }
            }
          } catch (de) {}
        }

        // 6c. Report scroll position cleanly for collapsible native hero header
        if (!window.__idrakScrollBound) {
          window.__idrakScrollBound = true;
          var scrollTicking = false;
          var lastSentY = -1;
          window.addEventListener('scroll', function() {
            if (scrollTicking) return;
            scrollTicking = true;
            window.requestAnimationFrame(function() {
              scrollTicking = false;
              var y = Math.max(0, Math.round(window.scrollY || document.documentElement.scrollTop || 0));
              if (Math.abs(y - lastSentY) >= 1 || y === 0) {
                lastSentY = y;
                post({ type: 'SCROLL_Y', y: y });
              }
            });
          }, { passive: true });
        }

        // 6d. Build Native-App Profile Screen (#idrak-profile-native-shell)
        if (document.getElementById('profile-tabs') && !document.getElementById('idrak-profile-native-shell')) {
          try {
            var profPc = document.querySelector('.page-content');
            var profContainer = profPc ? profPc.querySelector('.container-fluid') : null;
            if (profPc && profContainer) {
              profPc.classList.add('idrak-profile-page');

              var escP = function(s) {
                return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
              };

              var avImg = document.getElementById('avatar-preview');
              var avSrc = avImg ? (avImg.getAttribute('src') || '') : '';
              var hasRealPhoto = avSrc && avSrc.indexOf('data:image/svg') !== 0;
              var avInput = document.getElementById('avatar-input');
              var avCardEl = document.getElementById('avatar-form') ? document.getElementById('avatar-form').closest('.card') : null;
              var pNameEl = avCardEl ? avCardEl.querySelector('h5') : null;
              var pName = pNameEl ? (pNameEl.textContent || '').replace(/\\s+/g, ' ').trim() : 'İstifadəçi';
              var nameParts = pName.split(/\\s+/).filter(Boolean);
              var initials = nameParts.length >= 2 ? (nameParts[0][0] + nameParts[1][0]).toUpperCase() : (nameParts[0] ? nameParts[0].slice(0, 2).toUpperCase() : 'İL');
              var roleBadges = avCardEl ? avCardEl.querySelectorAll('.badge') : [];
              var rolesText = [];
              for (var rb = 0; rb < roleBadges.length; rb++) {
                var rt = (roleBadges[rb].textContent || '').trim();
                if (rt) rolesText.push(rt);
              }

              // Extract personal info rows from table
              var infoRows = [];
              var emailSub = '';
              var codeChipVal = '';
              var trs = profContainer.querySelectorAll('table.table-borderless tbody tr');
              var iconStyles = [
                { ico: 'fa-user', bg: '#EFF6FF', fg: '#2563EB' },
                { ico: 'fa-envelope', bg: '#ECFDF5', fg: '#059669' },
                { ico: 'fa-phone-alt', bg: '#FFF7ED', fg: '#EA580C' },
                { ico: 'fa-hashtag', bg: '#F5F3FF', fg: '#7C3AED' },
                { ico: 'fa-id-card', bg: '#FEF2F2', fg: '#DC2626' }
              ];
              for (var rIdx = 0; rIdx < trs.length; rIdx++) {
                var th = trs[rIdx].querySelector('th');
                var td = trs[rIdx].querySelector('td');
                if (th && td) {
                  var kTxt = (th.textContent || '').replace(/\\s+/g, ' ').trim();
                  var vTxt = (td.textContent || '').replace(/\\s+/g, ' ').trim();
                  if (vTxt.indexOf('@') !== -1 && !emailSub) emailSub = vTxt;
                  if (vTxt.indexOf('#') === 0 && !codeChipVal) codeChipVal = vTxt;
                  var st = iconStyles[rIdx % iconStyles.length];
                  infoRows.push({
                    k: kTxt,
                    v: vTxt,
                    ico: st.ico,
                    bg: st.bg,
                    fg: st.fg
                  });
                }
              }

              // Flash alert if any (password updated / validation errors)
              var flashHtml = '';
              var alertOk = profContainer.querySelector('.alert-success');
              var alertErr = profContainer.querySelector('.alert-danger');
              if (alertOk) {
                flashHtml = '<div style="background:#ECFDF5;border:1px solid #A7F3D0;color:#065F46;border-radius:14px;padding:11px 13px;font-size:12.5px;font-weight:700;">'
                  + '<i class="fas fa-check-circle me-2"></i>' + escP(alertOk.textContent) + '</div>';
              } else if (alertErr) {
                flashHtml = '<div style="background:#FEF2F2;border:1px solid #FECACA;color:#991B1B;border-radius:14px;padding:11px 13px;font-size:12.5px;font-weight:700;">'
                  + '<i class="fas fa-exclamation-circle me-2"></i>' + escP(alertErr.textContent) + '</div>';
              }

              var passTabBtn = document.getElementById('password-tab');
              var invTabBtn = document.getElementById('inventories-tab');
              var hasInv = !!invTabBtn;
              var startTab = (passTabBtn && passTabBtn.classList.contains('active')) ? 'security' : 'info';

              var shell = document.createElement('div');
              shell.id = 'idrak-profile-native-shell';
              shell.innerHTML = flashHtml
                + '<div class="ipr-top-identity">'
                +   '<button type="button" class="ipr-avatar-btn" id="ipr-pick-photo-btn">'
                +     '<div class="ipr-avatar-inner">'
                +       (hasRealPhoto
                          ? '<img src="' + escP(avSrc) + '" class="ipr-avatar-img" id="ipr-avatar-clone" alt="avatar" />'
                          : '<span class="ipr-avatar-initials">' + escP(initials) + '</span>')
                +     '</div>'
                +     '<span class="ipr-avatar-cam"><i class="fas fa-camera"></i></span>'
                +   '</button>'
                +   '<div class="ipr-name">' + escP(pName) + '</div>'
                +   (emailSub ? '<div class="ipr-subline">' + escP(emailSub) + '</div>' : '')
                +   '<div class="ipr-badges">'
                +     (rolesText.length ? rolesText.map(function(r) {
                        return '<span class="ipr-role-chip"><i class="fas fa-shield-alt"></i> ' + escP(r) + '</span>';
                      }).join('') : '<span class="ipr-role-chip">İstifadəçi</span>')
                +     (codeChipVal ? '<span class="ipr-code-chip">' + escP(codeChipVal) + '</span>' : '')
                +   '</div>'
                + '</div>'
                + '<div class="ipr-segmented">'
                +   '<button type="button" class="ipr-seg-btn' + (startTab === 'info' ? ' active' : '') + '" data-ptab="info"><i class="fas fa-user"></i> Haqqımda</button>'
                +   '<button type="button" class="ipr-seg-btn' + (startTab === 'security' ? ' active' : '') + '" data-ptab="security"><i class="fas fa-lock"></i> Təhlükəsizlik</button>'
                +   (hasInv ? '<button type="button" class="ipr-seg-btn" data-ptab="inv"><i class="fas fa-boxes"></i> İnventar</button>' : '')
                + '</div>'
                + '<div id="ipr-pane-info" style="display:' + (startTab === 'info' ? 'flex' : 'none') + ';flex-direction:column;gap:12px;">'
                +   '<div class="ipr-group-label">Şəxsi Məlumatlar</div>'
                +   '<div class="ipr-group-card">'
                +     infoRows.map(function(row) {
                        return '<div class="ipr-info-row" data-copy="' + escP(row.v) + '">'
                          + '<div class="ipr-row-ico" style="background:' + row.bg + ';color:' + row.fg + ';"><i class="fas ' + row.ico + '"></i></div>'
                          + '<div class="ipr-row-body"><div class="ipr-row-k">' + escP(row.k) + '</div><div class="ipr-row-v">' + escP(row.v) + '</div></div>'
                          + '<i class="far fa-copy ipr-copy-ico"></i>'
                          + '</div>';
                      }).join('')
                +   '</div>'
                +   '<div class="ipr-lock-note"><i class="fas fa-lock" style="color:#64748B;"></i><span>Ad, e-poçt və FİN kod yalnız administrasiya tərəfindən yenilənə bilər.</span></div>'
                + '</div>'
                + '<div id="ipr-pane-security" style="display:' + (startTab === 'security' ? 'flex' : 'none') + ';flex-direction:column;gap:12px;">'
                +   '<div class="ipr-group-label">Şifrəni Yenilə</div>'
                +   '<div class="ipr-form-card" id="ipr-pass-mount"></div>'
                + '</div>'
                + (hasInv ? '<div id="ipr-pane-inv" style="display:none;flex-direction:column;gap:12px;"><div class="ipr-group-label">Təhkim Edilmiş İnventarlar</div><div class="ipr-form-card" id="ipr-inv-mount"></div></div>' : '')
                + '<a href="' + window.location.origin + '/panel/auth/logout" class="ipr-logout-row">'
                +   '<span style="display:flex;align-items:center;gap:10px;"><i class="fas fa-sign-out-alt"></i> Hesabdan Çıxış Et</span>'
                +   '<i class="fas fa-chevron-right" style="font-size:12px;opacity:0.65;"></i>'
                + '</a>';

              profContainer.insertBefore(shell, profContainer.firstChild);

              // Tap info row to copy value
              var copyRows = shell.querySelectorAll('.ipr-info-row[data-copy]');
              for (var cr = 0; cr < copyRows.length; cr++) {
                copyRows[cr].addEventListener('click', function() {
                  var val = this.getAttribute('data-copy') || '';
                  if (val && navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(val).catch(function() {});
                  }
                  if (window.toastr && window.toastr.success) {
                    window.toastr.success('Məlumat kopyalandı', val);
                  }
                });
              }

              // Move live #password-form and #inventories-panel into shell so CSRF & JS work 100%
              var passForm = document.getElementById('password-form');
              var passMount = document.getElementById('ipr-pass-mount');
              if (passForm && passMount) {
                passMount.appendChild(passForm);
              }
              if (hasInv) {
                var invPanel = document.getElementById('inventories-panel');
                var invMount = document.getElementById('ipr-inv-mount');
                if (invPanel && invMount) {
                  invPanel.classList.add('show', 'active');
                  invMount.appendChild(invPanel);
                }
              }

              // Wire photo picker buttons to real #avatar-input
              var triggerPhoto = function() { if (avInput) avInput.click(); };
              var b1 = document.getElementById('ipr-pick-photo-btn');
              var b2 = document.getElementById('ipr-pick-photo-pill');
              if (b1) b1.addEventListener('click', triggerPhoto);
              if (b2) b2.addEventListener('click', triggerPhoto);

              // Wire segmented tabs
              var segBtns = shell.querySelectorAll('.ipr-seg-btn');
              for (var sb = 0; sb < segBtns.length; sb++) {
                segBtns[sb].addEventListener('click', function() {
                  var t = this.getAttribute('data-ptab');
                  for (var j = 0; j < segBtns.length; j++) {
                    segBtns[j].classList.toggle('active', segBtns[j] === this);
                  }
                  var pInfo = document.getElementById('ipr-pane-info');
                  var pSec = document.getElementById('ipr-pane-security');
                  var pInv = document.getElementById('ipr-pane-inv');
                  if (pInfo) pInfo.style.display = t === 'info' ? 'flex' : 'none';
                  if (pSec) pSec.style.display = t === 'security' ? 'flex' : 'none';
                  if (pInv) pInv.style.display = t === 'inv' ? 'flex' : 'none';
                });
              }
            }
          } catch (pe) {}
        }

        // 6e. Route-Matched Mobile Module JS (lightweight per-page injection)
        ${matched.js}

    // Reveal page smoothly ONLY after all mobile module cards have replaced desktop tables (zero 0.2s flash!)
    // Zero-Flash Reveal: wait for injected module CSS + DOM shell transforms to paint before revealing body
    try {
      var revealMobileReady = function() {
        document.documentElement.classList.add('idrak-v2-ready');
        try {
          if (window.ReactNativeWebView && window.ReactNativeWebView.postMessage) {
            window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'MOBILE_UI_READY' }));
          }
        } catch (me) {}
      };
      setTimeout(function() {
        if (typeof requestAnimationFrame === 'function') {
          requestAnimationFrame(function() {
            requestAnimationFrame(revealMobileReady);
          });
        } else {
          revealMobileReady();
        }
      }, 40);
    } catch (e) {
      document.documentElement.classList.add('idrak-v2-ready');
      try {
        if (window.ReactNativeWebView && window.ReactNativeWebView.postMessage) {
          window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'MOBILE_UI_READY' }));
        }
      } catch (me2) {}
    }

        // 6e. CRITICAL iOS WKWebView Modal Fix:
        // Hoist all Bootstrap .modal elements directly onto document.body so they NEVER get trapped
        // inside a stacking context behind .modal-backdrop (the "dark curtain blocking taps" bug on iOS).
        if (!window.__idrakModalHoistBound) {
          window.__idrakModalHoistBound = true;
          var hoistAllModals = function() {
            try {
              if (!document.body) return;
              var modals = document.querySelectorAll('.modal');
              for (var mi = 0; mi < modals.length; mi++) {
                var m = modals[mi];
                if (m && m.parentElement !== document.body) {
                  document.body.appendChild(m);
                }
                if (m) {
                  m.style.setProperty('z-index', '100020', 'important');
                  m.style.setProperty('pointer-events', 'auto', 'important');
                }
              }
              var backdrops = document.querySelectorAll('.modal-backdrop');
              for (var bi = 0; bi < backdrops.length; bi++) {
                backdrops[bi].style.setProperty('z-index', '100010', 'important');
                backdrops[bi].style.setProperty('pointer-events', 'none', 'important');
              }
            } catch (e) {}
          };
          hoistAllModals();
          setTimeout(hoistAllModals, 350);
          setTimeout(hoistAllModals, 1000);
          document.addEventListener('show.bs.modal', function(ev) {
            try {
              var m = ev && ev.target;
              if (m && document.body && m.parentElement !== document.body) {
                document.body.appendChild(m);
              }
            } catch (e) {}
            hoistAllModals();
            setTimeout(hoistAllModals, 60);
          }, true);
          document.addEventListener('shown.bs.modal', function() {
            hoistAllModals();
            setTimeout(hoistAllModals, 80);
          }, true);
          document.addEventListener('click', function(ev) {
            var t = ev.target && ev.target.closest ? ev.target.closest('#open-create-modal, .open_modal, [data-bs-toggle="modal"], .edit-record, .btn-edit') : null;
            if (t) {
              hoistAllModals();
              setTimeout(hoistAllModals, 120);
              setTimeout(hoistAllModals, 450);
            }
          }, true);
        }

        // 7. Intercept file downloads & keep internal target="_blank" portal links inside app
        if (!window.__idrakDownloadBound) {
          window.__idrakDownloadBound = true;
          document.addEventListener('click', function(ev) {
            var a = ev.target && ev.target.closest ? ev.target.closest('a') : null;
            if (!a) return;
            var href = a.getAttribute('href') || '';
            var hasDownload = a.hasAttribute('download');
            var isFile = /\\.(pdf|docx?|xlsx?|pptx?|zip|rar|png|jpe?g)(\\?|$)/i.test(href) || href.indexOf('/storage/') !== -1;
            var absUrl = a.href || href;
            if (hasDownload || (isFile && a.target === '_blank')) {
              ev.preventDefault();
              post({
                type: 'DOWNLOAD_FILE',
                url: absUrl,
                filename: a.getAttribute('download') || absUrl.split('/').pop().split('?')[0] || 'fayl'
              });
              return;
            }
            if (a.target === '_blank' && absUrl.indexOf('idrak.edu.az') !== -1 && href.indexOf('javascript:') !== 0 && href !== '#') {
              ev.preventDefault();
              window.location.href = absUrl;
            }
          }, true);
        }
      } catch (e) {}
    })();
    true;
  `;
}

export function buildAutoLoginScript(loginType: 'fin' | 'email', loginValue: string, password: string): string {
  return `
    (function() {
      try {
        var form = document.getElementById('gopanelAuthFrom');
        if (!form) return;
        var radio = document.getElementById(${JSON.stringify(loginType === 'email' ? 'login_type_email' : 'login_type_fin')});
        if (radio) {
          radio.checked = true;
          radio.dispatchEvent(new Event('change', { bubbles: true }));
        }
        var loginInput = document.getElementById('login_input');
        var passInput = document.getElementById('password');
        if (loginInput && passInput) {
          loginInput.value = ${JSON.stringify(loginValue)};
          passInput.value = ${JSON.stringify(password)};
          loginInput.dispatchEvent(new Event('input', { bubbles: true }));
          passInput.dispatchEvent(new Event('input', { bubbles: true }));
          form.submit();
        }
      } catch (e) {}
    })();
    true;
  `;
}

export function buildRoleSwitchScript(kind: 'role' | 'guard', value: string): string {
  return `
    (function() {
      try {
        var selector = ${JSON.stringify(
          kind === 'guard'
            ? 'form[action*="switch-guard"] input[name="target_guard"]'
            : 'form[action*="switch-role"] input[name="role"]'
        )};
        var inputs = document.querySelectorAll(selector);
        for (var i = 0; i < inputs.length; i++) {
          if (inputs[i].value === ${JSON.stringify(value)}) {
            var form = inputs[i].closest('form');
            if (form) { form.submit(); return; }
          }
        }
      } catch (e) {}
    })();
    true;
  `;
}
