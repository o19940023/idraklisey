/**
 * 2026-2027 FLAGSHIP MOBILE SCHEDULE & LESSON DETAILS MODULE
 * Covers:
 *   1. /panel/academic/scheduling & /panel/academic/schedules (Daily Timeline, Dark Curved Header, Filters)
 *   2. /panel/academic/schedules/:id/details (Dark Hero, Pill Tabs, E-Journal Cards, Topic, Exams, Activity, Assignments)
 * Works cleanly for ALL roles (Student, Parent, Teacher, Admin).
 */

export const SCHEDULE_MOBILE_CSS = `
  /* =========================================================
     1. DƏRS CƏDVƏLİ — 2026 FLAGSHIP MOBILE REDESIGN
     ========================================================= */
  html.idrak-schedule-route .page-content,
  html.idrak-schedule-route .main-content,
  html.idrak-schedule-route #scheduleContent,
  body.idrak-schedule-mobile,
  body.idrak-schedule-mobile .main-content,
  body.idrak-schedule-mobile .page-content,
  body.idrak-schedule-mobile #scheduleContent {
    padding: 0 !important;
    margin: 0 !important;
    background: #F4F7FC !important;
    overflow-x: hidden !important;
  }

  body.idrak-schedule-mobile #scheduleContent {
    padding-bottom: 96px !important;
  }

  body.idrak-schedule-mobile #scheduleContent > .container-fluid {
    padding: 0 !important;
    margin: 0 !important;
  }

  body.idrak-schedule-mobile .page-title-box,
  body.idrak-schedule-mobile #scheduleBottomPanel,
  body.idrak-schedule-mobile .vertical-menu,
  body.idrak-schedule-mobile .sidebar-overlay,
  body.idrak-schedule-mobile #sidebar-overlay,
  body.idrak-schedule-mobile .rightbar-overlay,
  body.idrak-schedule-mobile .modal-backdrop:not(.show),
  body.idrak-schedule-mobile.sidebar-enable::before,
  body.idrak-schedule-mobile.sidebar-enable::after {
    display: none !important;
    opacity: 0 !important;
    pointer-events: none !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
  }

  /* Collapse bulky desktop filters & view buttons behind clean mobile toggles */
  body.idrak-schedule-mobile #schedule-filters,
  body.idrak-schedule-mobile .card-body > .mb-3.no-print {
    display: none !important;
  }

  body.idrak-schedule-mobile.scm-filters-open #schedule-filters {
    display: flex !important;
    flex-wrap: wrap !important;
    background: #FFFFFF !important;
    border-radius: 20px !important;
    padding: 13px !important;
    margin: 0 12px 12px 12px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 6px 20px rgba(15, 23, 42, 0.05) !important;
  }

  body.idrak-schedule-mobile.scm-filters-open #schedule-filters .form-control,
  body.idrak-schedule-mobile.scm-filters-open #schedule-filters .form-select,
  body.idrak-schedule-mobile.scm-filters-open #schedule-filters .select2-container,
  body.idrak-schedule-mobile.scm-filters-open #schedule-filters .select2-selection--single {
    width: 100% !important;
    min-height: 40px !important;
    height: 40px !important;
    border-radius: 12px !important;
    font-size: 13px !important;
  }

  body.idrak-schedule-mobile.scm-views-open .card-body > .mb-3.no-print {
    display: block !important;
    background: #FFFFFF !important;
    border-radius: 20px !important;
    padding: 13px !important;
    margin: 0 12px 12px 12px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 6px 20px rgba(15, 23, 42, 0.05) !important;
  }

  /* Flatten outer desktop card wrapper */
  body.idrak-schedule-mobile #scheduleContent .card {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    overflow: visible !important;
    margin: 0 !important;
  }

  body.idrak-schedule-mobile #scheduleContent .card-body {
    padding: 0 !important;
  }

  /* Hide raw desktop table when Native Timeline Mode is active */
  body.idrak-schedule-mobile.scm-native-mode #view-container {
    display: none !important;
  }

  body.idrak-schedule-mobile:not(.scm-native-mode) #view-container {
    background: #FFFFFF !important;
    border-radius: 18px !important;
    padding: 10px !important;
    margin: 0 12px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 4px 14px rgba(15, 23, 42, 0.04) !important;
  }

  /* Seamless Deep Midnight Navy Curved Header (#081028 -> #10204A, ZERO GAP) */
  .scm-dark-header {
    background: linear-gradient(180deg, #081028 0%, #0C1838 62%, #10204A 100%) !important;
    background-color: #081028 !important;
    margin: 0 0 14px 0 !important;
    padding: 12px 14px 18px 14px !important;
    width: 100% !important;
    box-sizing: border-box !important;
    border-bottom-left-radius: 26px !important;
    border-bottom-right-radius: 26px !important;
    box-shadow: 0 12px 28px rgba(8, 16, 40, 0.24) !important;
    color: #FFFFFF !important;
  }

  .scm-body-wrap {
    padding: 0 12px !important;
  }

  .scm-week-bar {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
    background: rgba(255, 255, 255, 0.07) !important;
    border: 1px solid rgba(255, 255, 255, 0.12) !important;
    border-radius: 14px !important;
    padding: 8px 10px !important;
    margin-bottom: 12px !important;
  }

  .scm-week-center {
    flex: 1 !important;
    text-align: left !important;
    min-width: 0 !important;
    padding-left: 2px !important;
  }

  .scm-week-kicker {
    font-size: 9px !important;
    font-weight: 800 !important;
    letter-spacing: 0.9px !important;
    color: #60A5FA !important;
    text-transform: uppercase !important;
  }

  .scm-week-label {
    font-size: 13px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    margin-top: 1px !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .scm-icon-btn {
    height: 32px !important;
    padding: 0 10px !important;
    border-radius: 10px !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    background: rgba(255, 255, 255, 0.09) !important;
    color: #FFFFFF !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 5px !important;
    cursor: pointer !important;
    flex-shrink: 0 !important;
    transition: transform 0.12s ease, background 0.15s ease !important;
  }

  .scm-icon-btn:active {
    transform: scale(0.95) !important;
  }

  .scm-icon-btn.active {
    background: #2563EB !important;
    border-color: #60A5FA !important;
    color: #FFFFFF !important;
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.35) !important;
  }

  /* 5-Column Dark Glass Day Cards */
  .scm-days-grid {
    display: grid !important;
    grid-template-columns: repeat(5, minmax(0, 1fr)) !important;
    gap: 7px !important;
  }

  .scm-day-card {
    background: rgba(255, 255, 255, 0.07) !important;
    border: 1px solid rgba(255, 255, 255, 0.11) !important;
    border-radius: 16px !important;
    padding: 9px 4px 8px !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 3px !important;
    cursor: pointer !important;
    transition: transform 0.15s ease, background 0.2s ease !important;
    color: #FFFFFF !important;
  }

  .scm-day-card:active {
    transform: scale(0.95) !important;
  }

  .scm-day-card.active {
    background: linear-gradient(155deg, #2563EB 0%, #3B82F6 100%) !important;
    border-color: rgba(147, 197, 253, 0.65) !important;
    box-shadow: 0 8px 20px rgba(37, 99, 235, 0.45) !important;
  }

  .scm-day-wd {
    font-size: 9.5px !important;
    font-weight: 700 !important;
    color: rgba(148, 163, 184, 0.95) !important;
    text-transform: uppercase !important;
  }

  .scm-day-card.active .scm-day-wd {
    color: rgba(219, 234, 254, 0.95) !important;
  }

  .scm-day-num {
    font-size: 18px !important;
    font-weight: 800 !important;
    line-height: 1.1 !important;
    color: #FFFFFF !important;
  }

  .scm-day-cnt {
    font-size: 9px !important;
    font-weight: 700 !important;
    padding: 2px 6px !important;
    border-radius: 999px !important;
    background: rgba(255, 255, 255, 0.09) !important;
    color: rgba(226, 232, 240, 0.88) !important;
    margin-top: 2px !important;
  }

  .scm-day-card.active .scm-day-cnt {
    background: rgba(255, 255, 255, 0.22) !important;
    color: #FFFFFF !important;
  }

  /* Selected Day Summary Header */
  .scm-day-summary {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
    padding: 2px 2px 10px !important;
  }

  .scm-day-summary-left {
    display: flex !important;
    align-items: center !important;
    gap: 7px !important;
    font-size: 14px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
  }

  .scm-day-dot {
    width: 8px !important;
    height: 8px !important;
    border-radius: 50% !important;
    background: #10B981 !important;
  }

  .scm-count-pill {
    background: #FFFFFF !important;
    border: 1px solid #E2E8F0 !important;
    color: #475569 !important;
    font-size: 11px !important;
    font-weight: 700 !important;
    padding: 3px 9px !important;
    border-radius: 999px !important;
  }

  /* Premium Lesson Cards */
  .scm-timeline {
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
  }

  .scm-lesson-card {
    background: #FFFFFF !important;
    border-radius: 18px !important;
    border: 1px solid rgba(15, 23, 42, 0.055) !important;
    padding: 13px 14px 13px 16px !important;
    box-shadow: 0 4px 16px rgba(15, 23, 42, 0.045) !important;
    cursor: pointer !important;
    position: relative !important;
    overflow: hidden !important;
    transition: transform 0.14s ease !important;
  }

  .scm-lesson-card:active {
    transform: scale(0.985) !important;
  }

  .scm-accent-bar {
    position: absolute !important;
    left: 0 !important;
    top: 10px !important;
    bottom: 10px !important;
    width: 4px !important;
    border-radius: 0 4px 4px 0 !important;
    background: #2563EB !important;
  }

  .scm-lesson-top {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
    margin-bottom: 10px !important;
  }

  .scm-lesson-top-left {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
  }

  .scm-slot-pill {
    background: #EEF2FF !important;
    color: #3730A3 !important;
    font-size: 11px !important;
    font-weight: 800 !important;
    padding: 3px 9px !important;
    border-radius: 8px !important;
  }

  .scm-time-txt {
    font-size: 12px !important;
    font-weight: 600 !important;
    color: #64748B !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 4px !important;
  }

  .scm-room-pill {
    background: #F8FAFC !important;
    border: 1px solid #E2E8F0 !important;
    color: #334155 !important;
    font-size: 11px !important;
    font-weight: 700 !important;
    padding: 3px 9px !important;
    border-radius: 8px !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 4px !important;
  }

  .scm-lesson-main {
    display: flex !important;
    align-items: center !important;
    gap: 12px !important;
  }

  .scm-subject-ico {
    width: 42px !important;
    height: 42px !important;
    border-radius: 13px !important;
    background: #EFF6FF !important;
    color: #1D4ED8 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 17px !important;
    flex-shrink: 0 !important;
  }

  .scm-lesson-body {
    flex: 1 !important;
    min-width: 0 !important;
  }

  .scm-subject-name {
    font-size: 15px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.25 !important;
  }

  .scm-teacher-row {
    font-size: 12px !important;
    font-weight: 600 !important;
    color: #64748B !important;
    margin-top: 3px !important;
    display: flex !important;
    align-items: center !important;
    gap: 5px !important;
  }

  .scm-lesson-chev {
    color: #94A3B8 !important;
    font-size: 12px !important;
    flex-shrink: 0 !important;
  }

  .scm-break-row {
    display: flex !important;
    justify-content: center !important;
    margin: -2px 0 !important;
  }

  .scm-break-pill {
    background: #F1F5F9 !important;
    border: 1px solid #E2E8F0 !important;
    color: #64748B !important;
    font-size: 11px !important;
    font-weight: 700 !important;
    padding: 4px 12px !important;
    border-radius: 999px !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
  }

  .scm-empty-card {
    background: #FFFFFF !important;
    border-radius: 18px !important;
    border: 1px dashed #CBD5E1 !important;
    padding: 34px 20px !important;
    text-align: center !important;
  }

  /* =========================================================
     2. DƏRS DETALLARI (/panel/academic/lesson/:id/details)
     ========================================================= */
  html.idrak-lesson-details-route .page-content,
  html.idrak-lesson-details-route .main-content,
  html.idrak-lesson-details-route #pageContent,
  body.idrak-lesson-details-mobile,
  body.idrak-lesson-details-mobile .main-content,
  body.idrak-lesson-details-mobile .page-content,
  body.idrak-lesson-details-mobile #pageContent,
  body.idrak-lesson-details-mobile #pageContent > .page-content {
    padding: 0 !important;
    margin: 0 !important;
    background: #F4F7FC !important;
    overflow-x: hidden !important;
  }

  html.idrak-lesson-details-route #pageContent .container-fluid,
  body.idrak-lesson-details-mobile #pageContent .container-fluid {
    padding: 0 12px 96px 12px !important;
    margin: 0 !important;
  }

  /* Hide raw desktop title box & raw 4-column lesson info card */
  html.idrak-lesson-details-route .page-title-box,
  body.idrak-lesson-details-mobile .page-title-box,
  body.idrak-lesson-details-mobile .idrak-ld-orig-title-row,
  body.idrak-lesson-details-mobile .idrak-ld-orig-info-card {
    display: none !important;
  }

  /* Live Journal Summary Strip inside #journalTab */
  #ild-journal-summary {
    display: grid !important;
    grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
    gap: 6px !important;
    margin-bottom: 11px !important;
  }

  .ild-js-pill {
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    border-radius: 13px !important;
    padding: 8px 6px !important;
    text-align: center !important;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.03) !important;
  }

  .ild-js-num {
    font-size: 16px !important;
    font-weight: 900 !important;
    line-height: 1.1 !important;
    color: #0F172A !important;
  }

  .ild-js-lbl {
    font-size: 9.5px !important;
    font-weight: 700 !important;
    color: #64748B !important;
    margin-top: 2px !important;
    text-transform: uppercase !important;
  }

  /* Seamless Deep Midnight Navy Curved Lesson Hero */
  #idrak-ld-dark-hero {
    background: linear-gradient(180deg, #081028 0%, #0C1838 62%, #10204A 100%) !important;
    background-color: #081028 !important;
    margin: 0 0 14px 0 !important;
    padding: 12px 14px 18px 14px !important;
    width: 100% !important;
    box-sizing: border-box !important;
    border-bottom-left-radius: 26px !important;
    border-bottom-right-radius: 26px !important;
    box-shadow: 0 12px 28px rgba(8, 16, 40, 0.24) !important;
    color: #FFFFFF !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
  }

  .ild-top-row {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
  }

  .ild-pill-group {
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
    flex-wrap: wrap !important;
  }

  .ild-class-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    background: rgba(37, 99, 235, 0.28) !important;
    border: 1px solid rgba(96, 165, 250, 0.5) !important;
    color: #DBEAFE !important;
    border-radius: 999px !important;
    padding: 4px 10px !important;
    font-size: 11px !important;
    font-weight: 800 !important;
  }

  .ild-time-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    background: rgba(255, 255, 255, 0.1) !important;
    border: 1px solid rgba(255, 255, 255, 0.14) !important;
    color: #E2E8F0 !important;
    border-radius: 999px !important;
    padding: 4px 10px !important;
    font-size: 11px !important;
    font-weight: 700 !important;
  }

  .ild-del-btn {
    height: 30px !important;
    padding: 0 10px !important;
    border-radius: 10px !important;
    border: 1px solid rgba(248, 113, 113, 0.45) !important;
    background: rgba(239, 68, 68, 0.2) !important;
    color: #FCA5A5 !important;
    font-size: 11px !important;
    font-weight: 800 !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    cursor: pointer !important;
  }

  .ild-subject-title {
    font-size: 20px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    letter-spacing: -0.35px !important;
    line-height: 1.2 !important;
  }

  .ild-meta-grid {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 8px !important;
  }

  .ild-meta-tile {
    background: rgba(255, 255, 255, 0.08) !important;
    border: 1px solid rgba(255, 255, 255, 0.12) !important;
    border-radius: 14px !important;
    padding: 9px 10px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 6px !important;
  }

  .ild-meta-k {
    font-size: 9.5px !important;
    font-weight: 700 !important;
    color: rgba(203, 213, 225, 0.78) !important;
    text-transform: uppercase !important;
    letter-spacing: 0.35px !important;
  }

  .ild-meta-v {
    font-size: 12.5px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    margin-top: 2px !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .ild-edit-mini {
    width: 28px !important;
    height: 28px !important;
    border-radius: 9px !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    background: rgba(255, 255, 255, 0.1) !important;
    color: #93C5FD !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 11px !important;
    flex-shrink: 0 !important;
    cursor: pointer !important;
  }

  /* Scrollable Native iOS Pill Tabs */
  body.idrak-lesson-details-mobile ul.nav-tabs-custom {
    display: flex !important;
    flex-wrap: nowrap !important;
    overflow-x: auto !important;
    -webkit-overflow-scrolling: touch !important;
    gap: 6px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    background: #FFFFFF !important;
    padding: 6px !important;
    border-radius: 16px !important;
    box-shadow: 0 3px 12px rgba(15, 23, 42, 0.04) !important;
    margin: 0 0 12px 0 !important;
    scrollbar-width: none !important;
  }

  body.idrak-lesson-details-mobile ul.nav-tabs-custom::-webkit-scrollbar {
    display: none !important;
  }

  body.idrak-lesson-details-mobile ul.nav-tabs-custom .nav-item {
    flex: 0 0 auto !important;
    width: auto !important;
    max-width: none !important;
    overflow: visible !important;
    border: none !important;
    margin: 0 !important;
    padding: 0 !important;
  }

  body.idrak-lesson-details-mobile ul.nav-tabs-custom .nav-link {
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    width: auto !important;
    max-width: none !important;
    overflow: visible !important;
    text-overflow: clip !important;
    border: none !important;
    border-bottom: none !important;
    border-radius: 11px !important;
    padding: 8px 13px !important;
    font-size: 12px !important;
    font-weight: 800 !important;
    color: #475569 !important;
    background: transparent !important;
    white-space: nowrap !important;
    box-shadow: none !important;
  }

  body.idrak-lesson-details-mobile ul.nav-tabs-custom .nav-link::before,
  body.idrak-lesson-details-mobile ul.nav-tabs-custom .nav-link::after,
  body.idrak-lesson-details-mobile ul.nav-tabs-custom .nav-item::before,
  body.idrak-lesson-details-mobile ul.nav-tabs-custom .nav-item::after {
    display: none !important;
    content: none !important;
  }

  body.idrak-lesson-details-mobile ul.nav-tabs-custom .nav-link.active {
    background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%) !important;
    color: #FFFFFF !important;
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.28) !important;
  }

  body.idrak-lesson-details-mobile .tab-content {
    padding: 0 !important;
    background: transparent !important;
  }

  /* Alert pills inside Lesson Details */
  body.idrak-lesson-details-mobile .alert {
    border-radius: 14px !important;
    font-size: 12px !important;
    font-weight: 600 !important;
    padding: 10px 13px !important;
  }

  /* TAB 1: E-JOURNAL MOBILE CARDS (Zero-Breakage Pure CSS Card Layout over real form!) */
  body.idrak-lesson-details-mobile #journalTab .table-responsive {
    overflow: visible !important;
    border: none !important;
  }

  body.idrak-lesson-details-mobile #journalTab table.table {
    display: block !important;
    border: none !important;
    margin: 0 !important;
  }

  body.idrak-lesson-details-mobile #journalTab table.table thead {
    display: none !important;
  }

  body.idrak-lesson-details-mobile #journalTab table.table tbody {
    display: flex !important;
    flex-direction: column !important;
  }

  /* Main student row -> Top half of card */
  body.idrak-lesson-details-mobile #journalTab table.table tbody > tr:not(.details-row) {
    position: relative !important;
    display: grid !important;
    grid-template-columns: 1fr auto !important;
    gap: 10px 10px !important;
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    border-left: 3.5px solid #2563EB !important;
    border-bottom: none !important;
    border-radius: 18px 18px 0 0 !important;
    padding: 12px 13px 10px 14px !important;
    box-shadow: 0 3px 12px rgba(15, 23, 42, 0.035) !important;
    align-items: center !important;
  }

  body.idrak-lesson-details-mobile #journalTab table.table tbody > tr:not(.details-row) > td {
    border: none !important;
    padding: 0 !important;
    background: transparent !important;
    width: auto !important;
  }

  /* Cell 1: Student Name */
  body.idrak-lesson-details-mobile #journalTab table.table tbody > tr:not(.details-row) > td:nth-child(1) {
    grid-column: 1 / 2 !important;
    font-size: 14.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.25 !important;
  }

  /* Cell 3: Grade Input (placed right next to student name!) */
  body.idrak-lesson-details-mobile #journalTab table.table tbody > tr:not(.details-row) > td:nth-child(3) {
    grid-column: 2 / 3 !important;
    grid-row: 1 / 2 !important;
    width: 74px !important;
  }

  body.idrak-lesson-details-mobile #journalTab table.table tbody > tr:not(.details-row) > td:nth-child(3) input[type="number"] {
    height: 36px !important;
    width: 74px !important;
    border-radius: 11px !important;
    text-align: center !important;
    font-weight: 900 !important;
    font-size: 14px !important;
    border: 1.5px solid #CBD5E1 !important;
    background: #F8FAFC !important;
    color: #1D4ED8 !important;
    padding: 0 6px !important;
  }

  /* Cell 2: Attendance 3-Segment Pills (full width second row, side-by-side!) */
  body.idrak-lesson-details-mobile #journalTab table.table tbody > tr:not(.details-row) > td:nth-child(2) {
    grid-column: 1 / -1 !important;
    width: 100% !important;
  }

  body.idrak-lesson-details-mobile #journalTab .btn-group {
    display: grid !important;
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    gap: 6px !important;
    width: 100% !important;
  }

  body.idrak-lesson-details-mobile #journalTab .btn-group .btn {
    border-radius: 11px !important;
    font-size: 11.5px !important;
    font-weight: 800 !important;
    padding: 8px 4px !important;
    margin: 0 !important;
    border-width: 1.3px !important;
    white-space: nowrap !important;
    text-align: center !important;
    line-height: 1.15 !important;
  }

  /* Details row (Late minutes + Note) -> Attached bottom half of card */
  body.idrak-lesson-details-mobile #journalTab table.table tbody > tr.details-row {
    display: block !important;
    background: #F8FAFC !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    border-left: 3.5px solid #93C5FD !important;
    border-top: 1px dashed #E2E8F0 !important;
    border-radius: 0 0 18px 18px !important;
    margin-bottom: 11px !important;
    box-shadow: 0 4px 12px rgba(15, 23, 42, 0.03) !important;
  }

  body.idrak-lesson-details-mobile #journalTab table.table tbody > tr.details-row > td {
    display: block !important;
    border: none !important;
    background: transparent !important;
    padding: 9px 12px 11px 12px !important;
  }

  body.idrak-lesson-details-mobile #journalTab table.table tbody > tr.details-row textarea,
  body.idrak-lesson-details-mobile #journalTab table.table tbody > tr.details-row input {
    border-radius: 10px !important;
    font-size: 12.5px !important;
    border-color: #E2E8F0 !important;
  }

  /* Journal Save CTA */
  body.idrak-lesson-details-mobile #journalTab button[type="submit"] {
    width: 100% !important;
    min-height: 46px !important;
    border-radius: 14px !important;
    background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%) !important;
    border: none !important;
    font-size: 14px !important;
    font-weight: 800 !important;
    box-shadow: 0 6px 18px rgba(37, 99, 235, 0.3) !important;
  }

  /* TAB 2, 3, 4, 5: Cards, Accordions & Compact Tables */
  body.idrak-lesson-details-mobile .tab-pane .card {
    background: #FFFFFF !important;
    border-radius: 18px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 4px 14px rgba(15, 23, 42, 0.04) !important;
    overflow: hidden !important;
  }

  body.idrak-lesson-details-mobile .tab-pane .card-header {
    background: #FFFFFF !important;
    border-bottom: 1px solid #F1F5F9 !important;
    padding: 12px 14px !important;
  }

  body.idrak-lesson-details-mobile .tab-pane .card-body {
    padding: 13px 14px !important;
  }

  body.idrak-lesson-details-mobile .accordion-item {
    border-radius: 16px !important;
    border: 1px solid rgba(15, 23, 42, 0.07) !important;
    overflow: hidden !important;
    margin-bottom: 9px !important;
    background: #FFFFFF !important;
  }

  body.idrak-lesson-details-mobile .accordion-button {
    font-size: 13px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    padding: 12px 13px !important;
    background: #FFFFFF !important;
    box-shadow: none !important;
  }

  body.idrak-lesson-details-mobile #activityTab .table-responsive,
  body.idrak-lesson-details-mobile #examsTab .table-responsive {
    overflow-x: auto !important;
    -webkit-overflow-scrolling: touch !important;
    border-radius: 12px !important;
  }

  body.idrak-lesson-details-mobile #activityTab table,
  body.idrak-lesson-details-mobile #examsTab table {
    font-size: 12px !important;
    margin-bottom: 0 !important;
  }

  /* Modals on Schedule & Lesson Details -> Native Bottom Sheets */
  body.idrak-schedule-mobile .modal .modal-dialog,
  body.idrak-lesson-details-mobile .modal .modal-dialog {
    margin: 0 !important;
    position: fixed !important;
    left: 0 !important;
    right: 0 !important;
    bottom: 0 !important;
    max-width: 100vw !important;
    width: 100vw !important;
    transform: none !important;
  }

  body.idrak-schedule-mobile .modal .modal-content,
  body.idrak-lesson-details-mobile .modal .modal-content {
    border-radius: 26px 26px 0 0 !important;
    border: none !important;
    max-height: 88vh !important;
    overflow: hidden !important;
    background: #F4F7FC !important;
  }

  body.idrak-schedule-mobile .modal .modal-header,
  body.idrak-lesson-details-mobile .modal .modal-header {
    background: linear-gradient(180deg, #081028 0%, #10204A 100%) !important;
    color: #FFFFFF !important;
    padding: 15px 16px !important;
    border-bottom: none !important;
    border-radius: 26px 26px 0 0 !important;
  }

  body.idrak-schedule-mobile .modal .modal-header .modal-title,
  body.idrak-lesson-details-mobile .modal .modal-header .modal-title {
    color: #FFFFFF !important;
    font-size: 15.5px !important;
    font-weight: 800 !important;
  }

  body.idrak-schedule-mobile .modal .modal-header .btn-close,
  body.idrak-lesson-details-mobile .modal .modal-header .btn-close {
    filter: invert(1) grayscale(100%) brightness(200%) !important;
  }

  body.idrak-schedule-mobile .modal .modal-body,
  body.idrak-lesson-details-mobile .modal .modal-body {
    padding: 14px 14px 26px 14px !important;
    max-height: 75vh !important;
    overflow-y: auto !important;
    background: #F4F7FC !important;
  }
`;

