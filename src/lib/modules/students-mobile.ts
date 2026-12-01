export const STUDENTS_MOBILE_CSS = `
  /* =========================================================
     2026-2027 FLAGSHIP MOBILE STUDENTS MODULE
     Covers: /panel/academic/students (List, Filters, Modals,
     Notes Aside) & /panel/academic/students/:id/profile
     Works cleanly for ALL roles (Admin, Admissions/Türkan,
     Teachers, HR, Finance, etc.)
     ========================================================= */
  html.idrak-students-route .page-content,
  html.idrak-students-route .main-content,
  body.idrak-students-page-active,
  body.idrak-students-page-active .main-content,
  body.idrak-students-page-active .page-content,
  .idrak-students-page {
    padding-top: 0 !important;
    margin-top: 0 !important;
    padding-left: 0 !important;
    padding-right: 0 !important;
    background: #F4F7FC !important;
  }

  html.idrak-students-route .container-fluid,
  body.idrak-students-page-active .container-fluid,
  .idrak-students-page > .container-fluid {
    padding: 0 12px 92px 12px !important;
    margin-top: 0 !important;
  }

  /* Hide raw desktop header bar, desktop KPI row & desktop table header search */
  .idrak-students-page .idrak-st-orig-header,
  .idrak-students-page .idrak-students-stats-row,
  .idrak-students-page .students-table-card-body table.students-table,
  .idrak-students-page .students-table-card-body .dataTables_scrollHead,
  .idrak-students-page .students-table-card-body .dataTables_scrollBody table,
  .idrak-students-page .students-table-card-body .dataTables_length,
  .idrak-students-page .students-table-card-body .dataTables_filter,
  .idrak-students-page .card-header #table-search-input,
  .idrak-students-page .card-header .input-group,
  .idrak-students-page .idrak-st-table-card > .card-header,
  .idrak-students-page .container-fluid > .d-flex.flex-wrap.align-items-center.justify-content-between.mb-3,
  .idrak-students-page .container-fluid > .d-flex.border-bottom,
  html.idrak-students-route .container-fluid > .d-flex.flex-wrap.align-items-center.justify-content-between.mb-3,
  html.idrak-students-route .container-fluid > .d-flex.border-bottom {
    display: none !important;
    height: 0 !important;
    margin: 0 !important;
    padding: 0 !important;
  }

  /* Inside the table body ONLY the mobile list + pager may show (kills the empty white desktop wrapper) */
  .idrak-students-page .students-table-card-body > *:not(#idrak-students-cards-list):not(#idrak-st-pager) {
    display: none !important;
  }

  .idrak-students-page .idrak-st-table-card {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    margin: 0 !important;
  }

  .idrak-students-page .idrak-st-table-card > .card-body {
    padding: 0 !important;
    background: transparent !important;
  }

  /* Seamless Deep Midnight Navy Curved Header (non-.card!) */
  #idrak-students-dark-header {
    margin: 0 0 14px 0 !important;
    padding: 14px 14px 16px 14px !important;
    width: 100% !important;
    box-sizing: border-box !important;
    background: linear-gradient(180deg, #081028 0%, #0C1838 62%, #10204A 100%) !important;
    background-color: #081028 !important;
    border-radius: 0 0 26px 26px !important;
    box-shadow: 0 12px 28px rgba(8, 16, 40, 0.22) !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
    color: #FFFFFF !important;
  }

  .ist-dh-top {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
  }

  .ist-dh-year-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    background: rgba(255, 255, 255, 0.1) !important;
    border: 1px solid rgba(255, 255, 255, 0.15) !important;
    color: #E2E8F0 !important;
    border-radius: 999px !important;
    padding: 4px 10px !important;
    font-size: 11px !important;
    font-weight: 700 !important;
    max-width: 55% !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .ist-dh-actions {
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
    flex-shrink: 0 !important;
  }

  .ist-dh-btn {
    height: 32px !important;
    padding: 0 11px !important;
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
    transition: transform 0.12s ease, background 0.15s ease !important;
  }

  .ist-dh-btn:active {
    transform: scale(0.95) !important;
  }

  .ist-dh-btn.is-active {
    background: #2563EB !important;
    border-color: #3B82F6 !important;
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.35) !important;
  }

  /* 1-Row 3-Column Interactive Gender KPI Strip */
  .ist-dh-kpis {
    display: grid !important;
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    gap: 7px !important;
  }

  .ist-dh-kpi {
    background: rgba(255, 255, 255, 0.08) !important;
    border: 1px solid rgba(255, 255, 255, 0.12) !important;
    border-radius: 14px !important;
    padding: 8px 9px !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: flex-start !important;
    gap: 2px !important;
    cursor: pointer !important;
    transition: transform 0.12s ease, border-color 0.15s ease, background 0.15s ease !important;
  }

  .ist-dh-kpi:active {
    transform: scale(0.96) !important;
  }

  .ist-dh-kpi.is-active {
    background: rgba(37, 99, 235, 0.28) !important;
    border-color: rgba(96, 165, 250, 0.72) !important;
    box-shadow: 0 4px 14px rgba(37, 99, 235, 0.25) !important;
  }

  .ist-dh-kpi-lbl {
    font-size: 9.5px !important;
    font-weight: 700 !important;
    color: rgba(203, 213, 225, 0.85) !important;
    text-transform: uppercase !important;
    letter-spacing: 0.35px !important;
    display: flex !important;
    align-items: center !important;
    gap: 4px !important;
  }

  .ist-dh-kpi-val {
    font-size: 18px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    line-height: 1.15 !important;
    letter-spacing: -0.3px !important;
  }

  /* Dark-Glass Live Search Input */
  .ist-dh-search {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
    background: rgba(255, 255, 255, 0.1) !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    border-radius: 14px !important;
    padding: 0 12px !important;
    height: 40px !important;
  }

  .ist-dh-search i {
    color: rgba(203, 213, 225, 0.85) !important;
    font-size: 13px !important;
  }

  .ist-dh-search input {
    flex: 1 !important;
    border: none !important;
    outline: none !important;
    background: transparent !important;
    color: #FFFFFF !important;
    font-size: 13.5px !important;
    font-weight: 600 !important;
    min-width: 0 !important;
  }

  .ist-dh-search input::placeholder {
    color: rgba(203, 213, 225, 0.65) !important;
  }

  .ist-dh-search-clear {
    width: 22px !important;
    height: 22px !important;
    border-radius: 50% !important;
    border: none !important;
    background: rgba(255, 255, 255, 0.18) !important;
    color: #FFFFFF !important;
    font-size: 11px !important;
    font-weight: 800 !important;
    display: none !important;
    align-items: center !important;
    justify-content: center !important;
    cursor: pointer !important;
  }

  .ist-dh-search-clear.is-visible {
    display: inline-flex !important;
  }

  /* Collapsible Mobile Filter Drawer (#filter-form card) */
  .idrak-students-filter-card.is-collapsed {
    display: none !important;
  }

  .idrak-students-filter-card {
    background: #FFFFFF !important;
    border-radius: 20px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06) !important;
    margin-bottom: 12px !important;
    overflow: hidden !important;
  }

  .idrak-students-filter-card .card-body {
    padding: 13px !important;
  }

  .idrak-students-filter-card .row {
    --bs-gutter-x: 8px !important;
    --bs-gutter-y: 8px !important;
  }

  .idrak-students-filter-card .row > [class*="col-"] {
    width: 50% !important;
    flex: 0 0 50% !important;
    max-width: 50% !important;
  }

  .idrak-students-filter-card .row > .col-12,
  .idrak-students-filter-card .row > [class*="col-"]:has(.input-group),
  .idrak-students-filter-card .row > [class*="col-"]:has(#btn-search) {
    width: 100% !important;
    flex: 0 0 100% !important;
    max-width: 100% !important;
  }

  .idrak-students-filter-card label.form-label {
    font-size: 10.5px !important;
    font-weight: 700 !important;
    color: #475569 !important;
    text-transform: uppercase !important;
    letter-spacing: 0.25px !important;
    margin-bottom: 4px !important;
  }

  .idrak-students-filter-card .form-control,
  .idrak-students-filter-card .form-select,
  .idrak-students-filter-card .select2-container,
  .idrak-students-filter-card .select2-selection--single {
    width: 100% !important;
    min-width: 0 !important;
    height: 40px !important;
    min-height: 40px !important;
    border-radius: 12px !important;
    border-color: #E2E8F0 !important;
    background-color: #F8FAFC !important;
    font-size: 13px !important;
  }

  .idrak-students-filter-card .select2-selection--single {
    display: flex !important;
    align-items: center !important;
    padding: 0 26px 0 10px !important;
  }

  .idrak-students-filter-card .select2-selection__rendered {
    line-height: 38px !important;
    padding: 0 !important;
    color: #0F172A !important;
    font-weight: 600 !important;
  }

  .idrak-students-filter-card #btn-search,
  .idrak-students-filter-card #btn-reset {
    height: 40px !important;
    min-height: 40px !important;
    border-radius: 12px !important;
    font-size: 13px !important;
    font-weight: 700 !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 6px !important;
  }

  .idrak-students-filter-card #btn-search {
    flex: 1 !important;
    background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%) !important;
    border: none !important;
    color: #FFFFFF !important;
  }

  .idrak-students-filter-card #btn-reset {
    min-width: 48px !important;
    background: #F1F5F9 !important;
    border: 1px solid #CBD5E1 !important;
    color: #334155 !important;
  }

  /* 2026 Student Cards List */
  #idrak-students-cards-list {
    display: flex !important;
    flex-direction: column !important;
    gap: 8px !important;
    padding: 2px 0 6px 0 !important;
  }

  .ist-card {
    display: flex !important;
    align-items: center !important;
    gap: 11px !important;
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    border-left: 4px solid #2563EB !important;
    box-shadow: 0 3px 12px rgba(15, 23, 42, 0.04) !important;
    border-radius: 18px !important;
    padding: 11px 12px !important;
    cursor: pointer !important;
    transition: transform 0.14s cubic-bezier(0.16, 1, 0.3, 1) !important;
    -webkit-tap-highlight-color: transparent !important;
  }

  .ist-card.is-nocls {
    border-left-color: #EF4444 !important;
  }

  .ist-card:active {
    transform: scale(0.98) !important;
  }

  .ist-avatar {
    width: 44px !important;
    height: 44px !important;
    border-radius: 15px !important;
    background: linear-gradient(145deg, #081028 0%, #1E3A8A 58%, #2563EB 100%) !important;
    color: #FFFFFF !important;
    font-size: 14px !important;
    font-weight: 900 !important;
    letter-spacing: 0.4px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    flex-shrink: 0 !important;
    overflow: hidden !important;
    box-shadow: 0 4px 10px rgba(37, 99, 235, 0.2) !important;
  }

  .ist-avatar img {
    width: 100% !important;
    height: 100% !important;
    object-fit: cover !important;
    display: block !important;
  }

  .ist-body {
    flex: 1 !important;
    min-width: 0 !important;
  }

  .ist-name {
    font-size: 14px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    line-height: 1.25 !important;
  }

  .ist-sub {
    font-size: 11.5px !important;
    font-weight: 600 !important;
    color: #64748B !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    margin-top: 1px !important;
  }

  .ist-meta {
    display: flex !important;
    align-items: center !important;
    flex-wrap: wrap !important;
    gap: 5px !important;
    margin-top: 5px !important;
  }

  .ist-chip {
    font-size: 10.5px !important;
    font-weight: 700 !important;
    padding: 2px 8px !important;
    border-radius: 999px !important;
    background: #F1F5F9 !important;
    color: #475569 !important;
  }

  .ist-chip.cls {
    background: #EFF6FF !important;
    color: #1D4ED8 !important;
  }

  .ist-chip.nocls {
    background: #FEF2F2 !important;
    color: #DC2626 !important;
  }

  .ist-chip.active {
    background: #ECFDF5 !important;
    color: #059669 !important;
  }

  .ist-chip.fin {
    background: #FEF3C7 !important;
    color: #92400E !important;
    font-weight: 800 !important;
    border: 1px solid rgba(217, 119, 6, 0.25) !important;
  }

  .ist-chip.code {
    background: #EFF6FF !important;
    color: #1D4ED8 !important;
    font-weight: 700 !important;
  }

  .ist-chev {
    color: #94A3B8 !important;
    font-size: 12px !important;
    flex-shrink: 0 !important;
  }

  /* Compact Pagination */
  .idrak-students-page .dataTables_info {
    font-size: 11.5px !important;
    font-weight: 600 !important;
    text-align: center !important;
    padding: 8px 10px 4px 10px !important;
    color: #64748B !important;
  }

  .idrak-students-page .dataTables_paginate {
    padding: 4px 10px 12px 10px !important;
  }

  .idrak-students-page .dataTables_paginate ul.pagination {
    justify-content: center !important;
    flex-wrap: wrap !important;
    gap: 4px !important;
    margin: 0 !important;
  }

  .idrak-students-page .dataTables_paginate .page-link {
    border-radius: 10px !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    padding: 5px 10px !important;
  }

  /* Hide all leftover desktop DataTables chrome (works for every role) */
  .idrak-students-page .datatable-header-tools,
  .idrak-students-page .datatable-footer-tools,
  .idrak-students-page .dt-buttons,
  .idrak-students-page .dt-buttons.btn-group,
  .idrak-students-page .dataTables_info,
  .idrak-students-page .dataTables_paginate,
  .idrak-students-page .dataTables_processing {
    display: none !important;
  }

  /* Mobile-native pager (rendered only when there is more than 1 page) */
  #idrak-st-pager {
    display: none;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    border-radius: 16px !important;
    padding: 7px 9px !important;
    margin: 8px 0 2px 0 !important;
    box-shadow: 0 3px 12px rgba(15, 23, 42, 0.04) !important;
  }

  #idrak-st-pager.is-visible {
    display: flex !important;
  }

  .ist-pager-btn {
    width: 38px !important;
    height: 36px !important;
    border-radius: 11px !important;
    border: 1px solid #E2E8F0 !important;
    background: #F8FAFC !important;
    color: #334155 !important;
    font-size: 12px !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    cursor: pointer !important;
  }

  .ist-pager-btn:active {
    transform: scale(0.94) !important;
  }

  .ist-pager-btn:disabled {
    opacity: 0.38 !important;
  }

  .ist-pager-mid {
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    gap: 1px !important;
    min-width: 0 !important;
  }

  .ist-pager-page {
    font-size: 12.5px !important;
    font-weight: 900 !important;
    color: #0F172A !important;
    line-height: 1.2 !important;
  }

  .ist-pager-count {
    font-size: 9.5px !important;
    font-weight: 700 !important;
    color: #94A3B8 !important;
    letter-spacing: 0.2px !important;
  }

  .ist-dh-btn.ist-dh-icon {
    width: 32px !important;
    padding: 0 !important;
    flex-shrink: 0 !important;
  }

  .ist-dh-btn.spinning i {
    animation: istSpin 0.7s linear infinite !important;
  }

  @keyframes istSpin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  .ist-chip.sec {
    background: #F0FDF4 !important;
    color: #15803D !important;
  }

  .ist-empty {
    background: #FFFFFF !important;
    border-radius: 18px !important;
    padding: 26px 16px !important;
    text-align: center !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
  }

  .ist-empty-ico {
    width: 52px !important;
    height: 52px !important;
    border-radius: 16px !important;
    margin: 0 auto 10px auto !important;
    background: #EFF6FF !important;
    color: #2563EB !important;
    font-size: 22px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
  }

  .ist-empty-title {
    font-size: 14px !important;
    font-weight: 900 !important;
    color: #0F172A !important;
  }

  .ist-empty-sub {
    font-size: 12px !important;
    font-weight: 600 !important;
    color: #64748B !important;
    margin-top: 2px !important;
  }

  .ist-empty-reset {
    margin-top: 10px !important;
    padding: 8px 16px !important;
    border-radius: 11px !important;
    border: 1px solid #BFDBFE !important;
    background: #EFF6FF !important;
    color: #1D4ED8 !important;
    font-size: 11.5px !important;
    font-weight: 800 !important;
    cursor: pointer !important;
  }

  /* 2026 Flagship Student Detail + Actions Bottom Sheet */
  #idrak-student-sheet-backdrop {
    position: fixed !important;
    inset: 0 !important;
    background: rgba(2, 6, 23, 0.72) !important;
    backdrop-filter: blur(8px) !important;
    -webkit-backdrop-filter: blur(8px) !important;
    z-index: 99997 !important;
    display: flex !important;
    align-items: flex-end !important;
    justify-content: center !important;
  }

  #idrak-student-sheet {
    width: 100% !important;
    max-height: 88vh !important;
    background: #F4F7FC !important;
    border-top-left-radius: 28px !important;
    border-top-right-radius: 28px !important;
    overflow: hidden !important;
    display: flex !important;
    flex-direction: column !important;
    box-shadow: 0 -16px 48px rgba(0, 0, 0, 0.38) !important;
  }

  .ist-sheet-head {
    background: linear-gradient(180deg, #081028 0%, #10204A 100%) !important;
    padding: 12px 16px 16px 16px !important;
    color: #FFFFFF !important;
    flex-shrink: 0 !important;
  }

  .ist-sheet-handle {
    width: 40px !important;
    height: 4px !important;
    border-radius: 999px !important;
    background: rgba(255, 255, 255, 0.25) !important;
    margin: 0 auto 12px auto !important;
  }

  .ist-sheet-body {
    padding: 14px 16px calc(104px + env(safe-area-inset-bottom, 0px)) 16px !important;
    overflow-y: auto !important;
    -webkit-overflow-scrolling: touch !important;
    flex: 1 !important;
  }

  .ist-sheet-grid {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 8px !important;
    margin-bottom: 14px !important;
  }

  .ist-sheet-cell {
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    border-radius: 14px !important;
    padding: 9px 11px !important;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.03) !important;
  }

  .ist-sheet-k {
    font-size: 9.5px !important;
    font-weight: 800 !important;
    color: #64748B !important;
    text-transform: uppercase !important;
    letter-spacing: 0.35px !important;
  }

  .ist-sheet-v {
    font-size: 13px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    margin-top: 2px !important;
    word-break: break-word !important;
  }

  .ist-sheet-sec-lbl {
    font-size: 11px !important;
    font-weight: 800 !important;
    color: #64748B !important;
    text-transform: uppercase !important;
    letter-spacing: 0.5px !important;
    margin: 2px 0 8px 2px !important;
  }

  .ist-sheet-actions {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 8px !important;
  }

  .ist-sheet-act-btn {
    display: flex !important;
    align-items: center !important;
    justify-content: flex-start !important;
    gap: 9px !important;
    min-height: 46px !important;
    padding: 9px 11px !important;
    border-radius: 15px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    background: #FFFFFF !important;
    color: #0F172A !important;
    font-size: 12px !important;
    font-weight: 800 !important;
    text-align: left !important;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.035) !important;
    cursor: pointer !important;
    transition: transform 0.12s ease !important;
  }

  .ist-sheet-act-btn:active {
    transform: scale(0.96) !important;
  }

  .ist-sheet-act-ico {
    width: 30px !important;
    height: 30px !important;
    border-radius: 9px !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 13px !important;
    flex-shrink: 0 !important;
  }

  .ist-sheet-act-btn.primary {
    background: #EFF6FF !important;
    border-color: #BFDBFE !important;
    color: #1D4ED8 !important;
  }

  .ist-sheet-act-btn.danger {
    background: #FEF2F2 !important;
    border-color: #FECACA !important;
    color: #DC2626 !important;
  }

  /* =========================================================
     ALL STUDENT ACTION MODALS & NOTES ASIDE -> 2026 MOBILE UI
     (Edit Profile/Form, Parents, Cancellation, Graduation,
      Merge, Fees, Change Status, Notes Drawer)
     ========================================================= */
  .idrak-students-page .modal.show .modal-dialog,
  .idrak-student-profile-page .modal.show .modal-dialog {
    margin: 0 !important;
    max-width: 100% !important;
    width: 100% !important;
    min-height: 100% !important;
    display: flex !important;
    align-items: flex-end !important;
  }

  .idrak-students-page .modal.show .modal-content,
  .idrak-student-profile-page .modal.show .modal-content {
    border-radius: 26px 26px 0 0 !important;
    border: none !important;
    max-height: 90vh !important;
    overflow: hidden !important;
    display: flex !important;
    flex-direction: column !important;
    background: #F4F7FC !important;
    box-shadow: 0 -16px 48px rgba(0, 0, 0, 0.35) !important;
  }

  .idrak-students-page .modal-header,
  .idrak-student-profile-page .modal-header {
    background: linear-gradient(180deg, #081028 0%, #10204A 100%) !important;
    color: #FFFFFF !important;
    border-bottom: none !important;
    padding: 14px 16px !important;
  }

  .idrak-students-page .modal-header .modal-title,
  .idrak-student-profile-page .modal-header .modal-title {
    color: #FFFFFF !important;
    font-size: 15.5px !important;
    font-weight: 800 !important;
  }

  .idrak-students-page .modal-header .btn-close,
  .idrak-student-profile-page .modal-header .btn-close {
    filter: invert(1) grayscale(100%) brightness(200%) !important;
    opacity: 0.85 !important;
  }

  .idrak-students-page .modal-body,
  .idrak-student-profile-page .modal-body {
    padding: 14px !important;
    overflow-y: auto !important;
    -webkit-overflow-scrolling: touch !important;
  }

  .idrak-students-page .modal-body .form-control,
  .idrak-students-page .modal-body .form-select,
  .idrak-student-profile-page .modal-body .form-control,
  .idrak-student-profile-page .modal-body .form-select {
    min-height: 40px !important;
    border-radius: 12px !important;
    border-color: #CBD5E1 !important;
    font-size: 13.5px !important;
    background-color: #FFFFFF !important;
  }

  .idrak-students-page .modal-footer,
  .idrak-student-profile-page .modal-footer {
    background: #FFFFFF !important;
    border-top: 1px solid #E2E8F0 !important;
    padding: 12px 14px !important;
    display: flex !important;
    gap: 8px !important;
  }

  .idrak-students-page .modal-footer .btn,
  .idrak-student-profile-page .modal-footer .btn {
    flex: 1 !important;
    min-height: 42px !important;
    border-radius: 12px !important;
    font-weight: 700 !important;
    font-size: 13.5px !important;
  }

  /* Full-width Modern Mobile Notes Aside (#student-notes-aside) */
  .idrak-students-page #student-notes-aside,
  #student-notes-aside {
    width: 100% !important;
    max-width: 100vw !important;
    border-left: none !important;
    background: #F4F7FC !important;
    z-index: 1070 !important;
  }

  #student-notes-aside > div:first-child {
    background: linear-gradient(180deg, #081028 0%, #10204A 100%) !important;
    padding: 14px 16px !important;
    border-bottom: none !important;
  }

  #student-notes-aside > div:first-child h6,
  #student-notes-aside > div:first-child #notes-aside-student-name {
    font-size: 15px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
  }

  #student-notes-aside > div:first-child .btn-close {
    filter: invert(1) grayscale(100%) brightness(200%) !important;
  }

  #notes-aside-body {
    padding: 12px !important;
    background: #F4F7FC !important;
  }

  #note-form-wrapper,
  #notes-filter-form {
    background: #FFFFFF !important;
    border-radius: 18px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 4px 14px rgba(15, 23, 42, 0.04) !important;
    padding: 13px !important;
  }

  #notes-aside-body .note-card {
    background: #FFFFFF !important;
    border-radius: 16px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 3px 12px rgba(15, 23, 42, 0.04) !important;
    margin-bottom: 8px !important;
  }

  #notes-aside-body .note-card .card-body {
    padding: 12px 13px !important;
  }

  .parent-row .btn-remove-parent-row {
    min-height: 38px !important;
    width: 38px !important;
    padding: 0 !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    border-radius: 11px !important;
  }

  /* =========================================================
     2026 STUDENT PROFILE PAGE (/panel/academic/students/:id/profile)
     ========================================================= */
  .idrak-student-profile-page {
    padding-top: 0 !important;
    background: #F4F7FC !important;
  }

  .idrak-student-profile-page > .container-fluid {
    padding: 0 12px 92px 12px !important;
  }

  .idrak-student-profile-page .profile-avatar-img,
  .idrak-student-profile-page > .container-fluid > .row:first-child,
  .idrak-student-profile-page #idrak-ai-trigger-container,
  .idrak-student-profile-page .col-xl-4 > .card:first-child,
  .idrak-student-profile-page .col-xl-4 > .card:nth-child(2) {
    display: none !important;
  }

  #idrak-sp-dark-hero {
    margin: 0 -12px 14px -12px !important;
    padding: 8px 16px 20px 16px !important;
    background: linear-gradient(180deg, #081028 0%, #0C1838 62%, #10204A 100%) !important;
    background-color: #081028 !important;
    border-radius: 0 0 28px 28px !important;
    box-shadow: 0 12px 28px rgba(8, 16, 40, 0.22) !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    text-align: center !important;
    color: #FFFFFF !important;
  }

  .isp-hero-name {
    font-size: 18px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    margin-top: 10px !important;
    letter-spacing: -0.2px !important;
  }

  .isp-hero-badges {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    flex-wrap: wrap !important;
    gap: 6px !important;
    margin-top: 6px !important;
  }

  .isp-hero-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    background: rgba(255, 255, 255, 0.12) !important;
    border: 1px solid rgba(255, 255, 255, 0.18) !important;
    color: #F1F5F9 !important;
    border-radius: 999px !important;
    padding: 3px 10px !important;
    font-size: 11px !important;
    font-weight: 700 !important;
  }

  .isp-hero-pill.status {
    background: rgba(16, 185, 129, 0.22) !important;
    border-color: rgba(52, 211, 153, 0.4) !important;
    color: #6EE7B7 !important;
  }

  .ipr-actions-bar {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    flex-wrap: wrap !important;
    gap: 8px !important;
    margin-top: 12px !important;
  }

  .ipr-act-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    padding: 7px 14px !important;
    border-radius: 12px !important;
    background: rgba(255, 255, 255, 0.12) !important;
    border: 1px solid rgba(255, 255, 255, 0.18) !important;
    color: #FFFFFF !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    cursor: pointer !important;
  }

  .ipr-act-pill.primary {
    background: #2563EB !important;
    border-color: #3B82F6 !important;
    color: #FFFFFF !important;
    box-shadow: 0 5px 14px rgba(37, 99, 235, 0.35) !important;
  }

  /* Profile Right-Column Tabs & Cards (Akademik, Müqavilələr, İmtahanlar, Digər) */
  .idrak-student-profile-page .col-xl-8 > .card,
  .idrak-student-profile-page .col-xl-4 > .card {
    border-radius: 20px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 4px 16px rgba(15, 23, 42, 0.04) !important;
    overflow: hidden !important;
    margin-bottom: 12px !important;
  }

  .idrak-student-profile-page .nav-tabs-custom {
    display: flex !important;
    flex-wrap: nowrap !important;
    overflow-x: auto !important;
    gap: 6px !important;
    padding: 8px 10px !important;
    border-bottom: 1px solid #EEF2F6 !important;
    scrollbar-width: none !important;
  }

  .idrak-student-profile-page .nav-tabs-custom::-webkit-scrollbar {
    display: none !important;
  }

  .idrak-student-profile-page .nav-tabs-custom .nav-link {
    white-space: nowrap !important;
    border-radius: 999px !important;
    padding: 6px 13px !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    color: #475569 !important;
    background: #F1F5F9 !important;
    border: none !important;
  }

  .idrak-student-profile-page .nav-tabs-custom .nav-link.active {
    background: #2563EB !important;
    color: #FFFFFF !important;
  }

  .idrak-student-profile-page .table-responsive {
    overflow-x: auto !important;
    -webkit-overflow-scrolling: touch !important;
    border-radius: 12px !important;
  }

  .idrak-student-profile-page .table-responsive table {
    font-size: 12px !important;
    min-width: 440px !important;
  }
`;

