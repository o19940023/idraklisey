/**
 * 2026–2027 FLAGSHIP MOBILE EXAMS MODULE ("İmtahan")
 * Covers EVERY screen under /panel/exams/* & /panel/results:
 *   1. Exams Management (/panel/exams/exams + #bookletModal + Template Questions link)
 *   2. Exam Categories (/panel/exams/exam_categories)
 *   3. Exam Results — Admin/Teacher DataTable (/panel/exams/results + #importResultsModal)
 *   4. Exam Results — Student/Parent Visual Cards (/panel/exams/results student_index)
 *   5. Exam & Answer Booklet Viewer (/panel/exams/results/result/:id/show-booklet & /generate-booklet)
 *   6. Sections (/panel/exams/sections)
 *   7. Questions (/panel/exams/questions)
 *   8. Template Questions (/panel/exams/template_questions)
 *   9. First-Time Admission Exam Results (/panel/exams/student_first_time_applications)
 *  10. Exam Transition Exceptions (/panel/exams/transition_exceptions)
 */

export const EXAMS_MOBILE_CSS = `
  /* =========================================================
     İMTAHAN — 2026–2027 FLAGSHIP MOBILE DESIGN (ALL SCREENS)
     ========================================================= */
  html.idrak-exams-route .page-content,
  html.idrak-exams-route .main-content,
  body.idrak-exams-mobile,
  body.idrak-exams-mobile .main-content,
  body.idrak-exams-mobile .page-content {
    padding: 0 !important;
    margin: 0 !important;
    background: #F4F7FC !important;
    overflow-x: hidden !important;
  }

  html.idrak-exams-route .page-content > .container-fluid,
  body.idrak-exams-mobile .page-content > .container-fluid {
    padding: 0 12px var(--idrak-page-bottom, 128px) 12px !important;
    margin: 0 !important;
  }

  html.idrak-exams-route .page-title-box,
  body.idrak-exams-mobile .page-title-box,
  body.idrak-exams-mobile .idrak-ex-orig-title-row {
    display: none !important;
  }

  /* =========================================================
     1. SEAMLESS DEEP MIDNIGHT NAVY CURVED HEADER (0px GAP)
     ========================================================= */
  #idrak-ex-dark-header {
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

  .iex-top-row {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
  }

  .iex-title-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    background: rgba(255, 255, 255, 0.09) !important;
    border: 1px solid rgba(255, 255, 255, 0.14) !important;
    color: #E2E8F0 !important;
    border-radius: 999px !important;
    padding: 5px 11px !important;
    font-size: 11px !important;
    font-weight: 800 !important;
    max-width: 52% !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .iex-actions {
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
    flex-shrink: 0 !important;
  }

  .iex-dh-btn {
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
    text-decoration: none !important;
    transition: transform 0.12s ease !important;
  }

  .iex-dh-btn:active { transform: scale(0.95) !important; }
  .iex-dh-btn.iex-icon { width: 32px !important; padding: 0 !important; }
  .iex-dh-btn.iex-primary {
    background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%) !important;
    border-color: rgba(96, 165, 250, 0.55) !important;
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.35) !important;
  }
  .iex-dh-btn.iex-amber {
    background: rgba(245, 158, 11, 0.18) !important;
    border-color: rgba(251, 191, 36, 0.45) !important;
    color: #FDE68A !important;
  }
  .iex-dh-btn.is-active {
    background: #2563EB !important;
    border-color: #60A5FA !important;
  }

  /* 1-Row 3-Column Dark-Glass KPI Strip */
  .iex-kpis {
    display: grid !important;
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    gap: 7px !important;
  }

  .iex-kpi {
    background: rgba(255, 255, 255, 0.08) !important;
    border: 1px solid rgba(255, 255, 255, 0.12) !important;
    border-radius: 14px !important;
    padding: 8px 9px !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 2px !important;
  }

  .iex-kpi-lbl {
    font-size: 9px !important;
    font-weight: 700 !important;
    color: rgba(203, 213, 225, 0.85) !important;
    text-transform: uppercase !important;
    letter-spacing: 0.3px !important;
    white-space: nowrap !important;
  }

  .iex-kpi-val {
    font-size: 17px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    line-height: 1.15 !important;
  }

  /* Dark-Glass Live Search Input */
  .iex-search {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
    background: rgba(255, 255, 255, 0.11) !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    border-radius: 13px !important;
    padding: 0 11px !important;
    height: 40px !important;
  }
  .iex-search i { color: rgba(203, 213, 225, 0.85) !important; font-size: 13px !important; flex-shrink: 0 !important; }
  .iex-search input {
    flex: 1 !important;
    min-width: 0 !important;
    border: none !important;
    outline: none !important;
    background: transparent !important;
    color: #FFFFFF !important;
    font-size: 13px !important;
    font-weight: 600 !important;
    padding: 0 !important;
    box-shadow: none !important;
  }
  .iex-search input::placeholder { color: rgba(203, 213, 225, 0.65) !important; }
  .iex-search-clear {
    display: none;
    width: 22px !important;
    height: 22px !important;
    border-radius: 11px !important;
    border: none !important;
    background: rgba(255, 255, 255, 0.18) !important;
    color: #FFFFFF !important;
    font-size: 11px !important;
    font-weight: 800 !important;
    align-items: center !important;
    justify-content: center !important;
    cursor: pointer !important;
    flex-shrink: 0 !important;
  }
  .iex-search-clear.is-visible { display: inline-flex !important; }

  /* Filter Pills (Student/Parent Results) */
  .iex-filter-pills {
    display: flex !important;
    gap: 7px !important;
    overflow-x: auto !important;
    scrollbar-width: none !important;
    padding-bottom: 10px !important;
  }
  .iex-filter-pills::-webkit-scrollbar { display: none !important; }
  .iex-filter-pill {
    flex: 0 0 auto !important;
    border-radius: 999px !important;
    padding: 7px 14px !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.08) !important;
    color: #475569 !important;
    cursor: pointer !important;
    white-space: nowrap !important;
  }
  .iex-filter-pill.active {
    background: linear-gradient(135deg, #2563EB 0%, #3B82F6 100%) !important;
    border-color: transparent !important;
    color: #FFFFFF !important;
    box-shadow: 0 6px 16px rgba(37, 99, 235, 0.34) !important;
  }

  /* =========================================================
     2. COLLAPSIBLE FILTER PANEL (.filter-area)
     ========================================================= */
  body.idrak-exams-mobile .idrak-ex-filter-wrap.is-collapsed { display: none !important; }
  body.idrak-exams-mobile .idrak-ex-filter-wrap {
    background: #FFFFFF !important;
    border-radius: 20px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06) !important;
    margin-bottom: 12px !important;
    padding: 13px !important;
  }
  body.idrak-exams-mobile .idrak-ex-filter-wrap .form-control,
  body.idrak-exams-mobile .idrak-ex-filter-wrap .form-select,
  body.idrak-exams-mobile .idrak-ex-filter-wrap .select2-container,
  body.idrak-exams-mobile .idrak-ex-filter-wrap .select2-selection--single {
    width: 100% !important;
    min-height: 40px !important;
    height: 40px !important;
    border-radius: 12px !important;
    font-size: 13px !important;
  }

  /* =========================================================
     3. ADMIN / TEACHER EXAMS DATATABLE -> 2026 MOBILE CARDS
     ========================================================= */
  body.idrak-exams-dt-mode .idrak-ex-table-card {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    margin: 0 !important;
  }
  body.idrak-exams-dt-mode .idrak-ex-table-card > .card-body {
    padding: 0 !important;
    background: transparent !important;
  }
  body.idrak-exams-dt-mode .datatable-responsive-container,
  body.idrak-exams-dt-mode .dataTables_wrapper,
  body.idrak-exams-dt-mode .datatable-header-tools,
  body.idrak-exams-dt-mode .datatable-footer-tools,
  body.idrak-exams-dt-mode .dt-buttons,
  body.idrak-exams-dt-mode .dataTables_info,
  body.idrak-exams-dt-mode .dataTables_paginate,
  body.idrak-exams-dt-mode .dataTables_processing {
    display: none !important;
  }

  #idrak-ex-cards-list {
    display: flex !important;
    flex-direction: column !important;
    gap: 9px !important;
  }

  .iex-card {
    position: relative !important;
    display: flex !important;
    align-items: center !important;
    gap: 11px !important;
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 3px 12px rgba(15, 23, 42, 0.04) !important;
    border-radius: 18px !important;
    padding: 12px 13px 12px 15px !important;
    cursor: pointer !important;
    overflow: hidden !important;
    transition: transform 0.12s ease !important;
  }
  .iex-card::before {
    content: '' !important;
    position: absolute !important;
    left: 0 !important;
    top: 0 !important;
    bottom: 0 !important;
    width: 3.5px !important;
    background: linear-gradient(180deg, #4F46E5 0%, #2563EB 100%) !important;
  }
  .iex-card:active { transform: scale(0.985) !important; background: #F8FAFC !important; }

  .iex-ico {
    width: 42px !important;
    height: 42px !important;
    border-radius: 13px !important;
    background: linear-gradient(145deg, #081028 0%, #312E81 58%, #4F46E5 100%) !important;
    color: #FFFFFF !important;
    font-size: 16px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    flex-shrink: 0 !important;
    box-shadow: 0 4px 10px rgba(79, 70, 229, 0.22) !important;
  }

  .iex-body { flex: 1 !important; min-width: 0 !important; }
  .iex-name {
    font-size: 14px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    line-height: 1.25 !important;
  }
  .iex-sub {
    font-size: 11.5px !important;
    font-weight: 600 !important;
    color: #64748B !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    margin-top: 2px !important;
  }
  .iex-meta {
    display: flex !important;
    align-items: center !important;
    flex-wrap: wrap !important;
    gap: 5px !important;
    margin-top: 6px !important;
  }
  .iex-chip {
    font-size: 10.5px !important;
    font-weight: 700 !important;
    padding: 2px 8px !important;
    border-radius: 999px !important;
    background: #F1F5F9 !important;
    color: #475569 !important;
    max-width: 100% !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    white-space: nowrap !important;
  }
  .iex-chip.blue { background: #EFF6FF !important; color: #1D4ED8 !important; }
  .iex-chip.green { background: #ECFDF5 !important; color: #059669 !important; }
  .iex-chip.amber { background: #FEF3C7 !important; color: #92400E !important; }
  .iex-chev { color: #94A3B8 !important; font-size: 12px !important; flex-shrink: 0 !important; }

  /* Mobile Pager */
  #idrak-ex-pager {
    display: none;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 3px 12px rgba(15, 23, 42, 0.04) !important;
    border-radius: 16px !important;
    padding: 8px 10px !important;
    margin-top: 12px !important;
  }
  #idrak-ex-pager.is-visible { display: flex !important; }
  .iex-pg-btn {
    height: 34px !important;
    padding: 0 12px !important;
    border-radius: 10px !important;
    border: 1px solid #E2E8F0 !important;
    background: #F8FAFC !important;
    color: #0F172A !important;
    font-size: 12px !important;
    font-weight: 800 !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    cursor: pointer !important;
  }
  .iex-pg-btn:disabled { opacity: 0.42 !important; pointer-events: none !important; }
  .iex-pg-info { font-size: 11.5px !important; font-weight: 700 !important; color: #475569 !important; }

  /* =========================================================
     4. STUDENT / PARENT EXAM RESULTS CARDS (student_index)
     ========================================================= */
  body.idrak-exams-student-mode .row.g-4 {
    --bs-gutter-y: 12px !important;
  }
  body.idrak-exams-student-mode .row.g-4 .card {
    border-radius: 20px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 6px 20px rgba(15, 23, 42, 0.055) !important;
    overflow: hidden !important;
  }
  body.idrak-exams-student-mode .row.g-4 .card .card-body {
    padding: 15px !important;
  }
  body.idrak-exams-student-mode .row.g-4 .card a.btn-outline-primary {
    border-radius: 13px !important;
    background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%) !important;
    border: none !important;
    color: #FFFFFF !important;
    font-weight: 800 !important;
    padding: 11px 14px !important;
    box-shadow: 0 5px 14px rgba(37, 99, 235, 0.28) !important;
  }
  body.idrak-exams-student-mode .nav-pills {
    display: flex !important;
    flex-wrap: nowrap !important;
    overflow-x: auto !important;
    gap: 6px !important;
    scrollbar-width: none !important;
  }
  body.idrak-exams-student-mode .nav-pills .nav-link {
    border-radius: 12px !important;
    white-space: nowrap !important;
    font-size: 12.5px !important;
  }

  /* =========================================================
     5. EXAM & ANSWER BOOKLET VIEWER (A4 Print -> Mobile 1-Col)
     ========================================================= */
  body.idrak-exam-booklet-mode {
    background: #F4F7FC !important;
    padding: 0 12px 96px 12px !important;
    margin: 0 !important;
    font-size: 14px !important;
  }
  body.idrak-exam-booklet-mode .booklet-page {
    max-width: 100% !important;
  }
  body.idrak-exam-booklet-mode .page-header {
    background: #081028 !important;
    color: #FFFFFF !important;
    margin: 0 -12px 14px -12px !important;
    padding: 14px 16px !important;
    border-radius: 0 0 22px 22px !important;
    border-bottom: none !important;
    font-size: 12px !important;
  }
  body.idrak-exam-booklet-mode .student-info {
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.07) !important;
    border-radius: 18px !important;
    padding: 13px 14px !important;
    box-shadow: 0 4px 14px rgba(15, 23, 42, 0.04) !important;
    margin-bottom: 14px !important;
  }
  body.idrak-exam-booklet-mode .student-info .label {
    width: auto !important;
    font-size: 12px !important;
    color: #64748B !important;
    padding-right: 8px !important;
  }
  body.idrak-exam-booklet-mode .student-info .value-line {
    font-size: 13px !important;
    color: #0F172A !important;
    border-bottom-color: #E2E8F0 !important;
  }
  body.idrak-exam-booklet-mode .questions-container {
    column-count: 1 !important;
    column-gap: 0 !important;
  }
  body.idrak-exam-booklet-mode .exam-section-title {
    background: linear-gradient(135deg, #081028 0%, #10204A 100%) !important;
    color: #FFFFFF !important;
    border: none !important;
    border-radius: 14px !important;
    padding: 10px 14px !important;
    font-size: 14px !important;
    margin: 14px 0 10px 0 !important;
  }
  body.idrak-exam-booklet-mode .question-block {
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    border-radius: 16px !important;
    padding: 13px 14px !important;
    margin-bottom: 10px !important;
    box-shadow: 0 3px 12px rgba(15, 23, 42, 0.035) !important;
  }
  body.idrak-exam-booklet-mode .question-block img {
    max-width: 100% !important;
    height: auto !important;
    border-radius: 10px !important;
  }
  body.idrak-exam-booklet-mode .answers ol {
    padding-left: 8px !important;
  }
  body.idrak-exam-booklet-mode .answers li {
    padding: 6px 9px !important;
    border-radius: 10px !important;
    background: #F8FAFC !important;
    margin-bottom: 6px !important;
    font-size: 13px !important;
  }

  /* =========================================================
     6. DETAIL BOTTOM SHEET & ALL EXAM MODALS
     ========================================================= */
  #idrak-ex-sheet-backdrop {
    position: fixed !important;
    inset: 0 !important;
    background: rgba(8, 16, 40, 0.54) !important;
    backdrop-filter: blur(4px) !important;
    -webkit-backdrop-filter: blur(4px) !important;
    z-index: 1080 !important;
    display: flex !important;
    align-items: flex-end !important;
    justify-content: center !important;
  }
  #idrak-ex-sheet {
    width: 100% !important;
    max-height: 88vh !important;
    overflow-y: auto !important;
    -webkit-overflow-scrolling: touch !important;
    background: #FFFFFF !important;
    border-radius: 26px 26px 0 0 !important;
    padding: 10px 16px var(--idrak-tab-clearance, 118px) 16px !important;
    box-shadow: 0 -14px 40px rgba(8, 16, 40, 0.25) !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 12px !important;
  }
  .iex-sheet-handle { width: 40px !important; height: 4px !important; border-radius: 99px !important; background: #CBD5E1 !important; margin: 0 auto 2px auto !important; }
  .iex-sheet-grid { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 8px !important; }
  .iex-sheet-cell { background: #F8FAFC !important; border: 1px solid #E2E8F0 !important; border-radius: 13px !important; padding: 9px 11px !important; }
  .iex-sheet-cell.full { grid-column: 1 / -1 !important; }
  .iex-sheet-k { font-size: 9.5px !important; font-weight: 800 !important; color: #64748B !important; text-transform: uppercase !important; letter-spacing: 0.3px !important; }
  .iex-sheet-v { font-size: 12.5px !important; font-weight: 800 !important; color: #0F172A !important; margin-top: 2px !important; word-break: break-word !important; }
  .iex-sheet-actions { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 8px !important; }
  .iex-sheet-act {
    min-height: 42px !important;
    border-radius: 13px !important;
    border: 1px solid #E2E8F0 !important;
    background: #F8FAFC !important;
    color: #0F172A !important;
    font-size: 12px !important;
    font-weight: 800 !important;
    padding: 8px 10px !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 6px !important;
    text-decoration: none !important;
    cursor: pointer !important;
  }
  .iex-sheet-act.primary { background: #EFF6FF !important; border-color: #BFDBFE !important; color: #1D4ED8 !important; }
  .iex-sheet-act.success { background: #ECFDF5 !important; border-color: #A7F3D0 !important; color: #047857 !important; }
  .iex-sheet-act.amber { background: #FFFBEB !important; border-color: #FDE68A !important; color: #B45309 !important; }
  .iex-sheet-act.danger { background: #FEF2F2 !important; border-color: #FECACA !important; color: #DC2626 !important; }

  /* All Exam Modals -> Native Dark-Header Bottom Sheets */
  body.idrak-exams-mobile .modal .modal-dialog {
    margin: 0 !important;
    position: fixed !important;
    left: 0 !important;
    right: 0 !important;
    bottom: 0 !important;
    max-width: 100vw !important;
    width: 100vw !important;
    transform: none !important;
  }
  body.idrak-exams-mobile .modal .modal-content {
    border-radius: 26px 26px 0 0 !important;
    border: none !important;
    max-height: 90vh !important;
    overflow: hidden !important;
    background: #F4F7FC !important;
  }
  body.idrak-exams-mobile .modal .modal-header {
    background: linear-gradient(180deg, #081028 0%, #10204A 100%) !important;
    color: #FFFFFF !important;
    padding: 15px 16px !important;
    border-bottom: none !important;
    border-radius: 26px 26px 0 0 !important;
  }
  body.idrak-exams-mobile .modal .modal-header .modal-title { color: #FFFFFF !important; font-size: 15.5px !important; font-weight: 800 !important; }
  body.idrak-exams-mobile .modal .modal-header .btn-close { filter: invert(1) grayscale(100%) brightness(200%) !important; }
  body.idrak-exams-mobile .modal .modal-body {
    padding: 14px 14px 28px 14px !important;
    max-height: 76vh !important;
    overflow-y: auto !important;
    background: #F4F7FC !important;
  }
  body.idrak-exams-mobile .modal .modal-footer {
    background: #FFFFFF !important;
    border-top: 1px solid #E2E8F0 !important;
    padding: 12px 16px var(--idrak-tab-clearance, 118px) 16px !important;
  }
`;