export const SCHEDULE_MOBILE_JS = `
  (function initScheduleAndLessonDetailsMobile() {
    var path = window.location.pathname || '';
    var isLessonDetails =
      (path.indexOf('/academic/lesson/') !== -1 && path.indexOf('/details') !== -1) ||
      (path.indexOf('/academic/schedules/') !== -1 && path.indexOf('/details') !== -1) ||
      (!!document.getElementById('journalTab') && !!document.getElementById('topicTab'));
    var isSchedulePage = !isLessonDetails && (path.indexOf('/panel/academic/scheduling') !== -1 || path.indexOf('/panel/academic/schedules') !== -1);

    // =========================================================
    // A. DƏRS DETALLARI (/panel/academic/lesson/:id/details)
    // =========================================================
    if (isLessonDetails) {
      document.body.classList.add('idrak-lesson-details-mobile');
      if (document.documentElement) {
        document.documentElement.classList.add('idrak-schedule-route');
        document.documentElement.classList.add('idrak-lesson-details-route');
      }

      var pageContent = document.getElementById('pageContent') || document.querySelector('.page-content');
      if (pageContent && !document.getElementById('idrak-ld-dark-hero')) {
        var escL = function(s) {
          return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
        };

        var titleBox = pageContent.querySelector('.page-title-box');
        if (titleBox && titleBox.closest('.row')) {
          titleBox.closest('.row').classList.add('idrak-ld-orig-title-row');
        }
        var rawH4 = titleBox ? (titleBox.querySelector('h4')?.textContent || '').replace(/\\s+/g, ' ').trim() : '';
        var subjectTitle = rawH4.indexOf(':') !== -1 ? rawH4.split(':').slice(1).join(':').trim() : (rawH4 || 'Dərs Detalları');

        var origDeleteBtn = document.getElementById('delete-lesson-btn');
        var teacherSpan = document.getElementById('teacher-name-span');
        var roomSpan = document.getElementById('room-name-span');
        var changeTeacherBtn = document.getElementById('change-teacher-btn');
        var changeRoomBtn = document.getElementById('change-room-btn');

        var infoCard = teacherSpan && teacherSpan.closest ? teacherSpan.closest('.card') : null;
        if (infoCard) infoCard.classList.add('idrak-ld-orig-info-card');

        var classTxt = '';
        var dateTimeTxt = '';
        if (infoCard) {
          var cols = infoCard.querySelectorAll('.row > div');
          if (cols[0]) {
            var p0 = cols[0].textContent.replace(/\\s+/g, ' ').trim();
            classTxt = p0.indexOf(':') !== -1 ? p0.split(':').slice(1).join(':').trim() : p0;
          }
          if (cols[1]) {
            var p1 = cols[1].textContent.replace(/\\s+/g, ' ').trim();
            dateTimeTxt = p1.indexOf(':') !== -1 ? p1.split(':').slice(1).join(':').trim() : p1;
          }
        }

        var teacherTxt = teacherSpan ? (teacherSpan.textContent || '').replace(/\\s+/g, ' ').trim() : '—';
        var roomTxt = roomSpan ? (roomSpan.textContent || '').replace(/\\s+/g, ' ').trim() : '—';

        var hero = document.createElement('div');
        hero.id = 'idrak-ld-dark-hero';
        hero.innerHTML = ''
          + '<div class="ild-top-row">'
          + '  <div class="ild-pill-group">'
          + (classTxt ? '<span class="ild-class-pill"><i class="fas fa-chalkboard"></i>' + escL(classTxt) + '</span>' : '')
          + (dateTimeTxt ? '<span class="ild-time-pill"><i class="far fa-clock" style="color:#60A5FA;"></i>' + escL(dateTimeTxt) + '</span>' : '')
          + '  </div>'
          + (origDeleteBtn ? '<button type="button" class="ild-del-btn" id="ild-delete-proxy"><i class="fas fa-trash-alt"></i>Sil</button>' : '')
          + '</div>'
          + '<div class="ild-subject-title">' + escL(subjectTitle) + '</div>'
          + '<div class="ild-meta-grid">'
          + '  <div class="ild-meta-tile">'
          + '    <div style="min-width:0;flex:1;">'
          + '      <div class="ild-meta-k"><i class="fas fa-user-tie" style="color:#60A5FA;margin-right:4px;"></i>Müəllim</div>'
          + '      <div class="ild-meta-v" id="ild-hero-teacher">' + escL(teacherTxt || '—') + '</div>'
          + '    </div>'
          + (changeTeacherBtn ? '<button type="button" class="ild-edit-mini" id="ild-edit-teacher" title="Müəllimi dəyiş"><i class="fas fa-pen"></i></button>' : '')
          + '  </div>'
          + '  <div class="ild-meta-tile">'
          + '    <div style="min-width:0;flex:1;">'
          + '      <div class="ild-meta-k"><i class="fas fa-door-open" style="color:#34D399;margin-right:4px;"></i>Otaq</div>'
          + '      <div class="ild-meta-v" id="ild-hero-room">' + escL(roomTxt || '—') + '</div>'
          + '    </div>'
          + (changeRoomBtn ? '<button type="button" class="ild-edit-mini" id="ild-edit-room" title="Otağı dəyiş"><i class="fas fa-pen"></i></button>' : '')
          + '  </div>'
          + '</div>';

        pageContent.insertBefore(hero, pageContent.firstChild);

        var delProxy = document.getElementById('ild-delete-proxy');
        if (delProxy && origDeleteBtn) delProxy.addEventListener('click', function() { origDeleteBtn.click(); });
        var etProxy = document.getElementById('ild-edit-teacher');
        if (etProxy && changeTeacherBtn) etProxy.addEventListener('click', function() { changeTeacherBtn.click(); });
        var erProxy = document.getElementById('ild-edit-room');
        if (erProxy && changeRoomBtn) erProxy.addEventListener('click', function() { changeRoomBtn.click(); });

        // Live sync if Admin changes teacher or room via modal
        if (typeof MutationObserver !== 'undefined') {
          if (teacherSpan) {
            new MutationObserver(function() {
              var el = document.getElementById('ild-hero-teacher');
              if (el) el.textContent = (teacherSpan.textContent || '—').trim();
            }).observe(teacherSpan, { childList: true, characterData: true, subtree: true });
          }
          if (roomSpan) {
            new MutationObserver(function() {
              var el = document.getElementById('ild-hero-room');
              if (el) el.textContent = (roomSpan.textContent || '—').trim();
            }).observe(roomSpan, { childList: true, characterData: true, subtree: true });
          }
        }
      }

      // Add crisp icons to the 5 pill tabs once
      var tabIconMap = {
        '#journalTab': 'fas fa-clipboard-check',
        '#topicTab': 'fas fa-book-open',
        '#examsTab': 'fas fa-award',
        '#activityTab': 'fas fa-chart-line',
        '#assignmentTab': 'fas fa-tasks'
      };
      document.querySelectorAll('ul.nav-tabs-custom a.nav-link').forEach(function(a) {
        if (a.querySelector('i')) return;
        var h = a.getAttribute('href') || '';
        var ico = tabIconMap[h];
        if (ico) {
          a.innerHTML = '<i class="' + ico + '" style="margin-right:5px;font-size:11px;"></i>' + a.innerHTML;
        }
      });

      // Enhance AJAX-loaded #journalTab: add live 4-pill attendance summary + "Bal" placeholder (guard against MutationObserver self-trigger loop!)
      var jObs = null;
      var enhanceJournalTab = function() {
        var jTab = document.getElementById('journalTab');
        if (!jTab) return;
        var form = jTab.querySelector('form');
        var rows = jTab.querySelectorAll('tbody > tr:not(.details-row)');
        if (!form || !rows.length) return;

        // Build live counts
        var total = 0, present = 0, absent = 0, late = 0;
        rows.forEach(function(tr) {
          var radios = tr.querySelectorAll('input.attendance-radio');
          if (!radios.length) return;
          total++;
          var checked = tr.querySelector('input.attendance-radio:checked');
          var val = checked ? checked.value : 'present';
          if (val === 'absent') absent++;
          else if (val === 'late') late++;
          else present++;
        });
        if (total === 0) return;

        var sig = total + ':' + present + ':' + absent + ':' + late;
        var sumEl = document.getElementById('ild-journal-summary');
        if (sumEl && sumEl.getAttribute('data-sig') === sig) {
          return; // No change — avoid unnecessary DOM writes!
        }

        // Pause observer while we update our own summary DOM
        if (jObs) jObs.disconnect();
        try {
          jTab.querySelectorAll('input[name*="[grade]"]').forEach(function(inp) {
            if (!inp.getAttribute('placeholder')) inp.setAttribute('placeholder', 'Bal');
          });

          if (!sumEl) {
            sumEl = document.createElement('div');
            sumEl.id = 'ild-journal-summary';
            form.insertBefore(sumEl, form.firstChild);
          }
          sumEl.setAttribute('data-sig', sig);
          sumEl.innerHTML = ''
            + '<div class="ild-js-pill"><div class="ild-js-num">' + total + '</div><div class="ild-js-lbl">Şagird</div></div>'
            + '<div class="ild-js-pill"><div class="ild-js-num" style="color:#059669 !important;">' + present + '</div><div class="ild-js-lbl">İştirak</div></div>'
            + '<div class="ild-js-pill"><div class="ild-js-num" style="color:#DC2626 !important;">' + absent + '</div><div class="ild-js-lbl">Qayıb</div></div>'
            + '<div class="ild-js-pill"><div class="ild-js-num" style="color:#D97706 !important;">' + late + '</div><div class="ild-js-lbl">Gecikib</div></div>';

          if (!form.__ildBoundChange) {
            form.__ildBoundChange = true;
            form.addEventListener('change', function(ev) {
              if (ev.target && ev.target.classList && ev.target.classList.contains('attendance-radio')) {
                enhanceJournalTab();
              }
            });
          }
        } finally {
          if (jObs && jTab) jObs.observe(jTab, { childList: true });
        }
      };

      enhanceJournalTab();
      var jTabEl = document.getElementById('journalTab');
      if (jTabEl && typeof MutationObserver !== 'undefined' && !window.__ildJournalObs) {
        window.__ildJournalObs = true;
        jObs = new MutationObserver(function() { enhanceJournalTab(); });
        jObs.observe(jTabEl, { childList: true });
      }
      return;
    }

    // =========================================================
    // B. DƏRS CƏDVƏLİ (/panel/academic/scheduling)
    // =========================================================
    if (!isSchedulePage) return;

    document.body.classList.add('idrak-schedule-mobile');
    document.body.classList.add('scm-native-mode');
    if (document.documentElement) document.documentElement.classList.add('idrak-schedule-route');

    // Scheduling Blade runs $("#vertical-menu-btn").click() which triggers mobile sidebar-enable blur overlay!
    function clearSidebarOverlay() {
      document.body.classList.remove('sidebar-enable');
      document.body.classList.remove('vertical-collpsed');
    }
    clearSidebarOverlay();
    setTimeout(clearSidebarOverlay, 200);
    setTimeout(clearSidebarOverlay, 700);
    setTimeout(clearSidebarOverlay, 1500);

    var todayDow = new Date().getDay(); // 0=Sun, 1=Mon..6=Sat
    var activeDayIdx = (todayDow >= 1 && todayDow <= 5) ? (todayDow - 1) : 0;
    var showFullTable = false;
    var filtersOpen = false;
    var viewsOpen = false;
    var rebuildTimer = null;

    var ACCENT_COLORS = ['#2563EB', '#059669', '#D97706', '#7C3AED', '#DC2626', '#0284C7'];

    function extractLessonInfo(blk, slotLabel, timeDisplay) {
      var linkEl = (blk.tagName === 'A' ? blk : null) || blk.querySelector('a[href]') || blk.closest('a[href]');
      var href = linkEl ? (linkEl.getAttribute('href') || '') : '';
      var schedId = blk.getAttribute('data-schedule-id') || '';
      if (!href && schedId && window.ScheduleConfig && window.ScheduleConfig.routes && window.ScheduleConfig.routes.lesson_details) {
        href = window.ScheduleConfig.routes.lesson_details + '/' + schedId + '/details';
      }

      var subjEl = blk.querySelector('.lesson-subj-name, .lesson-subject, strong, b');
      var subj = (blk.getAttribute('data-subject') || (subjEl ? subjEl.textContent : '') || '').replace(/\\s+/g, ' ').trim();
      if (!subj) {
        var firstSpan = blk.querySelector('div > span:first-child');
        subj = (firstSpan ? firstSpan.textContent : blk.textContent).replace(/\\s+/g, ' ').trim();
      }

      var teacherIcon = blk.querySelector('i.fa-chalkboard-teacher, i.fa-user-tie');
      var teacher = (blk.getAttribute('data-teacher') || (blk.querySelector('.lesson-teacher') ? blk.querySelector('.lesson-teacher').textContent : '') || (teacherIcon && teacherIcon.parentElement ? teacherIcon.parentElement.textContent : '')).replace(/\\s+/g, ' ').trim();

      var roomEl = blk.querySelector('.room-pill, .lesson-room');
      var roomIcon = blk.querySelector('i.fa-door-open');
      var room = (blk.getAttribute('data-room') || (roomEl ? roomEl.textContent : '') || (roomIcon && roomIcon.parentElement ? roomIcon.parentElement.textContent : '')).replace(/\\s+/g, ' ').trim();

      var tagEl = blk.querySelector('.tag-pill, .badge');
      var cls = (blk.getAttribute('data-class') || (tagEl ? tagEl.textContent : '')).replace(/\\s+/g, ' ').trim();

      if (!subj || subj === '-' || subj === '—') return null;
      return {
        slot: slotLabel,
        time: timeDisplay,
        subject: subj,
        teacher: teacher,
        room: room,
        cls: cls,
        href: href,
        el: blk
      };
    }

    function parseTableSchedule() {
      var table = document.querySelector('#view-container table.table-schedule');
      if (!table) return null;

      var ths = table.querySelectorAll('thead th');
      var rows = table.querySelectorAll('tbody tr');
      if (ths.length < 2 || rows.length === 0) return null;

      var firstColHeader = (ths[1].textContent || '').replace(/\\s+/g, ' ').trim().toLowerCase();
      var colsAreSlots = /^\\d/.test(firstColHeader) || firstColHeader.includes('saat') || firstColHeader.includes('dərs');

      var days = [];

      if (colsAreSlots) {
        var slotHeaders = [];
        for (var c = 1; c < ths.length; c++) {
          var raw = ths[c].textContent.replace(/\\s+/g, ' ').trim();
          var times = raw.match(/(\\d{1,2}:\\d{2})/g);
          var slotTime = times ? times.join(' - ') : '';
          var slotName = raw.replace(/\\d{1,2}:\\d{2}/g, '').replace(/[-–]/g, '').replace(/\\s+/g, ' ').trim() || (c + '-ci saat');
          slotHeaders.push({ name: slotName, time: slotTime });
        }

        rows.forEach(function(tr) {
          var tds = tr.querySelectorAll('td, th');
          if (tds.length < 2) return;
          var dayLabel = tds[0].textContent.replace(/\\s+/g, ' ').trim();
          if (!dayLabel) return;
          var dayShort = dayLabel.split(' ').slice(0, 2).join(' ');
          var dayLessons = [];

          for (var col = 1; col < tds.length && (col - 1) < slotHeaders.length; col++) {
            var cell = tds[col];
            var sh = slotHeaders[col - 1];
            var blocks = cell.querySelectorAll('.lesson-block, .single-lesson-tbl, .split-row-cell');
            if (blocks.length === 0) {
              var plain = cell.textContent.replace(/\\s+/g, ' ').trim();
              if (plain && plain !== '-' && plain !== '—') {
                dayLessons.push({ slot: sh.name, time: sh.time, subject: plain, teacher: '', room: '', cls: '', el: cell });
              }
            } else {
              blocks.forEach(function(blk) {
                var info = extractLessonInfo(blk, sh.name, sh.time);
                if (info) dayLessons.push(info);
              });
            }
          }
          days.push({ label: dayLabel, short: dayShort, lessons: dayLessons });
        });
      } else {
        for (var c2 = 1; c2 < ths.length; c2++) {
          var label = ths[c2].textContent.replace(/\\s+/g, ' ').trim();
          days.push({ label: label, short: label.split(' ')[0].slice(0, 7), lessons: [] });
        }
        rows.forEach(function(tr, rIdx) {
          var tds = tr.querySelectorAll('td, th');
          if (tds.length < 2) return;
          var timeCellText = tds[0].textContent.replace(/\\s+/g, ' ').trim();
          var timeParts = timeCellText.match(/(\\d{1,2}:\\d{2})/g);
          var timeDisplay = timeParts ? timeParts.join(' - ') : timeCellText;

          for (var col = 1; col < tds.length && (col - 1) < days.length; col++) {
            var cell = tds[col];
            var blocks = cell.querySelectorAll('.lesson-block, .single-lesson-tbl, .split-row-cell');
            if (blocks.length === 0) {
              var plain = cell.textContent.replace(/\\s+/g, ' ').trim();
              if (plain && plain !== '-' && plain !== '—') {
                days[col - 1].lessons.push({ slot: (rIdx + 1) + '-ci saat', time: timeDisplay, subject: plain, teacher: '', room: '', cls: '', el: cell });
              }
            } else {
              blocks.forEach(function(blk) {
                var info = extractLessonInfo(blk, (rIdx + 1) + '-ci saat', timeDisplay);
                if (info) days[col - 1].lessons.push(info);
              });
            }
          }
        });
      }

      return days;
    }

    function renderScheduleUI() {
      var schedContent = document.getElementById('scheduleContent');
      var container = document.querySelector('#scheduleContent .container-fluid');
      if (!container) return;

      var root = document.getElementById('idrak-schedule-mobile-root');
      if (!root) {
        root = document.createElement('div');
        root.id = 'idrak-schedule-mobile-root';
        if (schedContent) {
          schedContent.insertBefore(root, schedContent.firstChild);
        } else {
          container.insertBefore(root, container.firstChild);
        }
      }

      var weekDisplay = document.getElementById('week_picker_display');
      var subText = weekDisplay && weekDisplay.value ? weekDisplay.value : 'Həftəlik Dərs Cədvəli';

      var parsedDays = parseTableSchedule();

      var isNativeAvailable = parsedDays && parsedDays.length > 0;
      if (!isNativeAvailable) {
        document.body.classList.remove('scm-native-mode');
      } else {
        document.body.classList.toggle('scm-native-mode', !showFullTable);
      }

      if (isNativeAvailable && activeDayIdx >= parsedDays.length) activeDayIdx = 0;

      var parseMin = function(tStr) {
        var m = (tStr || '').match(/(\\d{1,2}):(\\d{2})/);
        if (!m) return null;
        return parseInt(m[1], 10) * 60 + parseInt(m[2], 10);
      };
      var parseEndMin = function(tStr) {
        var ms = (tStr || '').match(/(\\d{1,2}):(\\d{2})/g);
        if (!ms || ms.length < 2) return null;
        var p = ms[1].split(':');
        return parseInt(p[0], 10) * 60 + parseInt(p[1], 10);
      };

      var daysGridHtml = '';
      if (isNativeAvailable) {
        daysGridHtml = '<div class="scm-days-grid">';
        parsedDays.slice(0, 5).forEach(function(d, idx) {
          var isAct = !showFullTable && idx === activeDayIdx;
          var parts = (d.short || '').split(/\\s+/);
          var wdLabel = (parts[0] || '').toUpperCase();
          var numMatch = (d.short || d.label || '').match(/(\\d{1,2})/);
          var dayNum = numMatch ? numMatch[1] : String(idx + 1);
          daysGridHtml +=
            '<button type="button" class="scm-day-card ' + (isAct ? 'active' : '') + '" data-didx="' + idx + '">' +
              '<span class="scm-day-wd">' + wdLabel + '</span>' +
              '<span class="scm-day-num">' + dayNum + '</span>' +
              '<span class="scm-day-cnt">' + d.lessons.length + ' dərs</span>' +
            '</button>';
        });
        daysGridHtml += '</div>';
      }

      var headerHtml =
        '<div class="scm-dark-header">' +
          '<div class="scm-week-bar">' +
            '<div class="scm-week-center">' +
              '<div class="scm-week-kicker">BU HƏFTƏ</div>' +
              '<div class="scm-week-label">' + subText + '</div>' +
            '</div>' +
            '<button type="button" class="scm-icon-btn ' + (filtersOpen ? 'active' : '') + '" id="scm-toggle-filters"><i class="fas fa-filter"></i> Filtr</button>' +
            '<button type="button" class="scm-icon-btn ' + (viewsOpen ? 'active' : '') + '" id="scm-toggle-views"><i class="fas fa-sliders-h"></i></button>' +
          '</div>' +
          daysGridHtml +
        '</div>';

      var bodyHtml = '';
      if (isNativeAvailable && !showFullTable) {
        var activeDay = parsedDays[activeDayIdx] || parsedDays[0];
        var dayLessons = activeDay ? activeDay.lessons : [];

        var summaryHtml =
          '<div class="scm-day-summary">' +
            '<div class="scm-day-summary-left">' +
              '<span class="scm-day-dot"></span>' +
              '<span>' + (activeDay ? activeDay.label : '') + '</span>' +
            '</div>' +
            '<div class="scm-day-summary-right">' +
              '<span class="scm-count-pill">' + dayLessons.length + ' dərs</span>' +
            '</div>' +
          '</div>';

        var listHtml = '<div class="scm-timeline">';
        if (dayLessons.length === 0) {
          listHtml +=
            '<div class="scm-empty-card">' +
              '<div style="font-size:26px;color:#94A3B8;margin-bottom:6px;"><i class="fas fa-coffee"></i></div>' +
              '<div style="font-size:14px;font-weight:800;color:#0F172A;">Bu gün üçün dərs yoxdur</div>' +
              '<div style="font-size:12px;color:#64748B;margin-top:2px;">Başqa gün seçin və ya Filtr bölməsindən sinif/müəllim dəyişin</div>' +
            '</div>';
        } else {
          dayLessons.forEach(function(ls, idx) {
            if (idx > 0) {
              var prevEnd = parseEndMin(dayLessons[idx - 1].time);
              var curStart = parseMin(ls.time);
              if (prevEnd !== null && curStart !== null) {
                var gap = curStart - prevEnd;
                if (gap >= 5 && gap <= 60) {
                  listHtml +=
                    '<div class="scm-break-row">' +
                      '<span class="scm-break-pill"><i class="far fa-pause-circle"></i> ' + gap + ' dəqiqə tənəffüs</span>' +
                    '</div>';
                }
              }
            }
            var accentCol = ACCENT_COLORS[idx % ACCENT_COLORS.length];
            var roomOrClass = ls.room || ls.cls || '';
            listHtml +=
              '<div class="scm-lesson-card" data-lidx="' + idx + '">' +
                '<div class="scm-accent-bar" style="background:' + accentCol + ' !important;"></div>' +
                '<div class="scm-lesson-top">' +
                  '<div class="scm-lesson-top-left">' +
                    '<span class="scm-slot-pill">' + ls.slot + '</span>' +
                    (ls.time ? '<span class="scm-time-txt"><i class="far fa-clock"></i> ' + ls.time + '</span>' : '') +
                  '</div>' +
                  (roomOrClass ? '<span class="scm-room-pill"><i class="fas fa-door-open" style="color:#64748B;"></i> ' + roomOrClass + '</span>' : '') +
                '</div>' +
                '<div class="scm-lesson-main">' +
                  '<div class="scm-subject-ico"><i class="fas fa-graduation-cap"></i></div>' +
                  '<div class="scm-lesson-body">' +
                    '<div class="scm-subject-name">' + ls.subject + '</div>' +
                    (ls.teacher ? '<div class="scm-teacher-row"><i class="fas fa-user-tie" style="font-size:11px;color:#94A3B8;"></i> ' + ls.teacher + '</div>' : '') +
                  '</div>' +
                  '<i class="fas fa-chevron-right scm-lesson-chev"></i>' +
                '</div>' +
              '</div>';
          });
        }
        listHtml += '</div>';
        bodyHtml = '<div class="scm-body-wrap">' + summaryHtml + listHtml + '</div>';
      }

      root.innerHTML = headerHtml + bodyHtml;

      var fBtn = document.getElementById('scm-toggle-filters');
      if (fBtn) {
        fBtn.addEventListener('click', function() {
          filtersOpen = !filtersOpen;
          document.body.classList.toggle('scm-filters-open', filtersOpen);
          fBtn.classList.toggle('active', filtersOpen);
        });
      }
      var vBtn = document.getElementById('scm-toggle-views');
      if (vBtn) {
        vBtn.addEventListener('click', function() {
          viewsOpen = !viewsOpen;
          document.body.classList.toggle('scm-views-open', viewsOpen);
          vBtn.classList.toggle('active', viewsOpen);
        });
      }

      document.querySelectorAll('.scm-day-card[data-didx]').forEach(function(card) {
        card.addEventListener('click', function() {
          showFullTable = false;
          activeDayIdx = parseInt(card.getAttribute('data-didx'), 10) || 0;
          renderScheduleUI();
        });
      });

      if (isNativeAvailable && !showFullTable) {
        var curLessons = parsedDays[activeDayIdx].lessons;
        document.querySelectorAll('.scm-lesson-card[data-lidx]').forEach(function(card) {
          card.addEventListener('click', function() {
            var li = parseInt(card.getAttribute('data-lidx'), 10);
            var item = curLessons[li];
            if (!item) return;
            if (item.href && item.href !== '#' && item.href.indexOf('javascript:') !== 0) {
              window.location.href = item.href;
              return;
            }
            if (item.el) {
              var link = item.el.querySelector('a[href]');
              if (link && link.href && link.href.indexOf('javascript:') !== 0) {
                window.location.href = link.href;
              } else {
                item.el.click();
              }
            }
          });
        });
      }
    }

    var vc = document.getElementById('view-container');
    if (vc) {
      var obs = new MutationObserver(function() {
        clearTimeout(rebuildTimer);
        rebuildTimer = setTimeout(renderScheduleUI, 120);
      });
      obs.observe(vc, { childList: true, subtree: true });
    }

    renderScheduleUI();
    setTimeout(renderScheduleUI, 500);
    setTimeout(renderScheduleUI, 1400);
  })();
`;