export const STUDENTS_MOBILE_JS = `
  try {
    // 0. Silence DataTables warning alerts globally immediately
    if (window.jQuery && window.jQuery.fn && window.jQuery.fn.dataTable && window.jQuery.fn.dataTable.ext) {
      window.jQuery.fn.dataTable.ext.errMode = 'none';
    }
    if (typeof window.alert === 'function') {
      var _origAlertSt = window.alert;
      window.alert = function(msg) {
        if (typeof msg === 'string' && (
          msg.indexOf('DataTables warning') !== -1 ||
          msg.indexOf('datatables.net') !== -1 ||
          msg.indexOf('Cannot reinitialise DataTable') !== -1
        )) {
          console.warn('[Idrak DataTables Alert Suppressed]:', msg);
          return;
        }
        return _origAlertSt ? _origAlertSt.apply(this, arguments) : undefined;
      };
    }
  } catch (ee) {}

  try {
    var stTable = document.querySelector('table.students-table') || document.querySelector('.students-table-card-body table');
    if (stTable) {
      var stPage = document.querySelector('.page-content');
      if (stPage) stPage.classList.add('idrak-students-page');
      if (document.body) document.body.classList.add('idrak-students-page-active');
      var stContainer = stPage ? stPage.querySelector('.container-fluid') : null;

      // Global student details cache (FİN, Code, Phone, BirthDate)
      window.__idrakStudentCache = window.__idrakStudentCache || {};
      window.__idrakFetchingStudent = window.__idrakFetchingStudent || {};

      var fetchStudentDetails = function(sId, onDone) {
        if (!sId) return;
        if (window.__idrakStudentCache[sId]) {
          if (onDone) onDone(window.__idrakStudentCache[sId]);
          return;
        }
        if (window.__idrakFetchingStudent[sId]) return;
        window.__idrakFetchingStudent[sId] = true;

        try {
          fetch('/panel/academic/students/get-form/' + sId, {
            headers: { 'X-Requested-With': 'XMLHttpRequest' }
          })
          .then(function(res) { return res.json(); })
          .then(function(json) {
            window.__idrakFetchingStudent[sId] = false;
            if (json && json.html) {
              var dp = new DOMParser();
              var doc = dp.parseFromString(json.html, 'text/html');
              var finEl = doc.querySelector('input[name="profile[fin_code]"]');
              var codeEl = doc.querySelector('input[name="code"]');
              var phoneEl = doc.querySelector('input[name="phone"]');
              var bdateEl = doc.querySelector('input[name="profile[birth_date]"]');
              var details = {
                fin: finEl ? (finEl.value || '').trim() : '',
                code: codeEl ? (codeEl.value || '').trim() : '',
                phone: phoneEl ? (phoneEl.value || '').trim() : '',
                birthDate: bdateEl ? (bdateEl.value || '').trim() : ''
              };
              window.__idrakStudentCache[sId] = details;
              if (onDone) onDone(details);

              // Update matching card chips in the DOM
              var cEl = document.querySelector('.ist-card[data-student-id="' + sId + '"]');
              if (cEl) {
                var metaEl = cEl.querySelector('.ist-meta');
                if (metaEl) {
                  if (details.code && !metaEl.querySelector('.ist-chip-code')) {
                    var codeChip = document.createElement('span');
                    codeChip.className = 'ist-chip code ist-chip-code';
                    codeChip.textContent = '#' + details.code;
                    metaEl.appendChild(codeChip);
                  }
                  if (details.fin && !metaEl.querySelector('.ist-chip-fin')) {
                    var finChip = document.createElement('span');
                    finChip.className = 'ist-chip fin ist-chip-fin';
                    finChip.textContent = 'FİN: ' + details.fin;
                    metaEl.appendChild(finChip);
                  }
                }
              }
            }
          })
          .catch(function() {
            window.__idrakFetchingStudent[sId] = false;
          });
        } catch(e) {
          window.__idrakFetchingStudent[sId] = false;
        }
      };

      // Live DataTable API (safe retrieve: never re-initialises and never alerts)
      var stDtApi = null;
      var getDt = function() {
        if (stDtApi) return stDtApi;
        try {
          if (window.jQuery && window.jQuery.fn && window.jQuery.fn.DataTable) {
            if (window.jQuery.fn.dataTable && window.jQuery.fn.dataTable.ext) {
              window.jQuery.fn.dataTable.ext.errMode = 'none';
            }
            if (window.jQuery.fn.dataTable.isDataTable(stTable)) {
              stDtApi = window.jQuery(stTable).DataTable({ retrieve: true });
            }
          }
        } catch (e) { stDtApi = null; }
        return stDtApi;
      };

      var escS = function(s) {
        return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
      };

      // Tag original desktop header, KPI row, and table card
      var origHeader = stContainer ? stContainer.querySelector('.d-flex.flex-wrap.align-items-center.justify-content-between.mb-3') : null;
      if (origHeader) origHeader.classList.add('idrak-st-orig-header');

      var totalStatEl = document.getElementById('stat-total-students');
      var maleStatEl = document.getElementById('stat-male-students');
      var femaleStatEl = document.getElementById('stat-female-students');
      if (totalStatEl && totalStatEl.closest) {
        var statsRow = totalStatEl.closest('.row');
        if (statsRow) statsRow.classList.add('idrak-students-stats-row');
      }

      var tableBodyWrap = document.querySelector('.students-table-card-body');
      var tableCard = tableBodyWrap && tableBodyWrap.closest ? tableBodyWrap.closest('.card') : null;
      if (tableCard) tableCard.classList.add('idrak-st-table-card');

      var filterForm = document.getElementById('filter-form');
      var filterCard = filterForm && filterForm.closest ? filterForm.closest('.card') : null;
      if (filterCard) {
        filterCard.classList.add('idrak-students-filter-card', 'is-collapsed');
      }

      // Build 2026 Seamless Dark Navy Curved Header (non-.card!)
      if ((stPage || stContainer) && !document.getElementById('idrak-students-dark-header')) {
        var yearBadge = origHeader ? origHeader.querySelector('.badge.bg-soft-primary') : null;
        var yearTxt = yearBadge ? (yearBadge.textContent || '').trim() : 'Cari tədris ili';
        var importLink = origHeader ? origHeader.querySelector('a[href*="import"]') : null;
        var activeGenderInput = document.getElementById('filter-gender-input');
        var curGender = activeGenderInput ? (activeGenderInput.value || '') : '';

        var darkHdr = document.createElement('div');
        darkHdr.id = 'idrak-students-dark-header';
        darkHdr.innerHTML = ''
          + '<div class="ist-dh-top">'
          + '  <div class="ist-dh-year-pill"><i class="fas fa-calendar-alt" style="color:#60A5FA;font-size:10px;"></i><span>' + escS(yearTxt) + '</span></div>'
          + '  <div class="ist-dh-actions">'
          + (importLink ? '<a href="' + escS(importLink.href) + '" class="ist-dh-btn"><i class="fas fa-upload"></i><span>İmport</span></a>' : '')
          + '<button type="button" class="ist-dh-btn ist-dh-icon" id="idrak-st-refresh" title="Yenilə"><i class="fas fa-sync-alt"></i></button>'
          + (filterCard ? '<button type="button" class="ist-dh-btn" id="idrak-st-filter-btn"><i class="fas fa-sliders-h"></i><span>Filtr</span></button>' : '')
          + '  </div>'
          + '</div>'
          + '<div class="ist-dh-kpis">'
          + '  <button type="button" class="ist-dh-kpi' + (curGender === '' ? ' is-active' : '') + '" data-st-gender="">'
          + '    <span class="ist-dh-kpi-lbl"><i class="fas fa-users" style="color:#60A5FA;"></i>Cəmi</span>'
          + '    <span class="ist-dh-kpi-val" id="ist-kpi-total">' + escS(totalStatEl ? totalStatEl.textContent.trim() : '0') + '</span>'
          + '  </button>'
          + '  <button type="button" class="ist-dh-kpi' + (curGender === 'male' ? ' is-active' : '') + '" data-st-gender="male">'
          + '    <span class="ist-dh-kpi-lbl"><i class="fas fa-male" style="color:#38BDF8;"></i>Oğlan</span>'
          + '    <span class="ist-dh-kpi-val" id="ist-kpi-male">' + escS(maleStatEl ? maleStatEl.textContent.trim() : '0') + '</span>'
          + '  </button>'
          + '  <button type="button" class="ist-dh-kpi' + (curGender === 'female' ? ' is-active' : '') + '" data-st-gender="female">'
          + '    <span class="ist-dh-kpi-lbl"><i class="fas fa-female" style="color:#FB7185;"></i>Qız</span>'
          + '    <span class="ist-dh-kpi-val" id="ist-kpi-female">' + escS(femaleStatEl ? femaleStatEl.textContent.trim() : '0') + '</span>'
          + '  </button>'
          + '</div>'
          + '<div class="ist-dh-search">'
          + '  <i class="fas fa-search"></i>'
          + '  <input type="text" id="idrak-st-quick-search" placeholder="Ad, soyad, kod və ya sinif axtar..." />'
          + '  <button type="button" class="ist-dh-search-clear" id="idrak-st-search-clear">✕</button>'
          + '</div>';

        if (stPage) {
          stPage.insertBefore(darkHdr, stPage.firstChild);
        } else if (stContainer) {
          stContainer.insertBefore(darkHdr, stContainer.firstChild);
        }

        // Wire Filtr toggle
        var fBtn = document.getElementById('idrak-st-filter-btn');
        if (fBtn && filterCard) {
          fBtn.addEventListener('click', function() {
            var isNowOpen = !filterCard.classList.toggle('is-collapsed');
            fBtn.classList.toggle('is-active', isNowOpen);
          });
        }

        // Wire Yenilə (refresh) -> DataTable ajax reload for the current role
        var refreshBtn = document.getElementById('idrak-st-refresh');
        if (refreshBtn) {
          refreshBtn.addEventListener('click', function() {
            var dt = getDt();
            if (dt && dt.ajax && typeof dt.ajax.reload === 'function') {
              refreshBtn.classList.add('spinning');
              dt.ajax.reload(function() {
                refreshBtn.classList.remove('spinning');
                setTimeout(renderStudentCards, 60);
              }, false);
            } else {
              window.location.reload();
            }
          });
        }

        // Wire Interactive Gender KPI pills -> click real .gender-kpi-card
        darkHdr.querySelectorAll('.ist-dh-kpi').forEach(function(kpiBtn) {
          kpiBtn.addEventListener('click', function() {
            var g = kpiBtn.getAttribute('data-st-gender') || '';
            darkHdr.querySelectorAll('.ist-dh-kpi').forEach(function(b) {
              b.classList.toggle('is-active', b === kpiBtn);
            });
            var realCard = document.querySelector('.gender-kpi-card[data-gender="' + g + '"]');
            if (realCard) realCard.click();
          });
        });

        // Wire live search -> #table-search-input (or DataTables search)
        var realSearch = document.getElementById('table-search-input');
        var qSearch = document.getElementById('idrak-st-quick-search');
        var clearSearchBtn = document.getElementById('idrak-st-search-clear');
        var applySearch = function(val) {
          if (clearSearchBtn) clearSearchBtn.classList.toggle('is-visible', !!val);
          if (realSearch) {
            realSearch.value = val;
            realSearch.dispatchEvent(new Event('input', { bubbles: true }));
            realSearch.dispatchEvent(new Event('keyup', { bubbles: true }));
          } else {
            var dt = getDt();
            if (dt && typeof dt.search === 'function') {
              try { dt.search(val).draw(); } catch (e) {}
            }
          }
        };
        if (qSearch) {
          if (realSearch && realSearch.value) {
            qSearch.value = realSearch.value;
            if (clearSearchBtn) clearSearchBtn.classList.add('is-visible');
          }
          qSearch.addEventListener('input', function() { applySearch(qSearch.value); });
        }
        if (clearSearchBtn && qSearch) {
          clearSearchBtn.addEventListener('click', function() {
            qSearch.value = '';
            applySearch('');
          });
        }
      }

      var syncKpiCounts = function() {
        var tEl = document.getElementById('ist-kpi-total');
        var mEl = document.getElementById('ist-kpi-male');
        var fEl = document.getElementById('ist-kpi-female');
        if (tEl && totalStatEl) tEl.textContent = (totalStatEl.textContent || '0').trim();
        if (mEl && maleStatEl) mEl.textContent = (maleStatEl.textContent || '0').trim();
        if (fEl && femaleStatEl) fEl.textContent = (femaleStatEl.textContent || '0').trim();
      };

      // Exact class-token column map (role & language independent).
      // IMPORTANT: never use substring matching — "col-class_section" also contains "col-class".
      var getColMap = function() {
        var map = { checkbox: -1, order: -1, name: -1, surname: -1, father: -1, code: -1, fin: -1, email: -1, phone: -1, cls: -1, section: -1, status: -1, actions: -1 };
        var headTable = document.querySelector('.students-table-card-body .dataTables_scrollHead table') || stTable;
        var ths = headTable ? headTable.querySelectorAll('thead th') : [];
        var hasCls = function(el, cls) { return !!(el && el.classList && el.classList.contains(cls)); };
        var setIfEmpty = function(key, idx) { if (map[key] < 0) map[key] = idx; };

        for (var hi = 0; hi < ths.length; hi++) {
          var th = ths[hi];
          if (hasCls(th, 'col-checkbox') || hasCls(th, 'no-colvis')) { setIfEmpty('checkbox', hi); continue; }
          if (hasCls(th, 'actions-column')) { setIfEmpty('actions', hi); continue; }
          if (hasCls(th, 'col-order') || hasCls(th, 'col-order_number')) { setIfEmpty('order', hi); continue; }
          if (hasCls(th, 'col-name')) { setIfEmpty('name', hi); continue; }
          if (hasCls(th, 'col-surname')) { setIfEmpty('surname', hi); continue; }
          if (hasCls(th, 'col-father_name')) { setIfEmpty('father', hi); continue; }
          if (hasCls(th, 'col-class_section')) { setIfEmpty('section', hi); continue; }
          if (hasCls(th, 'col-class')) { setIfEmpty('cls', hi); continue; }
          if (hasCls(th, 'col-email')) { setIfEmpty('email', hi); continue; }
          if (hasCls(th, 'col-code')) { setIfEmpty('code', hi); continue; }
          if (hasCls(th, 'col-fin')) { setIfEmpty('fin', hi); continue; }
          if (hasCls(th, 'col-phone')) { setIfEmpty('phone', hi); continue; }
          if (hasCls(th, 'col-status')) { setIfEmpty('status', hi); continue; }
        }

        // Header-text fallback only for fields still missing (localized portals)
        for (var hj = 0; hj < ths.length; hj++) {
          if (map.name >= 0 && map.surname >= 0 && map.father >= 0 && map.cls >= 0) break;
          var ht = (ths[hj].textContent || '').replace(/\\s+/g, ' ').toLowerCase().trim();
          if (map.name < 0 && (ht === 'ad' || ht === 'adı' || ht === 'ad soyad' || ht === 'şagird' || ht === 'name' || ht === 'имя')) setIfEmpty('name', hj);
          if (map.surname < 0 && (ht === 'soyad' || ht === 'soyadı' || ht === 'surname' || ht === 'фамилия')) setIfEmpty('surname', hj);
          if (map.father < 0 && (ht.indexOf('ata') !== -1 || ht.indexOf('father') !== -1 || ht.indexOf('отчество') !== -1)) setIfEmpty('father', hj);
          if (map.cls < 0 && (ht === 'sinif' || ht === 'sinfi' || ht === 'class' || ht === 'класс')) setIfEmpty('cls', hj);
          if (map.section < 0 && (ht === 'bölmə' || ht === 'bolme' || ht === 'section' || ht === 'секция')) setIfEmpty('section', hj);
          if (map.email < 0 && (ht.indexOf('mail') !== -1 || ht.indexOf('poçt') !== -1)) setIfEmpty('email', hj);
        }
        return map;
      };

      var getCellByKey = function(row, tds, colMap, key, fallbackClass) {
        if (fallbackClass) {
          var byCls = row.querySelector('td.' + fallbackClass);
          if (byCls) return byCls;
        }
        if (colMap[key] >= 0 && tds[colMap[key]]) return tds[colMap[key]];
        return null;
      };

      var cardsWrap = document.getElementById('idrak-students-cards-list');
      if (tableBodyWrap && !cardsWrap) {
        cardsWrap = document.createElement('div');
        cardsWrap.id = 'idrak-students-cards-list';
        tableBodyWrap.insertBefore(cardsWrap, tableBodyWrap.firstChild);
      }

      var parseRowData = function(row, colMap) {
        var tds = row.querySelectorAll('td');
        var cleanTxt = function(el) { return el ? (el.textContent || '').replace(/\\s+/g, ' ').trim() : ''; };
        var tdOrder = getCellByKey(row, tds, colMap, 'order', 'col-order');
        var tdName = getCellByKey(row, tds, colMap, 'name', 'col-name');
        var tdSurname = getCellByKey(row, tds, colMap, 'surname', 'col-surname');
        var tdFather = getCellByKey(row, tds, colMap, 'father', 'col-father_name');
        var tdCode = getCellByKey(row, tds, colMap, 'code', 'col-code');
        var tdFin = getCellByKey(row, tds, colMap, 'fin', 'col-fin');
        var tdEmail = getCellByKey(row, tds, colMap, 'email', 'col-email');
        var tdPhone = getCellByKey(row, tds, colMap, 'phone', null);
        var tdCls = getCellByKey(row, tds, colMap, 'cls', 'col-class');
        var tdSection = getCellByKey(row, tds, colMap, 'section', 'col-class_section');
        var tdStatus = getCellByKey(row, tds, colMap, 'status', 'col-status');
        var tdAct = getCellByKey(row, tds, colMap, 'actions', 'actions-column') || tds[tds.length - 1];

        var offset = (colMap.checkbox >= 0 ? 1 : 0);
        var firstName = cleanTxt(tdName).replace(/Sinifsiz/gi, '').replace(/^[\\s\\-–—]+|[\\s\\-–—]+$/g, '');
        var surname = cleanTxt(tdSurname).replace(/^[\\s\\-–—]+|[\\s\\-–—]+$/g, '');
        var father = cleanTxt(tdFather).replace(/^[\\s\\-–—]+|[\\s\\-–—]+$/g, '');

        // Positional fallback for the standard students layout: order | name | surname | father ...
        if (!firstName && tds[offset + 1]) firstName = cleanTxt(tds[offset + 1]);
        if (!surname && tds[offset + 2]) surname = cleanTxt(tds[offset + 2]);
        if (!father && tds[offset + 3]) father = cleanTxt(tds[offset + 3]);

        var orderNum = cleanTxt(tdOrder);
        var code = cleanTxt(tdCode);
        var fin = cleanTxt(tdFin);
        var email = cleanTxt(tdEmail);
        var phone = cleanTxt(tdPhone);
        var status = cleanTxt(tdStatus);
        var cls = cleanTxt(tdCls);
        var section = cleanTxt(tdSection);
        var isNoCls = !cls || /sinifsiz/i.test(cls) || cls === '-' || cls === '—';
        if (isNoCls) { cls = 'Sinifsiz'; section = ''; }
        if (section === '-' || section === '—') section = '';

        // Extract student ID from action links / buttons / inputs
        var studentId = '';
        var allRowBtns = row.querySelectorAll('a, button, input');
        for (var bi = 0; bi < allRowBtns.length; bi++) {
          var bEl = allRowBtns[bi];
          var bHref = bEl.getAttribute('href') || '';
          var bUrl = bEl.getAttribute('data-url') || '';
          var bDataId = bEl.getAttribute('data-student-id') || bEl.getAttribute('value') || '';
          if (bDataId && /^\\d+$/.test(bDataId)) { studentId = bDataId; }
          var m = (bHref + ' ' + bUrl).match(/\\/students\\/(\\d+)/) || (bHref + ' ' + bUrl).match(/\\/delete\\/(\\d+)/);
          if (m && m[1]) { studentId = m[1]; }
          var bCode = bEl.getAttribute('data-student-code');
          if (bCode && !code) { code = bCode; }
          if (studentId && code) break;
        }

        // Apply cached details (FİN, Code, Phone) if available
        var cached = studentId && window.__idrakStudentCache && window.__idrakStudentCache[studentId] ? window.__idrakStudentCache[studentId] : null;
        if (cached) {
          if (!fin && cached.fin) fin = cached.fin;
          if (!code && cached.code) code = cached.code;
          if (!phone && cached.phone) phone = cached.phone;
        }

        var fullName = [firstName, surname].filter(Boolean).join(' ') || 'Şagird';
        var fullWithFather = [firstName, surname, father].filter(Boolean).join(' ');
        var initials = ((firstName[0] || 'Ş') + (surname[0] || (firstName[1] || ''))).toUpperCase();
        var imgEl = row.querySelector('img');
        var photoUrl = (imgEl && imgEl.getAttribute('src') && imgEl.getAttribute('src').indexOf('data:image/svg') !== 0) ? imgEl.getAttribute('src') : '';

        return {
          studentId: studentId,
          orderNum: orderNum,
          fullName: fullName,
          father: father,
          fullWithFather: fullWithFather,
          code: (code && code !== '-') ? code : '',
          fin: (fin && fin !== '-') ? fin : '',
          email: (email && email !== '-') ? email : '',
          phone: (phone && phone !== '-') ? phone : '',
          cls: cls,
          section: section,
          isNoCls: isNoCls,
          status: status,
          initials: initials,
          photoUrl: photoUrl,
          actionCol: tdAct
        };
      };

      var openStudentSheet = function(rowEl, colMap) {
        var existing = document.getElementById('idrak-student-sheet-backdrop');
        if (existing && existing.parentNode) existing.parentNode.removeChild(existing);

        var d = parseRowData(rowEl, colMap);
        // Copy ONLY action buttons actually rendered for THIS user (permission-aware).
        var realBtns = d.actionCol ? d.actionCol.querySelectorAll('a, button') : [];

        var infoCells = [];
        infoCells.push({ k: 'Sinif', v: d.cls || 'Sinifsiz', key: 'cls' });
        if (d.section) infoCells.push({ k: 'Bölmə', v: d.section, key: 'section' });
        infoCells.push({ k: 'Şagird Kodu', v: d.code ? '#' + d.code : (d.studentId ? '#' + d.studentId : '—'), key: 'code' });
        infoCells.push({ k: 'FİN Kod', v: d.fin || '...', key: 'fin' });
        infoCells.push({ k: 'Telefon', v: d.phone || '...', key: 'phone' });
        if (d.orderNum) infoCells.push({ k: 'Sıra', v: d.orderNum, key: 'order' });
        if (d.email) infoCells.push({ k: 'E-poçt', v: d.email, key: 'email', full: true });

        var infoGridHtml = '<div class="ist-sheet-grid">' + infoCells.map(function(c) {
          return '<div class="ist-sheet-cell"' + (c.full ? ' style="grid-column:1 / -1;"' : '') + ' data-key="' + escS(c.key) + '">'
            + '<div class="ist-sheet-k">' + escS(c.k) + '</div>'
            + '<div class="ist-sheet-v">' + escS(c.v) + '</div>'
            + '</div>';
        }).join('') + '</div>';

        var bd = document.createElement('div');
        bd.id = 'idrak-student-sheet-backdrop';
        bd.innerHTML = '<div id="idrak-student-sheet">'
          + '<div class="ist-sheet-head">'
          +   '<div class="ist-sheet-handle"></div>'
          +   '<div style="display:flex;align-items:center;gap:12px;">'
          +     '<div class="ist-avatar" style="width:50px;height:50px;border-radius:16px;font-size:16px;border:1.5px solid rgba(255,255,255,0.22);">'
          +       (d.photoUrl ? '<img src="' + escS(d.photoUrl) + '" />' : escS(d.initials))
          +     '</div>'
          +     '<div style="flex:1;min-width:0;">'
          +       '<div style="font-size:16px;font-weight:900;color:#FFFFFF;line-height:1.25;">' + escS(d.fullWithFather) + '</div>'
          +       '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:5px;">'
          +         '<span style="background:rgba(96,165,250,0.22);color:#BFDBFE;font-size:10.5px;font-weight:700;padding:2px 8px;border-radius:999px;">' + escS(d.cls) + (d.section ? ' • ' + escS(d.section) : '') + '</span>'
          +         '<span style="background:rgba(16,185,129,0.22);color:#6EE7B7;font-size:10.5px;font-weight:700;padding:2px 8px;border-radius:999px;">' + escS(d.status || (d.isNoCls ? 'Sinifsiz' : 'Aktiv')) + '</span>'
          +       '</div>'
          +     '</div>'
          +     '<button type="button" id="ist-sheet-close" style="width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,0.18);background:rgba(255,255,255,0.09);color:#FFFFFF;font-size:16px;font-weight:700;flex-shrink:0;">✕</button>'
          +   '</div>'
          + '</div>'
          + '<div class="ist-sheet-body">'
          +   infoGridHtml
          +   '<div class="ist-sheet-sec-lbl">Əməliyyatlar</div>'
          +   '<div class="ist-sheet-actions" id="ist-sheet-actions"></div>'
          + '</div>'
          + '</div>';

        document.body.appendChild(bd);

        var closeSheet = function() {
          if (bd && bd.parentNode) bd.parentNode.removeChild(bd);
        };
        bd.addEventListener('click', function(ev) {
          if (ev.target === bd || (ev.target && ev.target.id === 'ist-sheet-close')) {
            closeSheet();
          }
        });

        // Trigger dynamic fetch for FİN / Code / Phone if not loaded yet
        if (d.studentId && (!d.fin || !d.phone)) {
          fetchStudentDetails(d.studentId, function(details) {
            var grid = document.querySelector('#idrak-student-sheet .ist-sheet-grid');
            if (grid) {
              if (details.fin) {
                var finCell = grid.querySelector('[data-key="fin"] .ist-sheet-v');
                if (finCell) finCell.textContent = details.fin;
              }
              if (details.code) {
                var codeCell = grid.querySelector('[data-key="code"] .ist-sheet-v');
                if (codeCell) codeCell.textContent = '#' + details.code;
              }
              if (details.phone) {
                var phoneCell = grid.querySelector('[data-key="phone"] .ist-sheet-v');
                if (phoneCell) phoneCell.textContent = details.phone;
              }
            }
          });
        }

        var actWrap = document.getElementById('ist-sheet-actions');
        if (actWrap) {
          var addedCount = 0;
          for (var b = 0; b < realBtns.length; b++) {
            (function(origBtn) {
              var btnCls = origBtn.className || '';
              var href = origBtn.getAttribute('href') || '';
              var icoEl = origBtn.querySelector('i');
              var icoCls = icoEl ? icoEl.className : 'fas fa-bolt';

              // Skip dropdown toggles / empty placeholders
              if (origBtn.getAttribute('data-bs-toggle') === 'dropdown' || btnCls.indexOf('dropdown-toggle') !== -1) return;
              if (!icoEl && !(origBtn.textContent || '').trim()) return;

              var lbl = (
                origBtn.getAttribute('data-title') ||
                origBtn.getAttribute('data-bs-original-title') ||
                origBtn.getAttribute('title') ||
                origBtn.getAttribute('aria-label') ||
                origBtn.textContent ||
                ''
              ).replace(/\\s+/g, ' ').trim();

              if (!lbl || lbl === '#' || lbl === 'javascript:void(0)') {
                if (btnCls.indexOf('btn-student-profile') !== -1 || icoCls.indexOf('fa-id-card') !== -1 || href.indexOf('/profile') !== -1) lbl = 'Profil / Haqqında';
                else if (btnCls.indexOf('btn-manage-relations') !== -1 || icoCls.indexOf('fa-users') !== -1 || href.indexOf('/parents') !== -1) lbl = 'Valideynlər';
                else if (icoCls.indexOf('fa-user-slash') !== -1 || href.indexOf('cancellation') !== -1) lbl = 'Məktəbdən çıxarma';
                else if (btnCls.indexOf('open-student-notes') !== -1 || icoCls.indexOf('fa-sticky-note') !== -1) lbl = 'Qeydlər';
                else if (btnCls.indexOf('merge-student-btn') !== -1 || icoCls.indexOf('fa-compress-arrows-alt') !== -1) lbl = 'Birləşdir';
                else if (icoCls.indexOf('fa-key') !== -1 || href.indexOf('login') !== -1) lbl = 'Giriş məlumatları';
                else if (icoCls.indexOf('fa-user-graduate') !== -1 || href.indexOf('graduation') !== -1) lbl = 'Məzuniyyət';
                else if (icoCls.indexOf('fa-money') !== -1 || icoCls.indexOf('fa-wallet') !== -1 || href.indexOf('fee') !== -1) lbl = 'Ödənişlər';
                else if (icoCls.indexOf('fa-trash') !== -1 || btnCls.indexOf('delete') !== -1) lbl = 'Sil';
                else if (icoCls.indexOf('fa-pen') !== -1 || icoCls.indexOf('fa-edit') !== -1 || btnCls.indexOf('edit') !== -1) lbl = 'Düzəliş et';
                else lbl = 'Əməliyyat';
              }

              // Short labels for known long titles
              if (lbl.indexOf('Qohumluq') !== -1) lbl = 'Valideynlər';
              else if (lbl.indexOf('Birləşdir') !== -1) lbl = 'Tələbəni Birləşdir';
              else if (lbl.indexOf('Məktəbdən çıxar') !== -1) lbl = 'Məktəbdən çıxarma';
              else if (lbl.indexOf('Giriş məlumat') !== -1) lbl = 'Giriş məlumatları';
              else if (lbl.indexOf('Məlumatı düzəlt') !== -1 || lbl.indexOf('Məlumatı dəyiş') !== -1) lbl = 'Düzəliş et';
              if (lbl.length > 26) lbl = lbl.slice(0, 25) + '…';

              var isDanger = btnCls.indexOf('danger') !== -1 || icoCls.indexOf('fa-trash') !== -1 || icoCls.indexOf('fa-user-slash') !== -1;
              var isPrimary = btnCls.indexOf('primary') !== -1 || btnCls.indexOf('info') !== -1 || icoCls.indexOf('fa-id-card') !== -1 || btnCls.indexOf('btn-student-profile') !== -1;
              var icoBg = isDanger ? '#FEE2E2' : (isPrimary ? '#DBEAFE' : '#F1F5F9');
              var icoFg = isDanger ? '#DC2626' : (isPrimary ? '#1D4ED8' : '#334155');

              var btn = document.createElement('button');
              btn.type = 'button';
              btn.className = 'ist-sheet-act-btn' + (isDanger ? ' danger' : (isPrimary ? ' primary' : ''));
              btn.innerHTML = '<span class="ist-sheet-act-ico" style="background:' + icoBg + ';color:' + icoFg + ';"><i class="' + escS(icoCls) + '"></i></span><span style="flex:1;min-width:0;line-height:1.2;">' + escS(lbl) + '</span>';
              btn.addEventListener('click', function() {
                closeSheet();
                origBtn.click();
              });
              actWrap.appendChild(btn);
              addedCount++;
            })(realBtns[b]);
          }
          if (addedCount === 0) {
            actWrap.innerHTML = '<div style="grid-column:1 / -1;text-align:center;color:#64748B;font-size:12.5px;padding:10px;">Bu şagird üçün əlavə əməliyyat yoxdur</div>';
          }
        }
      };

      var getActiveTbody = function() {
        var sb = document.querySelector('.students-table-card-body .dataTables_scrollBody table tbody');
        return sb || stTable.querySelector('tbody');
      };

      var updatePager = function() {
        var pager = document.getElementById('idrak-st-pager');
        if (!pager) return;
        var dt = getDt();
        var info = null;
        try { if (dt) info = dt.page.info(); } catch (e) { info = null; }
        if (!info || !info.pages || info.pages <= 1) {
          pager.classList.remove('is-visible');
          return;
        }
        pager.classList.add('is-visible');
        var pageEl = document.getElementById('idrak-st-page');
        var countEl = document.getElementById('idrak-st-count');
        var prevBtn = document.getElementById('idrak-st-prev');
        var nextBtn = document.getElementById('idrak-st-next');
        if (pageEl) pageEl.textContent = (info.page + 1) + ' / ' + info.pages;
        if (countEl) countEl.textContent = (info.start + 1) + '–' + info.end + ' / ' + info.recordsDisplay;
        if (prevBtn) prevBtn.disabled = info.page <= 0;
        if (nextBtn) nextBtn.disabled = info.page >= info.pages - 1;
      };

      var buildPager = function() {
        if (document.getElementById('idrak-st-pager')) return;
        var pager = document.createElement('div');
        pager.id = 'idrak-st-pager';
        pager.innerHTML = '<button type="button" class="ist-pager-btn" id="idrak-st-prev" aria-label="Əvvəlki"><i class="fas fa-chevron-left"></i></button>'
          + '<div class="ist-pager-mid"><span class="ist-pager-page" id="idrak-st-page">1 / 1</span><span class="ist-pager-count" id="idrak-st-count"></span></div>'
          + '<button type="button" class="ist-pager-btn" id="idrak-st-next" aria-label="Növbəti"><i class="fas fa-chevron-right"></i></button>';
        tableBodyWrap.appendChild(pager);
        var prevBtn = document.getElementById('idrak-st-prev');
        var nextBtn = document.getElementById('idrak-st-next');
        if (prevBtn) prevBtn.addEventListener('click', function() {
          var dt = getDt();
          if (dt) dt.page('previous').draw('page');
        });
        if (nextBtn) nextBtn.addEventListener('click', function() {
          var dt = getDt();
          if (dt) dt.page('next').draw('page');
        });
      };

      var renderStudentCards = function() {
        syncKpiCounts();
        var cw = document.getElementById('idrak-students-cards-list');
        var tbody = getActiveTbody();
        if (!cw || !tbody) return;
        var rows = tbody.querySelectorAll('tr');
        var colMap = getColMap();
        cw.innerHTML = '';

        if (!rows.length || tbody.querySelector('.dataTables_empty')) {
          cw.innerHTML = '<div class="ist-empty">'
            + '<div class="ist-empty-ico"><i class="fas fa-user-graduate"></i></div>'
            + '<div class="ist-empty-title">Şagird tapılmadı</div>'
            + '<div class="ist-empty-sub">Axtarış və ya filtr şərtlərini dəyişin</div>'
            + '<button type="button" class="ist-empty-reset" id="idrak-st-empty-reset"><i class="fas fa-undo-alt"></i> Filtri sıfırla</button>'
            + '</div>';
          updatePager();
          return;
        }

        for (var i = 0; i < rows.length; i++) {
          (function(row, idx) {
            var tds = row.querySelectorAll('td');
            if (tds.length < 2) return;
            var d = parseRowData(row, colMap);
            var card = document.createElement('div');
            card.className = 'ist-card' + (d.isNoCls ? ' is-nocls' : '');
            if (d.studentId) card.setAttribute('data-student-id', d.studentId);
            card.innerHTML = '<div class="ist-avatar">'
              +   (d.photoUrl ? '<img src="' + escS(d.photoUrl) + '" />' : escS(d.initials))
              + '</div>'
              + '<div class="ist-body">'
              +   '<div class="ist-name">' + escS(d.fullName) + '</div>'
              +   (d.father ? '<div class="ist-sub">' + escS(d.father) + '</div>' : '')
              +   '<div class="ist-meta">'
              +     '<span class="ist-chip ' + (d.isNoCls ? 'nocls' : 'cls') + '">' + escS(d.cls) + '</span>'
              +     (d.section ? '<span class="ist-chip sec">' + escS(d.section) + '</span>' : '')
              +     '<span class="ist-chip active">' + escS(d.status || (d.isNoCls ? 'Sinifsiz' : 'Aktiv')) + '</span>'
              +     (d.code ? '<span class="ist-chip code ist-chip-code">#' + escS(d.code) + '</span>' : '')
              +     (d.fin ? '<span class="ist-chip fin ist-chip-fin">FİN: ' + escS(d.fin) + '</span>' : '')
              +   '</div>'
              + '</div>'
              + '<i class="fas fa-chevron-right ist-chev"></i>';
            card.addEventListener('click', function() { openStudentSheet(row, colMap); });
            cw.appendChild(card);

            // Queue background details fetch for visible students so FİN/Code is ready
            if (d.studentId && (!d.fin || !d.code)) {
              setTimeout(function() {
                fetchStudentDetails(d.studentId);
              }, idx * 50);
            }
          })(rows[i], i);
        }
        updatePager();
      };

      try { buildPager(); } catch (e) {}
      renderStudentCards();

      if (!window.__idrakStudentsObserver) {
        window.__idrakStudentsObserver = true;
        var bindObs = function() {
          var tb = getActiveTbody();
          if (tb && typeof MutationObserver !== 'undefined') {
            var obs = new MutationObserver(function() { renderStudentCards(); });
            obs.observe(tb, { childList: true, subtree: true });
          }
        };
        bindObs();
        if (window.jQuery) {
          window.jQuery(stTable).on('draw.dt xhr.dt init.dt column-visibility.dt', function() {
            setTimeout(function() { renderStudentCards(); updatePager(); }, 60);
          });
        }
        setTimeout(function() { renderStudentCards(); updatePager(); }, 450);
        setTimeout(function() { renderStudentCards(); updatePager(); }, 1100);
      }

      // Empty-state reset works for every role; falls back to reload if the reset button is missing
      if (!window.__idrakStudentsResetBound) {
        window.__idrakStudentsResetBound = true;
        document.addEventListener('click', function(ev) {
          var rb = ev.target && ev.target.closest ? ev.target.closest('#idrak-st-empty-reset') : null;
          if (!rb) return;
          var realReset = document.getElementById('btn-reset');
          if (realReset) realReset.click();
          else window.location.reload();
        });
      }
    }

    // =========================================================
    // 2026 STUDENT PROFILE PAGE (/panel/academic/students/*/profile)
    // =========================================================
    var spAvatarImg = document.querySelector('.profile-avatar-img');
    if (spAvatarImg && !document.getElementById('idrak-student-profile-shell')) {
      var spPage = document.querySelector('.page-content');
      var spContainer = spPage ? spPage.querySelector('.container-fluid') : null;
      if (spPage && spContainer) {
        spPage.classList.add('idrak-student-profile-page');
        var escSP = function(s) {
          return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
        };
        var leftCard = spContainer.querySelector('.col-xl-4 > .card:first-child');
        var infoCard = spContainer.querySelector('.col-xl-4 > .card:nth-child(2)');
        var spNameEl = leftCard ? leftCard.querySelector('h5') : null;
        var spName = spNameEl ? (spNameEl.textContent || '').replace(/\\s+/g, ' ').trim() : 'Şagird';
        var spParts = spName.split(/\\s+/).filter(Boolean);
        var spInitials = spParts.length >= 2 ? (spParts[0][0] + spParts[1][0]).toUpperCase() : (spParts[0] ? spParts[0].slice(0, 2).toUpperCase() : 'Ş');
        var spSrc = spAvatarImg.getAttribute('src') || '';
        var spHasRealPhoto = spSrc && spSrc.indexOf('data:image/svg') !== 0;
        var spCodeEl = leftCard ? leftCard.querySelector('p.text-muted') : null;
        var spCode = spCodeEl ? (spCodeEl.textContent || '').trim() : '';
        var spBadgeEl = leftCard ? leftCard.querySelector('.badge') : null;
        var spStatus = spBadgeEl ? (spBadgeEl.textContent || '').trim() : '';
        var spFileInput = document.querySelector('.profile-image-file-input');

        var spRows = [];
        var spTrs = infoCard ? infoCard.querySelectorAll('tbody tr') : [];
        var spIcons = [
          { ico: 'fa-user-tie', bg: '#EFF6FF', fg: '#2563EB' },
          { ico: 'fa-envelope', bg: '#ECFDF5', fg: '#059669' },
          { ico: 'fa-phone-alt', bg: '#FFF7ED', fg: '#EA580C' },
          { ico: 'fa-birthday-cake', bg: '#FDF2F8', fg: '#DB2777' },
          { ico: 'fa-id-card', bg: '#FEF2F2', fg: '#DC2626' },
          { ico: 'fa-passport', bg: '#F5F3FF', fg: '#7C3AED' },
          { ico: 'fa-venus-mars', bg: '#ECFEFF', fg: '#0891B2' },
          { ico: 'fa-map-marker-alt', bg: '#F0FDF4', fg: '#16A34A' }
        ];
        for (var r = 0; r < spTrs.length; r++) {
          var th = spTrs[r].querySelector('th');
          var td = spTrs[r].querySelector('td');
          if (th && td) {
            var k = (th.textContent || '').replace(/\\s+/g, ' ').trim();
            if (k === 'panel.content.registration_address') k = 'Qeydiyyat ünvanı';
            if (k === 'panel.content.actual_address') k = 'Faktiki ünvan';
            var v = (td.textContent || '').replace(/\\s+/g, ' ').trim() || '-';
            var ic = spIcons[r % spIcons.length];
            spRows.push({ k: k, v: v, ico: ic.ico, bg: ic.bg, fg: ic.fg });
          }
        }

        // Collect real action buttons inside leftCard (Statusu dəyiş, Düzəliş et)
        var spRealBtns = leftCard ? leftCard.querySelectorAll('a.btn, button.btn') : [];

        var spShell = document.createElement('div');
        spShell.id = 'idrak-student-profile-shell';
        spShell.style.cssText = 'display:flex;flex-direction:column;gap:12px;margin-bottom:14px;';
        spShell.innerHTML = ''
          + '<div id="idrak-sp-dark-hero">'
          +   '<button type="button" class="ipr-avatar-btn" id="isp-pick-photo">'
          +     '<div class="ipr-avatar-inner">'
          +       (spHasRealPhoto ? '<img src="' + escSP(spSrc) + '" class="ipr-avatar-img" />' : '<span class="ipr-avatar-initials">' + escSP(spInitials) + '</span>')
          +     '</div>'
          +     '<span class="ipr-avatar-cam"><i class="fas fa-camera"></i></span>'
          +   '</button>'
          +   '<div class="isp-hero-name">' + escSP(spName) + '</div>'
          +   '<div class="isp-hero-badges">'
          +     (spStatus ? '<span class="isp-hero-pill status"><i class="fas fa-check-circle"></i> ' + escSP(spStatus) + '</span>' : '')
          +     (spCode ? '<span class="isp-hero-pill">' + escSP(spCode) + '</span>' : '')
          +   '</div>'
          +   '<div class="ipr-actions-bar" id="isp-actions-bar"></div>'
          + '</div>'
          + '<div class="ipr-group-label">Şəxsi Məlumatlar</div>'
          + '<div class="ipr-group-card">'
          +   spRows.map(function(row) {
                return '<div class="ipr-info-row" data-copy="' + escSP(row.v) + '">'
                  + '<div class="ipr-row-ico" style="background:' + row.bg + ';color:' + row.fg + ';"><i class="fas ' + row.ico + '"></i></div>'
                  + '<div class="ipr-row-body"><div class="ipr-row-k">' + escSP(row.k) + '</div><div class="ipr-row-v">' + escSP(row.v) + '</div></div>'
                  + '</div>';
              }).join('')
          + '</div>';

        spContainer.insertBefore(spShell, spContainer.firstChild);

        var ispPhotoBtn = document.getElementById('isp-pick-photo');
        if (ispPhotoBtn && spFileInput) {
          ispPhotoBtn.addEventListener('click', function() { spFileInput.click(); });
        }
        var ispBar = document.getElementById('isp-actions-bar');
        if (ispBar) {
          for (var ab = 0; ab < spRealBtns.length; ab++) {
            (function(orig) {
              var lbl = (orig.textContent || '').replace(/\\s+/g, ' ').trim();
              var ico = orig.querySelector('i') ? orig.querySelector('i').className : 'fas fa-cog';
              var pill = document.createElement('button');
              pill.type = 'button';
              pill.className = 'ipr-act-pill' + (orig.className.indexOf('primary') !== -1 ? ' primary' : '');
              pill.innerHTML = '<i class="' + escSP(ico) + '"></i><span>' + escSP(lbl) + '</span>';
              pill.addEventListener('click', function() { orig.click(); });
              ispBar.appendChild(pill);
            })(spRealBtns[ab]);
          }
        }
      }
    }
  } catch (se) {}
`;