export const EXAMS_MOBILE_JS = `
  (function() {
    try {
      var path = window.location.pathname || '';
      var isExamRoute = path.indexOf('/exams') !== -1 || path.indexOf('/results') !== -1 || path.indexOf('show-booklet') !== -1 || path.indexOf('generate-booklet') !== -1;
      if (!isExamRoute) return;

      // =========================================================
      // A. BOOKLET / ANSWER SHEET VIEWER (show-booklet / generate-booklet)
      // =========================================================
      if (document.querySelector('.booklet-page') || document.querySelector('.questions-container')) {
        document.body.classList.add('idrak-exam-booklet-mode');
        return;
      }

      document.body.classList.add('idrak-exams-mobile');
      if (document.documentElement) document.documentElement.classList.add('idrak-exams-route');

      if (window.jQuery && window.jQuery.fn && window.jQuery.fn.dataTable && window.jQuery.fn.dataTable.ext) {
        window.jQuery.fn.dataTable.ext.errMode = 'none';
      }

      var esc = function(s) {
        return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
      };

      var pageContent = document.querySelector('.page-content');
      var container = pageContent ? pageContent.querySelector('.container-fluid') : null;
      if (!pageContent || !container) return;

      var titleBox = pageContent.querySelector('.page-title-box');
      if (titleBox && titleBox.closest('.row')) titleBox.closest('.row').classList.add('idrak-ex-orig-title-row');
      var rawTitle = titleBox ? (titleBox.querySelector('h4')?.textContent || '').replace(/\\s+/g, ' ').trim() : 'İmtahan';
      var pageLabel = rawTitle || 'İmtahan';

      // =========================================================
      // B. STUDENT / PARENT VISUAL RESULTS PAGE (student_index)
      // =========================================================
      var dtTable = container.querySelector('table.dataTable') || container.querySelector('.datatable-responsive-container table');
      var studentResultCards = !dtTable ? container.querySelectorAll('.row.g-4 > [class*="col-"]') : [];
      if (!dtTable && (studentResultCards.length > 0 || container.querySelector('.fa-clipboard-check'))) {
        document.body.classList.add('idrak-exams-student-mode');

        // Make "Cavab Kitabçasına Bax" open in-app instead of blank popup
        container.querySelectorAll('a[href*="show-booklet"]').forEach(function(a) {
          a.removeAttribute('target');
        });

        var totalRes = studentResultCards.length;
        var passCount = 0;
        var scoreSum = 0;
        studentResultCards.forEach(function(col) {
          var txt = (col.textContent || '');
          if (txt.indexOf('Uğurlu') !== -1) passCount++;
          var scEl = col.querySelector('.font-size-22.text-primary');
          if (scEl) scoreSum += parseFloat((scEl.textContent || '0').replace(/[^0-9.]/g, '')) || 0;
        });
        var avgScore = totalRes > 0 ? (scoreSum / totalRes).toFixed(1) : '0';

        if (!document.getElementById('idrak-ex-dark-header')) {
          var sHdr = document.createElement('div');
          sHdr.id = 'idrak-ex-dark-header';
          sHdr.innerHTML = ''
            + '<div class="iex-top-row">'
            + '  <span class="iex-title-pill"><i class="fas fa-award" style="color:#FBBF24;"></i>' + esc(pageLabel) + '</span>'
            + '  <button type="button" class="iex-dh-btn iex-icon" id="iex-st-ref"><i class="fas fa-sync-alt"></i></button>'
            + '</div>'
            + '<div class="iex-kpis">'
            + '  <div class="iex-kpi"><span class="iex-kpi-lbl">İmtahan</span><span class="iex-kpi-val">' + totalRes + '</span></div>'
            + '  <div class="iex-kpi"><span class="iex-kpi-lbl" style="color:#6EE7B7 !important;">Uğurlu</span><span class="iex-kpi-val">' + passCount + '</span></div>'
            + '  <div class="iex-kpi"><span class="iex-kpi-lbl" style="color:#93C5FD !important;">Orta Bal</span><span class="iex-kpi-val">' + avgScore + '</span></div>'
            + '</div>'
            + '<div class="iex-search"><i class="fas fa-search"></i><input type="text" id="iex-st-search" placeholder="İmtahan adı və ya kateqoriya axtar..." /><button type="button" class="iex-search-clear" id="iex-st-clr">✕</button></div>';
          pageContent.insertBefore(sHdr, pageContent.firstChild);

          var fPills = document.createElement('div');
          fPills.className = 'iex-filter-pills';
          fPills.innerHTML = ''
            + '<button type="button" class="iex-filter-pill active" data-stf="all">Hamısı (' + totalRes + ')</button>'
            + '<button type="button" class="iex-filter-pill" data-stf="pass">Uğurlu (' + passCount + ')</button>'
            + '<button type="button" class="iex-filter-pill" data-stf="fail">Uğursuz (' + Math.max(0, totalRes - passCount) + ')</button>';
          container.insertBefore(fPills, container.firstChild);

          var rBtn = document.getElementById('iex-st-ref');
          if (rBtn) rBtn.addEventListener('click', function() { window.location.reload(); });

          var stFilter = 'all';
          var stSearch = document.getElementById('iex-st-search');
          var stClr = document.getElementById('iex-st-clr');
          var applyStFilter = function() {
            var q = stSearch ? (stSearch.value || '').toLowerCase().trim() : '';
            if (stClr) stClr.classList.toggle('is-visible', !!q);
            studentResultCards.forEach(function(col) {
              var txt = (col.textContent || '');
              var isPass = txt.indexOf('Uğurlu') !== -1;
              var okCat = stFilter === 'all' || (stFilter === 'pass' && isPass) || (stFilter === 'fail' && !isPass);
              var okQ = !q || txt.toLowerCase().indexOf(q) !== -1;
              col.style.display = (okCat && okQ) ? '' : 'none';
            });
          };
          if (stSearch) stSearch.addEventListener('input', applyStFilter);
          if (stClr && stSearch) stClr.addEventListener('click', function() { stSearch.value = ''; applyStFilter(); });
          fPills.querySelectorAll('.iex-filter-pill').forEach(function(p) {
            p.addEventListener('click', function() {
              fPills.querySelectorAll('.iex-filter-pill').forEach(function(x) { x.classList.remove('active'); });
              p.classList.add('active');
              stFilter = p.getAttribute('data-stf') || 'all';
              applyStFilter();
            });
          });
        }
        return;
      }

      // =========================================================
      // C. ALL ADMIN / TEACHER EXAMS DATATABLE PAGES
      // =========================================================
      if (!dtTable) return;
      document.body.classList.add('idrak-exams-dt-mode');

      var exDtApi = null;
      var getExDt = function() {
        if (exDtApi) return exDtApi;
        try {
          if (window.jQuery && window.jQuery.fn && window.jQuery.fn.DataTable) {
            if (window.jQuery.fn.dataTable && window.jQuery.fn.dataTable.ext) {
              window.jQuery.fn.dataTable.ext.errMode = 'none';
            }
            if (window.jQuery.fn.dataTable.isDataTable(dtTable)) {
              exDtApi = window.jQuery(dtTable).DataTable({ retrieve: true });
            }
          }
        } catch (e) { exDtApi = null; }
        return exDtApi;
      };

      var tblCard = dtTable.closest ? dtTable.closest('.card') : null;
      if (tblCard) tblCard.classList.add('idrak-ex-table-card');
      var tblBody = tblCard ? tblCard.querySelector('.card-body') : container;

      var fArea = document.querySelector('.filter-area');
      var exFilterWrap = fArea ? (fArea.closest('.card') || fArea) : null;
      if (exFilterWrap) exFilterWrap.classList.add('idrak-ex-filter-wrap', 'is-collapsed');

      if (!document.getElementById('idrak-ex-dark-header')) {
        var realAddBtn = document.getElementById('open-create-modal');
        var templateLink = titleBox ? titleBox.querySelector('a[href*="template_questions"]') : null;
        var importModalBtn = titleBox ? titleBox.querySelector('button[data-bs-target="#importResultsModal"]') : null;

        var dHdr = document.createElement('div');
        dHdr.id = 'idrak-ex-dark-header';
        dHdr.innerHTML = ''
          + '<div class="iex-top-row">'
          + '  <span class="iex-title-pill"><i class="fas fa-trophy" style="color:#FBBF24;"></i>' + esc(pageLabel) + '</span>'
          + '  <div class="iex-actions">'
          + (templateLink ? '<a href="' + esc(templateLink.href) + '" class="iex-dh-btn iex-amber"><i class="fas fa-layer-group"></i><span>Şablon</span></a>' : '')
          + (importModalBtn ? '<button type="button" class="iex-dh-btn iex-amber" id="iex-imp-btn"><i class="fas fa-file-import"></i><span>İmport</span></button>' : '')
          + (realAddBtn ? '<button type="button" class="iex-dh-btn iex-primary" id="iex-add-btn"><i class="fas fa-plus"></i><span>Yeni</span></button>' : '')
          + '    <button type="button" class="iex-dh-btn iex-icon" id="iex-ref-btn" title="Yenilə"><i class="fas fa-sync-alt"></i></button>'
          + (exFilterWrap ? '<button type="button" class="iex-dh-btn" id="iex-flt-btn"><i class="fas fa-sliders-h"></i><span>Filtr</span></button>' : '')
          + '  </div>'
          + '</div>'
          + '<div class="iex-kpis">'
          + '  <div class="iex-kpi"><span class="iex-kpi-lbl">Cəmi</span><span class="iex-kpi-val" id="iex-kpi-total">0</span></div>'
          + '  <div class="iex-kpi"><span class="iex-kpi-lbl">Səhifədə</span><span class="iex-kpi-val" id="iex-kpi-shown">0</span></div>'
          + '  <div class="iex-kpi"><span class="iex-kpi-lbl">Səhifə</span><span class="iex-kpi-val" id="iex-kpi-page">1/1</span></div>'
          + '</div>'
          + '<div class="iex-search">'
          + '  <i class="fas fa-search"></i>'
          + '  <input type="text" id="iex-quick-search" placeholder="İmtahan, şagird, kateqoriya və ya sual axtar..." />'
          + '  <button type="button" class="iex-search-clear" id="iex-search-clear">✕</button>'
          + '</div>';

        pageContent.insertBefore(dHdr, pageContent.firstChild);

        var aB = document.getElementById('iex-add-btn');
        if (aB && realAddBtn) aB.addEventListener('click', function() { realAddBtn.click(); });

        var imB = document.getElementById('iex-imp-btn');
        if (imB && importModalBtn) imB.addEventListener('click', function() { importModalBtn.click(); });

        var fB = document.getElementById('iex-flt-btn');
        if (fB && exFilterWrap) {
          fB.addEventListener('click', function() {
            var open = !exFilterWrap.classList.toggle('is-collapsed');
            fB.classList.toggle('is-active', open);
          });
        }

        var rfB = document.getElementById('iex-ref-btn');
        if (rfB) {
          rfB.addEventListener('click', function() {
            var dt = getExDt();
            if (dt && dt.ajax && typeof dt.ajax.reload === 'function') {
              dt.ajax.reload(function() { setTimeout(renderExCards, 80); }, false);
            } else {
              window.location.reload();
            }
          });
        }

        var qIn = document.getElementById('iex-quick-search');
        var qClr = document.getElementById('iex-search-clear');
        var doExSearch = function(val) {
          if (qClr) qClr.classList.toggle('is-visible', !!val);
          var dt = getExDt();
          if (dt && typeof dt.search === 'function') {
            try { dt.search(val).draw(); } catch (e) {}
          }
        };
        if (qIn) qIn.addEventListener('input', function() { doExSearch(qIn.value); });
        if (qClr && qIn) qClr.addEventListener('click', function() { qIn.value = ''; doExSearch(''); });
      }

      var exCardsWrap = document.getElementById('idrak-ex-cards-list');
      if (tblBody && !exCardsWrap) {
        exCardsWrap = document.createElement('div');
        exCardsWrap.id = 'idrak-ex-cards-list';
        tblBody.insertBefore(exCardsWrap, tblBody.firstChild);
      }

      var exPager = document.getElementById('idrak-ex-pager');
      if (tblBody && !exPager) {
        exPager = document.createElement('div');
        exPager.id = 'idrak-ex-pager';
        exPager.innerHTML = '<button type="button" class="iex-pg-btn" id="iex-pg-prev"><i class="fas fa-chevron-left"></i>Əvvəlki</button>'
          + '<div class="iex-pg-info" id="iex-pg-info"></div>'
          + '<button type="button" class="iex-pg-btn" id="iex-pg-next">Növbəti<i class="fas fa-chevron-right"></i></button>';
        tblBody.appendChild(exPager);
        var pPrv = document.getElementById('iex-pg-prev');
        var pNxt = document.getElementById('iex-pg-next');
        if (pPrv) pPrv.addEventListener('click', function() { var dt = getExDt(); if (dt) { dt.page('previous').draw('page'); window.scrollTo({ top: 0, behavior: 'smooth' }); } });
        if (pNxt) pNxt.addEventListener('click', function() { var dt = getExDt(); if (dt) { dt.page('next').draw('page'); window.scrollTo({ top: 0, behavior: 'smooth' }); } });
      }

      var openExSheet = function(headers, tds, actTd) {
        var prev = document.getElementById('idrak-ex-sheet-backdrop');
        if (prev && prev.parentNode) prev.parentNode.removeChild(prev);
        var clean = function(el) { return el ? (el.textContent || '').replace(/\\s+/g, ' ').trim() : ''; };

        var fieldsHtml = '';
        var titleVal = pageLabel;
        for (var i = 0; i < tds.length; i++) {
          if (tds[i] === actTd) continue;
          var h = headers[i] || ('Məlumat ' + (i + 1));
          var hLow = h.toLowerCase();
          if (hLow === '#' || hLow === 'id' || hLow === '№' || hLow === 'sıra') continue;
          var v = clean(tds[i]);
          if (!v || v === '-' || v === '—') continue;
          if (titleVal === pageLabel && v.length > 1) titleVal = v;
          var isLong = v.length > 34;
          fieldsHtml += '<div class="iex-sheet-cell' + (isLong ? ' full' : '') + '"><div class="iex-sheet-k">' + esc(h) + '</div><div class="iex-sheet-v">' + esc(v) + '</div></div>';
        }

        var bd = document.createElement('div');
        bd.id = 'idrak-ex-sheet-backdrop';
        bd.innerHTML = '<div id="idrak-ex-sheet">'
          + '<div class="iex-sheet-handle"></div>'
          + '<div style="display:flex;align-items:center;gap:12px;">'
          + '  <div class="iex-ico" style="width:46px;height:46px;border-radius:15px;"><i class="fas fa-trophy"></i></div>'
          + '  <div style="flex:1;min-width:0;"><div style="font-size:15.5px;font-weight:900;color:#0F172A;line-height:1.25;">' + esc(titleVal) + '</div></div>'
          + '  <button type="button" id="iex-sheet-close" style="width:32px;height:32px;border-radius:16px;border:none;background:#F1F5F9;color:#475569;font-size:18px;font-weight:700;">×</button>'
          + '</div>'
          + '<div class="iex-sheet-grid">' + fieldsHtml + '</div>'
          + '<div class="iex-sheet-actions" id="iex-sheet-actions"></div>'
          + '</div>';

        document.body.appendChild(bd);
        var close = function() { if (bd && bd.parentNode) bd.parentNode.removeChild(bd); };
        bd.addEventListener('click', function(ev) {
          if (ev.target === bd || (ev.target && ev.target.id === 'iex-sheet-close')) close();
        });

        var actWrap = document.getElementById('iex-sheet-actions');
        var btns = actTd ? actTd.querySelectorAll('a, button') : [];
        if (actWrap && btns.length) {
          btns.forEach(function(orig) {
            var ico = orig.querySelector('i');
            var icoCls = ico ? ico.className : 'fas fa-bolt';
            var bCls = orig.className || '';
            var href = orig.getAttribute('href') || '';
            var lbl = (orig.getAttribute('data-bs-original-title') || orig.getAttribute('title') || orig.textContent || '').replace(/\\s+/g, ' ').trim();
            var tone = '';
            if (href.indexOf('show-booklet') !== -1 || icoCls.indexOf('fa-book') !== -1) { lbl = lbl || 'Kitabçaya bax'; tone = 'amber'; orig.removeAttribute('target'); }
            else if (href.indexOf('results') !== -1 || icoCls.indexOf('fa-award') !== -1 || icoCls.indexOf('fa-poll') !== -1) { lbl = lbl || 'Nəticələr'; tone = 'success'; }
            else if (href.indexOf('sections') !== -1 || icoCls.indexOf('fa-layer-group') !== -1) { lbl = lbl || 'Bölmələr'; tone = 'primary'; }
            else if (href.indexOf('questions') !== -1 || icoCls.indexOf('fa-question') !== -1) { lbl = lbl || 'Suallar'; tone = 'primary'; }
            else if (icoCls.indexOf('fa-pen') !== -1 || icoCls.indexOf('fa-edit') !== -1) { lbl = lbl || 'Düzəliş et'; tone = 'primary'; }
            else if (icoCls.indexOf('fa-trash') !== -1 || bCls.indexOf('danger') !== -1) { lbl = lbl || 'Sil'; tone = 'danger'; }
            if (!lbl) lbl = 'Əməliyyat';

            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'iex-sheet-act ' + tone;
            b.innerHTML = '<i class="' + esc(icoCls) + '"></i><span>' + esc(lbl) + '</span>';
            b.addEventListener('click', function() { close(); orig.click(); });
            actWrap.appendChild(b);
          });
        }
      };

      var renderExCards = function() {
        var cw = document.getElementById('idrak-ex-cards-list');
        if (!cw || !dtTable) return;

        var headTbl = (dtTable.closest('.dataTables_wrapper') ? dtTable.closest('.dataTables_wrapper').querySelector('.dataTables_scrollHead table') : null) || dtTable;
        var ths = headTbl.querySelectorAll('thead th');
        var headers = [];
        for (var h = 0; h < ths.length; h++) {
          headers.push((ths[h].textContent || '').replace(/\\s+/g, ' ').trim());
        }

        var tbody = dtTable.querySelector('tbody');
        var rows = tbody ? tbody.querySelectorAll('tr') : [];
        cw.innerHTML = '';

        var clean = function(el) { return el ? (el.textContent || '').replace(/\\s+/g, ' ').trim() : ''; };
        var shownCount = 0;

        if (!rows.length || (tbody && tbody.querySelector('.dataTables_empty'))) {
          cw.innerHTML = '<div style="text-align:center;padding:30px 14px;background:#FFFFFF;border-radius:18px;border:1px solid rgba(15,23,42,0.06);color:#64748B;font-size:13px;font-weight:700;"><i class="fas fa-trophy" style="display:block;font-size:22px;color:#94A3B8;margin-bottom:8px;"></i>Məlumat tapılmadı</div>';
        } else {
          rows.forEach(function(row) {
            var tds = row.querySelectorAll('td');
            if (tds.length < 2) return;
            shownCount++;
            var actTd = row.querySelector('td.actions-column') || (tds[tds.length - 1].querySelector('a, button') ? tds[tds.length - 1] : null);

            var vals = [];
            for (var c = 0; c < tds.length; c++) {
              if (tds[c] === actTd) continue;
              var hLow = (headers[c] || '').toLowerCase();
              if (hLow === '#' || hLow === 'id' || hLow === '№' || hLow === 'sıra' || tds[c].classList.contains('col-checkbox')) continue;
              var txt = clean(tds[c]);
              if (txt && txt !== '-' && txt !== '—') vals.push({ k: headers[c] || '', v: txt });
            }

            var mainTitle = vals[0] ? vals[0].v : pageLabel;
            var subLine = vals[1] ? vals[1].v : '';
            var chips = vals.slice(2, 5).map(function(item, idx) {
              var tone = idx === 0 ? 'blue' : (idx === 1 ? 'green' : 'amber');
              return '<span class="iex-chip ' + tone + '">' + esc(item.v) + '</span>';
            }).join('');

            var card = document.createElement('div');
            card.className = 'iex-card';
            card.innerHTML = '<div class="iex-ico"><i class="fas fa-trophy"></i></div>'
              + '<div class="iex-body">'
              + '  <div class="iex-name">' + esc(mainTitle) + '</div>'
              + (subLine ? '<div class="iex-sub">' + esc(subLine) + '</div>' : '')
              + (chips ? '<div class="iex-meta">' + chips + '</div>' : '')
              + '</div>'
              + '<i class="fas fa-chevron-right iex-chev"></i>';
            card.addEventListener('click', function() { openExSheet(headers, tds, actTd); });
            cw.appendChild(card);
          });
        }

        var dt = getExDt();
        var info = (dt && dt.page && typeof dt.page.info === 'function') ? dt.page.info() : null;
        var kt = document.getElementById('iex-kpi-total');
        var ks = document.getElementById('iex-kpi-shown');
        var kp = document.getElementById('iex-kpi-page');
        if (kt) kt.textContent = String(info ? info.recordsDisplay : shownCount);
        if (ks) ks.textContent = String(shownCount);
        if (kp) kp.textContent = info ? ((info.page + 1) + '/' + Math.max(1, info.pages)) : '1/1';

        var pg = document.getElementById('idrak-ex-pager');
        if (pg) {
          if (!info || info.pages <= 1) {
            pg.classList.remove('is-visible');
          } else {
            pg.classList.add('is-visible');
            var pInfo = document.getElementById('iex-pg-info');
            var pPrv = document.getElementById('iex-pg-prev');
            var pNxt = document.getElementById('iex-pg-next');
            if (pInfo) pInfo.textContent = (info.start + 1) + '–' + info.end + ' / ' + info.recordsDisplay;
            if (pPrv) pPrv.disabled = info.page <= 0;
            if (pNxt) pNxt.disabled = info.page >= info.pages - 1;
          }
        }
      };

      renderExCards();

      if (!window.__idrakExamsObsBound) {
        window.__idrakExamsObsBound = true;
        if (window.jQuery) {
          window.jQuery(dtTable).on('draw.dt', function() { setTimeout(renderExCards, 40); });
        }
      }
    } catch (e) {}
  })();
`;
