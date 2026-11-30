/**
 * 2026-2027 Flagship Native Mobile Module — Elektron Jurnal (Attendance & Grading Journal)
 *
 * Covers ALL Journal screens + Modals & Grids:
 * 1. /panel/academic/operations/attendance             (Journal List + Class/Subject Cards + Quick Search + SuperAdmin Fix)
 * 2. /panel/academic/operations/attendance/show        (Monthly Journal Grid + Calendar Switcher + Touch Attendance/Grades + Sticky Columns)
 * 3. /panel/academic/operations/attendance/manage      (Journal Management & Schedule Recreation)
 *
 * 100% Mobile-Only, zero changes to Laravel backend code.
 */

export const JOURNAL_MOBILE_CSS = `
  /* =========================================================
     ELEKTRON JURNAL — ZERO-GAP CANVAS & BASE LAYOUT
     ========================================================= */
  html.idrak-journal-route,
  html.idrak-journal-route body,
  body.idrak-journal-mobile,
  html.idrak-journal-show-route,
  html.idrak-journal-show-route body,
  body.idrak-journal-show-mobile {
    background: #F4F7FC !important;
    overflow-x: hidden !important;
  }

  html.idrak-journal-route .page-content,
  body.idrak-journal-mobile .page-content,
  html.idrak-journal-show-route .page-content,
  body.idrak-journal-show-mobile .page-content {
    padding: 0 0 calc(120px + env(safe-area-inset-bottom)) 0 !important;
    margin: 0 !important;
    background: #F4F7FC !important;
  }

  html.idrak-journal-route .page-content > .container-fluid,
  body.idrak-journal-mobile .page-content > .container-fluid,
  html.idrak-journal-show-route .page-content > .container-fluid,
  body.idrak-journal-show-mobile .page-content > .container-fluid {
    padding: 0 12px 16px 12px !important;
    margin: 0 !important;
    max-width: 100% !important;
  }

  /* Hide raw desktop header & breadcrumbs */
  html.idrak-journal-route .page-title-box,
  body.idrak-journal-mobile .page-title-box,
  html.idrak-journal-show-route .page-title-box,
  body.idrak-journal-show-mobile .page-title-box,
  .idrak-jrm-orig-header {
    display: none !important;
  }

  /* Hide raw desktop Fors-Major batch bar (it is integrated into mobile header) */
  html.idrak-journal-route button[onclick*="openForceMajeureModal()"],
  html.idrak-journal-route .btn-warning[onclick*="openForceMajeureModal"],
  body.idrak-journal-mobile .card-body > .d-flex.justify-content-between,
  body.idrak-journal-mobile .card-body > div.d-flex:first-of-type {
    display: none !important;
  }

  /* Flatten desktop outer cards on the list page */
  body.idrak-journal-mobile .container-fluid > .card {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    margin: 0 !important;
  }
  body.idrak-journal-mobile .container-fluid > .card > .card-body {
    padding: 0 !important;
  }

  /* =========================================================
     1. SEAMLESS 2026-2027 MIDNIGHT NAVY CURVED HEADER (LIST)
     ========================================================= */
  #idrak-journal-dark-header {
    background: linear-gradient(155deg, #081028 0%, #0D1B3E 52%, #13285C 100%) !important;
    color: #FFFFFF !important;
    padding: 16px 16px 20px 16px !important;
    margin: 0 0 14px 0 !important;
    border-radius: 0 0 26px 26px !important;
    box-shadow: 0 10px 28px rgba(8, 16, 40, 0.22) !important;
    position: relative !important;
    overflow: hidden !important;
  }

  #idrak-journal-dark-header::before {
    content: '' !important;
    position: absolute !important;
    top: -42px !important;
    right: -42px !important;
    width: 160px !important;
    height: 160px !important;
    border-radius: 50% !important;
    background: radial-gradient(circle, rgba(59, 130, 246, 0.22) 0%, rgba(59, 130, 246, 0) 70%) !important;
    pointer-events: none !important;
  }

  #idrak-journal-dark-header::after {
    content: '' !important;
    position: absolute !important;
    bottom: -30px !important;
    left: -20px !important;
    width: 130px !important;
    height: 130px !important;
    border-radius: 50% !important;
    background: radial-gradient(circle, rgba(16, 185, 129, 0.16) 0%, rgba(16, 185, 129, 0) 70%) !important;
    pointer-events: none !important;
  }

  .jrm-dh-top {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 10px !important;
    margin-bottom: 14px !important;
    position: relative !important;
    z-index: 2 !important;
  }

  .jrm-dh-title-wrap {
    display: flex !important;
    align-items: center !important;
    gap: 10px !important;
    min-width: 0 !important;
  }

  .jrm-dh-icon {
    width: 42px !important;
    height: 42px !important;
    border-radius: 13px !important;
    background: rgba(255, 255, 255, 0.12) !important;
    backdrop-filter: blur(10px) !important;
    -webkit-backdrop-filter: blur(10px) !important;
    border: 1px solid rgba(255, 255, 255, 0.18) !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 19px !important;
    color: #60A5FA !important;
    flex-shrink: 0 !important;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.15) !important;
  }

  .jrm-dh-titles {
    min-width: 0 !important;
  }

  .jrm-dh-title {
    font-size: 18px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    margin: 0 !important;
    line-height: 1.2 !important;
    letter-spacing: -0.2px !important;
  }

  .jrm-dh-sub {
    font-size: 11.5px !important;
    font-weight: 500 !important;
    color: rgba(255, 255, 255, 0.72) !important;
    margin-top: 2px !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .jrm-dh-actions {
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
    flex-shrink: 0 !important;
  }

  .jrm-dh-btn {
    height: 36px !important;
    padding: 0 11px !important;
    border-radius: 11px !important;
    background: rgba(255, 255, 255, 0.12) !important;
    backdrop-filter: blur(8px) !important;
    -webkit-backdrop-filter: blur(8px) !important;
    border: 1px solid rgba(255, 255, 255, 0.18) !important;
    color: #FFFFFF !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 5px !important;
    font-size: 12.5px !important;
    font-weight: 700 !important;
    cursor: pointer !important;
    transition: all 0.2s ease !important;
    -webkit-tap-highlight-color: transparent !important;
  }

  .jrm-dh-btn.icon-only {
    width: 36px !important;
    padding: 0 !important;
  }

  .jrm-dh-btn:active,
  .jrm-dh-btn.is-active {
    background: rgba(255, 255, 255, 0.26) !important;
    border-color: rgba(255, 255, 255, 0.35) !important;
    transform: scale(0.96) !important;
  }

  .jrm-dh-btn.spinning i {
    animation: jrmSpin 0.8s linear infinite !important;
  }

  @keyframes jrmSpin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  /* 3 KPI Stats Grid */
  .jrm-dh-kpis {
    display: grid !important;
    grid-template-columns: repeat(3, 1fr) !important;
    gap: 8px !important;
    margin-bottom: 12px !important;
    position: relative !important;
    z-index: 2 !important;
  }

  .jrm-dh-kpi {
    background: rgba(255, 255, 255, 0.08) !important;
    backdrop-filter: blur(10px) !important;
    -webkit-backdrop-filter: blur(10px) !important;
    border: 1px solid rgba(255, 255, 255, 0.12) !important;
    border-radius: 14px !important;
    padding: 9px 8px !important;
    text-align: center !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 2px !important;
  }

  .jrm-dh-kpi-val {
    font-size: 15px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    line-height: 1.1 !important;
    max-width: 100% !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .jrm-dh-kpi-lbl {
    font-size: 10px !important;
    font-weight: 700 !important;
    color: rgba(255, 255, 255, 0.72) !important;
    text-transform: uppercase !important;
    letter-spacing: 0.3px !important;
  }

  /* Dark Glass Search Bar */
  .jrm-dh-search {
    position: relative !important;
    z-index: 2 !important;
  }

  .jrm-dh-search i.fa-search {
    position: absolute !important;
    left: 14px !important;
    top: 50% !important;
    transform: translateY(-50%) !important;
    color: rgba(255, 255, 255, 0.5) !important;
    font-size: 13.5px !important;
    pointer-events: none !important;
  }

  .jrm-dh-search input {
    width: 100% !important;
    height: 42px !important;
    border-radius: 13px !important;
    background: rgba(255, 255, 255, 0.12) !important;
    backdrop-filter: blur(10px) !important;
    -webkit-backdrop-filter: blur(10px) !important;
    border: 1px solid rgba(255, 255, 255, 0.18) !important;
    padding: 0 38px 0 38px !important;
    color: #FFFFFF !important;
    font-size: 13px !important;
    font-weight: 600 !important;
    outline: none !important;
    box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.15) !important;
    transition: all 0.2s ease !important;
  }

  .jrm-dh-search input::placeholder {
    color: rgba(255, 255, 255, 0.55) !important;
    font-weight: 500 !important;
  }

  .jrm-dh-search input:focus {
    background: rgba(255, 255, 255, 0.18) !important;
    border-color: rgba(96, 165, 250, 0.6) !important;
    box-shadow: 0 0 0 3px rgba(96, 165, 250, 0.2) !important;
  }

  .jrm-dh-search-clear {
    position: absolute !important;
    right: 10px !important;
    top: 50% !important;
    transform: translateY(-50%) !important;
    width: 24px !important;
    height: 24px !important;
    border-radius: 50% !important;
    background: rgba(255, 255, 255, 0.2) !important;
    border: none !important;
    color: #FFFFFF !important;
    font-size: 12px !important;
    display: none !important;
    align-items: center !important;
    justify-content: center !important;
    cursor: pointer !important;
    line-height: 1 !important;
  }

  .jrm-dh-search-clear.is-visible {
    display: flex !important;
  }

  /* Collapsible Filter Form */
  body.idrak-journal-mobile #journal-filter-form {
    display: none !important;
  }

  body.idrak-journal-mobile.jrm-filters-open #journal-filter-form {
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
    background: #FFFFFF !important;
    border-radius: 20px !important;
    border: 1px solid rgba(15, 23, 42, 0.08) !important;
    box-shadow: 0 4px 18px rgba(15, 23, 42, 0.05) !important;
    padding: 14px 16px !important;
    margin: 0 0 14px 0 !important;
  }

  /* Safe Datatable concealment */
  html.idrak-journal-route .datatable-scroll-wrapper,
  html.idrak-journal-route .datatable-responsive-container:has(#journal_table),
  body.idrak-journal-mobile #journal_table_wrapper .datatable-scroll-wrapper {
    position: absolute !important;
    left: -9999px !important;
    top: -9999px !important;
    width: 1px !important;
    height: 1px !important;
    overflow: hidden !important;
    opacity: 0 !important;
    pointer-events: none !important;
  }

  html.idrak-journal-route .datatable-header-tools,
  html.idrak-journal-route .datatable-footer-tools > div:first-child,
  html.idrak-journal-route .dataTables_info,
  html.idrak-journal-route .dataTables_length,
  html.idrak-journal-route .dataTables_filter,
  html.idrak-journal-route .dt-buttons {
    display: none !important;
  }

  /* Centered Pagination */
  html.idrak-journal-route .dataTables_paginate {
    display: flex !important;
    justify-content: center !important;
    margin: 16px 0 24px 0 !important;
  }

  html.idrak-journal-route .dataTables_paginate .pagination {
    display: flex !important;
    gap: 4px !important;
    flex-wrap: wrap !important;
    justify-content: center !important;
  }

  html.idrak-journal-route .dataTables_paginate .page-link {
    border-radius: 10px !important;
    border: 1px solid #E2E8F0 !important;
    color: #334155 !important;
    font-size: 12.5px !important;
    font-weight: 700 !important;
    padding: 6px 12px !important;
  }

  html.idrak-journal-route .dataTables_paginate .page-item.active .page-link {
    background: #2563EB !important;
    border-color: #2563EB !important;
    color: #FFFFFF !important;
  }

  /* Flagship Journal Cards List */
  #idrak-journal-cards-container,
  .jrm-cards-list {
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
  }

  .jrm-card {
    background: #FFFFFF !important;
    border-radius: 20px !important;
    border: 1px solid rgba(15, 23, 42, 0.07) !important;
    border-left: 4.5px solid #2563EB !important;
    box-shadow: 0 4px 16px rgba(15, 23, 42, 0.04) !important;
    padding: 14px 15px !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
    transition: transform 0.15s ease, box-shadow 0.15s ease !important;
    -webkit-tap-highlight-color: transparent !important;
  }

  .jrm-card:active {
    transform: scale(0.985) !important;
  }

  .jrm-card-top {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
  }

  .jrm-badges-left {
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
    flex-wrap: wrap !important;
  }

  .jrm-class-badge {
    background: linear-gradient(135deg, #081028 0%, #1E3A8A 65%, #2563EB 100%) !important;
    color: #FFFFFF !important;
    font-size: 11.5px !important;
    font-weight: 800 !important;
    padding: 3.5px 9px !important;
    border-radius: 8px !important;
    box-shadow: 0 2px 8px rgba(37, 99, 235, 0.22) !important;
  }

  .jrm-group-badge {
    background: #F1F5F9 !important;
    color: #334155 !important;
    border: 1px solid #E2E8F0 !important;
    font-size: 11px !important;
    font-weight: 700 !important;
    padding: 3px 8px !important;
    border-radius: 7px !important;
  }

  .jrm-hours-badge {
    background: #ECFDF5 !important;
    color: #047857 !important;
    border: 1px solid rgba(16, 185, 129, 0.22) !important;
    font-size: 11px !important;
    font-weight: 800 !important;
    padding: 3px 8px !important;
    border-radius: 8px !important;
    white-space: nowrap !important;
  }

  .jrm-subject-title {
    font-size: 15.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.25 !important;
    margin: 0 !important;
  }

  .jrm-teacher-row {
    font-size: 12px !important;
    color: #475569 !important;
    font-weight: 600 !important;
    display: flex !important;
    align-items: center !important;
    gap: 7px !important;
    padding-bottom: 10px !important;
    border-bottom: 1px solid #F1F5F9 !important;
  }

  .jrm-teacher-row i {
    color: #64748B !important;
    font-size: 11px !important;
  }

  .jrm-card-actions {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
    padding-top: 4px !important;
  }

  .jrm-btn-open {
    flex: 1 !important;
    height: 38px !important;
    border-radius: 12px !important;
    background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%) !important;
    color: #FFFFFF !important;
    font-size: 13px !important;
    font-weight: 800 !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 6px !important;
    text-decoration: none !important;
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.28) !important;
  }

  .jrm-btn-manage {
    height: 38px !important;
    padding: 0 13px !important;
    border-radius: 12px !important;
    background: #FFFBEB !important;
    color: #B45309 !important;
    border: 1px solid rgba(245, 158, 11, 0.25) !important;
    font-size: 12.5px !important;
    font-weight: 800 !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 5px !important;
    text-decoration: none !important;
  }

  .jrm-btn-fm {
    width: 38px !important;
    height: 38px !important;
    flex: 0 0 38px !important;
    border-radius: 12px !important;
    background: #EFF6FF !important;
    color: #2563EB !important;
    border: 1px solid rgba(37, 99, 235, 0.2) !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 14px !important;
    cursor: pointer !important;
  }

  .jrm-btn-open:active,
  .jrm-btn-manage:active,
  .jrm-btn-fm:active {
    transform: scale(0.96) !important;
  }

  .jrm-empty-card,
  .jrm-loading-card {
    background: #FFFFFF !important;
    border-radius: 20px !important;
    border: 1px dashed #CBD5E1 !important;
    padding: 36px 20px !important;
    text-align: center !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 10px !important;
  }

  .jrm-empty-icon {
    width: 52px !important;
    height: 52px !important;
    border-radius: 50% !important;
    background: #EFF6FF !important;
    color: #2563EB !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 22px !important;
  }

  .jrm-empty-title {
    font-size: 15px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    margin: 0 !important;
  }

  .jrm-empty-sub {
    font-size: 12px !important;
    color: #64748B !important;
    max-width: 260px !important;
  }

  /* =========================================================
     2. JURNAL DAXİLİ (/attendance/show) FLASGSHIP MOBILE REDESIGN
     ========================================================= */
  #idrak-journal-show-hero {
    background: linear-gradient(155deg, #081028 0%, #0D1B3E 52%, #13285C 100%) !important;
    color: #FFFFFF !important;
    padding: 16px 16px 18px 16px !important;
    margin: 0 0 14px 0 !important;
    border-radius: 0 0 26px 26px !important;
    box-shadow: 0 10px 28px rgba(8, 16, 40, 0.22) !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 12px !important;
    position: relative !important;
    overflow: hidden !important;
  }

  #idrak-journal-show-hero::before {
    content: '' !important;
    position: absolute !important;
    top: -40px !important;
    right: -40px !important;
    width: 150px !important;
    height: 150px !important;
    border-radius: 50% !important;
    background: radial-gradient(circle, rgba(59, 130, 246, 0.22) 0%, rgba(59, 130, 246, 0) 70%) !important;
    pointer-events: none !important;
  }

  .jsh-hero-top {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 10px !important;
    position: relative !important;
    z-index: 2 !important;
  }

  .jsh-back-btn {
    width: 38px !important;
    height: 38px !important;
    border-radius: 12px !important;
    background: rgba(255, 255, 255, 0.12) !important;
    backdrop-filter: blur(8px) !important;
    -webkit-backdrop-filter: blur(8px) !important;
    border: 1px solid rgba(255, 255, 255, 0.18) !important;
    color: #FFFFFF !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 15px !important;
    text-decoration: none !important;
    flex-shrink: 0 !important;
    transition: transform 0.15s ease !important;
    -webkit-tap-highlight-color: transparent !important;
  }

  .jsh-back-btn:active {
    transform: scale(0.94) !important;
  }

  .jsh-title-box {
    flex: 1 !important;
    min-width: 0 !important;
  }

  .jsh-title {
    font-size: 16.5px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    margin: 0 !important;
    line-height: 1.25 !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
  }

  .jsh-sub {
    font-size: 11.5px !important;
    color: rgba(255, 255, 255, 0.76) !important;
    margin-top: 2px !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
  }

  .jsh-hero-actions {
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
    flex-shrink: 0 !important;
  }

  .jsh-action-btn {
    height: 34px !important;
    padding: 0 10px !important;
    border-radius: 10px !important;
    background: rgba(255, 255, 255, 0.12) !important;
    backdrop-filter: blur(8px) !important;
    -webkit-backdrop-filter: blur(8px) !important;
    border: 1px solid rgba(255, 255, 255, 0.18) !important;
    color: #FFFFFF !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 5px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    cursor: pointer !important;
    transition: all 0.15s ease !important;
    text-decoration: none !important;
    -webkit-tap-highlight-color: transparent !important;
  }

  .jsh-action-btn:active {
    transform: scale(0.95) !important;
    background: rgba(255, 255, 255, 0.22) !important;
  }

  /* ── Interactive Calendar Month Switcher Bar ── */
  .jsh-calendar-bar {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    background: rgba(255, 255, 255, 0.12) !important;
    backdrop-filter: blur(12px) !important;
    -webkit-backdrop-filter: blur(12px) !important;
    border: 1px solid rgba(255, 255, 255, 0.2) !important;
    border-radius: 16px !important;
    padding: 5px 8px !important;
    position: relative !important;
    z-index: 2 !important;
    box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.12) !important;
  }

  .jsh-cal-nav-btn {
    width: 36px !important;
    height: 36px !important;
    border-radius: 11px !important;
    background: rgba(255, 255, 255, 0.14) !important;
    border: 1px solid rgba(255, 255, 255, 0.18) !important;
    color: #FFFFFF !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 14px !important;
    cursor: pointer !important;
    transition: all 0.15s ease !important;
    -webkit-tap-highlight-color: transparent !important;
  }

  .jsh-cal-nav-btn:active {
    transform: scale(0.92) !important;
    background: rgba(255, 255, 255, 0.3) !important;
  }

  .jsh-cal-center-btn {
    flex: 1 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 8px !important;
    background: transparent !important;
    border: none !important;
    color: #FFFFFF !important;
    font-size: 14px !important;
    font-weight: 800 !important;
    cursor: pointer !important;
    padding: 6px 10px !important;
    border-radius: 10px !important;
    transition: background 0.15s ease !important;
    -webkit-tap-highlight-color: transparent !important;
  }

  .jsh-cal-center-btn:active {
    background: rgba(255, 255, 255, 0.15) !important;
  }

  .jsh-cal-center-btn i.fa-calendar-alt {
    color: #60A5FA !important;
    font-size: 15px !important;
  }

  .jsh-cal-center-btn i.fa-chevron-down {
    color: rgba(255, 255, 255, 0.6) !important;
    font-size: 11px !important;
  }

  /* 3 Summary Chips */
  .jsh-hero-chips {
    display: grid !important;
    grid-template-columns: repeat(3, 1fr) !important;
    gap: 6px !important;
    position: relative !important;
    z-index: 2 !important;
  }

  .jsh-chip {
    background: rgba(255, 255, 255, 0.08) !important;
    border: 1px solid rgba(255, 255, 255, 0.12) !important;
    border-radius: 12px !important;
    padding: 6px 8px !important;
    text-align: center !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 1px !important;
  }

  .jsh-chip-val {
    font-size: 13.5px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    line-height: 1.1 !important;
  }

  .jsh-chip-lbl {
    font-size: 9.5px !important;
    font-weight: 700 !important;
    color: rgba(255, 255, 255, 0.72) !important;
    text-transform: uppercase !important;
    letter-spacing: 0.3px !important;
  }

  /* Swipe Hint Pill */
  .jsh-swipe-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    background: #EFF6FF !important;
    color: #1D4ED8 !important;
    border: 1px solid rgba(37, 99, 235, 0.2) !important;
    border-radius: 10px !important;
    padding: 5px 10px !important;
    font-size: 11px !important;
    font-weight: 700 !important;
    margin-bottom: 8px !important;
    animation: jshPulse 2.5s infinite !important;
  }

  @keyframes jshPulse {
    0%, 100% { opacity: 0.9; transform: scale(1); }
    50% { opacity: 1; transform: scale(1.02); }
  }

  /* =========================================================
     3. FLAGSHIP JOURNAL GRID MATRIX (CALENDAR ATTENDANCE TABLE)
     ========================================================= */
  body.idrak-journal-show-mobile .journal-container,
  body.idrak-journal-show-mobile .journal-wrapper {
    width: 100% !important;
    overflow-x: auto !important;
    overflow-y: auto !important;
    max-height: calc(100vh - 210px) !important;
    background-color: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.08) !important;
    border-radius: 20px !important;
    box-shadow: 0 6px 24px rgba(15, 23, 42, 0.05) !important;
    position: relative !important;
    -webkit-overflow-scrolling: touch !important;
    touch-action: pan-x pan-y !important;
  }

  body.idrak-journal-show-mobile .journal-grid {
    display: grid !important;
    gap: 0 !important;
    background-color: #FFFFFF !important;
    width: max-content !important;
    min-width: 100% !important;
  }

  /* Cells Core Styling */
  body.idrak-journal-show-mobile .journal-cell {
    background-color: #FFFFFF !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 12.5px !important;
    position: relative !important;
    box-sizing: border-box !important;
    border: 1px solid #E2E8F0 !important;
    height: 46px !important;
    min-width: 44px !important;
    transition: background-color 0.12s ease !important;
    -webkit-tap-highlight-color: transparent !important;
  }

  /* Fixed Headers & Sticky Left Columns */
  body.idrak-journal-show-mobile .header-cell {
    background-color: #0D1B3E !important;
    color: #FFFFFF !important;
    font-weight: 700 !important;
    z-index: 30 !important;
    height: auto !important;
    min-height: 58px !important;
    padding: 6px 2px !important;
    border-color: rgba(255, 255, 255, 0.12) !important;
  }

  body.idrak-journal-show-mobile .sticky-header {
    position: sticky !important;
    top: 0 !important;
    z-index: 50 !important;
  }

  body.idrak-journal-show-mobile .sticky-col {
    position: sticky !important;
    z-index: 40 !important;
    background-color: #FFFFFF !important;
  }

  /* Intersection Cell (Top + Left) */
  body.idrak-journal-show-mobile .sticky-header.sticky-col {
    z-index: 60 !important;
    background-color: #081028 !important;
    color: #FFFFFF !important;
    border-color: rgba(255, 255, 255, 0.15) !important;
  }

  /* Column 1: Order (#) */
  body.idrak-journal-show-mobile .order-cell,
  body.idrak-journal-show-mobile .order-header {
    left: 0 !important;
    width: 38px !important;
    min-width: 38px !important;
    max-width: 38px !important;
    text-align: center !important;
    font-weight: 700 !important;
    color: #64748B !important;
    font-size: 11.5px !important;
  }
  body.idrak-journal-show-mobile .order-header {
    color: #94A3B8 !important;
  }

  /* Column 2: Student Full Name */
  body.idrak-journal-show-mobile .student-cell,
  body.idrak-journal-show-mobile .student-header {
    left: 38px !important;
    width: 145px !important;
    min-width: 145px !important;
    max-width: 145px !important;
    justify-content: flex-start !important;
    padding: 0 10px !important;
    border-right: 2.5px solid #CBD5E1 !important;
    box-shadow: 4px 0 10px rgba(0, 0, 0, 0.05) !important;
  }

  body.idrak-journal-show-mobile .student-header {
    color: #FFFFFF !important;
    font-size: 11px !important;
    text-transform: uppercase !important;
    letter-spacing: 0.4px !important;
  }

  body.idrak-journal-show-mobile .student-cell {
    font-weight: 700 !important;
    color: #0F172A !important;
    font-size: 12px !important;
  }

  body.idrak-journal-show-mobile .student-name {
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    width: 100% !important;
  }

  /* Date Headers */
  body.idrak-journal-show-mobile .date-header {
    width: 46px !important;
    min-width: 46px !important;
    padding: 4px 2px !important;
  }

  body.idrak-journal-show-mobile .date-content {
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 2px !important;
    width: 100% !important;
  }

  body.idrak-journal-show-mobile .date-text {
    font-size: 13.5px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    line-height: 1 !important;
  }

  body.idrak-journal-show-mobile .date-lesson-badge {
    font-size: 9px !important;
    font-weight: 700 !important;
    color: rgba(255, 255, 255, 0.75) !important;
    background: rgba(255, 255, 255, 0.15) !important;
    padding: 1px 4px !important;
    border-radius: 5px !important;
    white-space: nowrap !important;
  }

  body.idrak-journal-show-mobile .delete-day-btn {
    font-size: 10px !important;
    color: #F87171 !important;
  }

  /* Body Grade & Attendance Cells */
  body.idrak-journal-show-mobile .grade-cell {
    font-weight: 700 !important;
    cursor: pointer !important;
    color: #0F172A !important;
    width: 46px !important;
    min-width: 46px !important;
    touch-action: manipulation !important;
  }

  body.idrak-journal-show-mobile .grade-cell:active {
    background-color: #EFF6FF !important;
    transform: scale(0.92) !important;
  }

  /* Status Colors / Badges */
  body.idrak-journal-show-mobile .bg-absent {
    background-color: #FEE2E2 !important;
    color: #DC2626 !important;
    font-weight: 800 !important;
    font-size: 12px !important;
  }

  body.idrak-journal-show-mobile .bg-late {
    background-color: #FEF3C7 !important;
    color: #D97706 !important;
    font-weight: 800 !important;
    font-size: 12px !important;
  }

  body.idrak-journal-show-mobile .bg-excused {
    background-color: #E0F2FE !important;
    color: #0284C7 !important;
    font-weight: 800 !important;
    font-size: 11.5px !important;
  }

  body.idrak-journal-show-mobile .bg-present {
    background-color: #FFFFFF !important;
    color: #94A3B8 !important;
  }

  body.idrak-journal-show-mobile .bg-grade {
    background-color: #EFF6FF !important;
    color: #1D4ED8 !important;
    font-weight: 800 !important;
    font-size: 14px !important;
  }

  body.idrak-journal-show-mobile .bg-exam {
    background-color: #FEF9C3 !important;
    color: #A16207 !important;
    font-weight: 800 !important;
  }

  body.idrak-journal-show-mobile .locked-cell {
    background-color: #F8FAFC !important;
    color: #CBD5E1 !important;
  }

  /* Legend Bar Below Grid */
  .jsh-legend-bar {
    display: flex !important;
    align-items: center !important;
    justify-content: space-around !important;
    background: #FFFFFF !important;
    border-radius: 14px !important;
    border: 1px solid rgba(15, 23, 42, 0.08) !important;
    padding: 8px 12px !important;
    margin-top: 10px !important;
    gap: 8px !important;
    flex-wrap: wrap !important;
  }

  .jsh-legend-item {
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    font-size: 11px !important;
    font-weight: 700 !important;
    color: #475569 !important;
  }

  .jsh-legend-dot {
    width: 12px !important;
    height: 12px !important;
    border-radius: 4px !important;
  }
  .jsh-legend-dot.absent { background: #DC2626 !important; }
  .jsh-legend-dot.late { background: #D97706 !important; }
  .jsh-legend-dot.excused { background: #0284C7 !important; }
  .jsh-legend-dot.grade { background: #2563EB !important; }

  /* =========================================================
     4. MONTH SELECTOR BOTTOM SHEET (POPUP PICKER)
     ========================================================= */
  #jsh-month-picker-sheet {
    display: none;
    position: fixed !important;
    bottom: 0 !important;
    left: 0 !important;
    right: 0 !important;
    background: #FFFFFF !important;
    border-radius: 26px 26px 0 0 !important;
    box-shadow: 0 -10px 40px rgba(0, 0, 0, 0.25) !important;
    z-index: 99998 !important;
    padding: 16px 18px calc(24px + env(safe-area-inset-bottom)) 18px !important;
    animation: jshSlideUp 0.25s cubic-bezier(0.16, 1, 0.3, 1) !important;
  }

  #jsh-month-picker-sheet.is-open {
    display: block !important;
  }

  #jsh-month-picker-backdrop {
    display: none;
    position: fixed !important;
    top: 0 !important;
    left: 0 !important;
    right: 0 !important;
    bottom: 0 !important;
    background: rgba(0, 0, 0, 0.45) !important;
    backdrop-filter: blur(4px) !important;
    -webkit-backdrop-filter: blur(4px) !important;
    z-index: 99997 !important;
  }

  #jsh-month-picker-backdrop.is-open {
    display: block !important;
  }

  @keyframes jshSlideUp {
    from { transform: translateY(100%); }
    to { transform: translateY(0); }
  }

  .jsh-mps-handle {
    width: 40px !important;
    height: 4.5px !important;
    border-radius: 3px !important;
    background: #CBD5E1 !important;
    margin: 0 auto 14px auto !important;
  }

  .jsh-mps-header {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    margin-bottom: 14px !important;
  }

  .jsh-mps-title {
    font-size: 16px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    margin: 0 !important;
  }

  .jsh-mps-close {
    width: 32px !important;
    height: 32px !important;
    border-radius: 50% !important;
    background: #F1F5F9 !important;
    border: none !important;
    color: #64748B !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    cursor: pointer !important;
  }

  .jsh-mps-months-grid {
    display: grid !important;
    grid-template-columns: repeat(3, 1fr) !important;
    gap: 8px !important;
    margin-bottom: 12px !important;
  }

  .jsh-mps-month-btn {
    height: 42px !important;
    border-radius: 12px !important;
    border: 1px solid #E2E8F0 !important;
    background: #F8FAFC !important;
    color: #1E293B !important;
    font-size: 13px !important;
    font-weight: 700 !important;
    cursor: pointer !important;
    transition: all 0.15s ease !important;
    -webkit-tap-highlight-color: transparent !important;
  }

  .jsh-mps-month-btn:active,
  .jsh-mps-month-btn.is-active {
    background: #2563EB !important;
    border-color: #2563EB !important;
    color: #FFFFFF !important;
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.28) !important;
  }

  /* =========================================================
     5. MODALS AS NATIVE BOTTOM SHEETS (Grade & Assignment)
     ========================================================= */
  .modal {
    z-index: 99995 !important;
  }
  .modal-backdrop {
    z-index: 99990 !important;
    pointer-events: none !important;
  }
  .modal-dialog {
    margin: 0 !important;
    position: fixed !important;
    left: 0 !important;
    right: 0 !important;
    bottom: 0 !important;
    max-width: 100% !important;
    width: 100% !important;
  }
  .modal-content {
    border-radius: 24px 24px 0 0 !important;
    border: none !important;
    max-height: 88vh !important;
    overflow-y: auto !important;
    padding-bottom: calc(90px + env(safe-area-inset-bottom)) !important;
    box-shadow: 0 -10px 40px rgba(0, 0, 0, 0.2) !important;
  }

  .modal-header {
    border-bottom: 1px solid #F1F5F9 !important;
    padding: 16px 20px !important;
  }

  .modal-title {
    font-size: 16px !important;
    font-weight: 800 !important;
  }

  /* Radio attendance buttons in modal */
  #gradeModal .att-radio + label {
    height: 42px !important;
    border-radius: 12px !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-weight: 700 !important;
    font-size: 13px !important;
  }
`;

export const JOURNAL_MOBILE_JS = `
  (function initJournalMobile() {
    var path = window.location.pathname || '';
    var isJournalShowPage = path.includes('/attendance/show');
    var isJournalManagePage = path.includes('/attendance/manage');
    var isJournalListPage = (path.includes('/operations/attendance') || path.includes('/attendance'))
      && !isJournalShowPage
      && !isJournalManagePage
      && !path.includes('/attendances');

    var escJ = function(s) {
      return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    };

    /* =========================================================
       1. JURNAL DAXİLİ (/attendance/show) FLASGSHIP ENHANCEMENTS
       ========================================================= */
    if (isJournalShowPage) {
      document.documentElement.classList.add('idrak-journal-show-route');
      document.body.classList.add('idrak-journal-show-mobile');

      initJournalShow();
      return;
    }

    function initJournalShow() {
      var pageContent = document.querySelector('.page-content');
      var containerFluid = pageContent ? pageContent.querySelector('.container-fluid') : null;
      if (!pageContent && !containerFluid) return;

      var origHeader = containerFluid ? containerFluid.querySelector('.d-flex.justify-content-between.align-items-center.mb-4') : null;
      var origForm = document.querySelector('form[action*="show"]') || (origHeader ? origHeader.querySelector('form') : null);

      // Extract month and year
      var currentMonth = 1;
      var currentYear = 2026;
      if (origForm) {
        var mSel = origForm.querySelector('select[name="month"]');
        var ySel = origForm.querySelector('select[name="year"]');
        if (mSel && mSel.value) currentMonth = parseInt(mSel.value, 10);
        if (ySel && ySel.value) currentYear = parseInt(ySel.value, 10);
      } else {
        var uParams = new URLSearchParams(window.location.search);
        if (uParams.get('month')) currentMonth = parseInt(uParams.get('month'), 10);
        if (uParams.get('year')) currentYear = parseInt(uParams.get('year'), 10);
      }

      var monthNamesAz = [
        'Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'İyun',
        'İyul', 'Avqust', 'Sentyabr', 'Oktyabr', 'Noyabr', 'Dekabr'
      ];
      var monthLabel = monthNamesAz[currentMonth - 1] || 'Ay';

      var titleText = 'Elektron Jurnal';
      var teacherText = '';
      var roomText = '';
      var backUrl = '/panel/academic/operations/attendance';

      if (origHeader) {
        var h4 = origHeader.querySelector('h4');
        if (h4) titleText = (h4.textContent || '').trim().replace(/\\s+/g, ' ');
        var p = origHeader.querySelector('p');
        if (p) {
          teacherText = (p.textContent || '').trim().replace(/\\s+/g, ' ');
        }
        var backLink = origHeader.querySelector('a[href*="attendance"]');
        if (backLink && backLink.href) backUrl = backLink.href;

        // Clean room text
        var roomSpan = origHeader.querySelector('.badge:has(.fa-door-open)') || origHeader.querySelector('i.fa-door-open');
        if (roomSpan && roomSpan.parentElement) {
          roomText = (roomSpan.parentElement.textContent || '').trim();
        }

        // Hide desktop header safely
        origHeader.style.display = 'none';
      }

      // Count students and scheduled days from grid
      var studentRows = document.querySelectorAll('.student-cell');
      var studentCount = studentRows ? studentRows.length : 0;
      var dateHeaders = document.querySelectorAll('.date-header');
      var dateCount = dateHeaders ? dateHeaders.length : 0;

      // Build Flagship Hero Header if not exists
      if (!document.getElementById('idrak-journal-show-hero')) {
        var hero = document.createElement('div');
        hero.id = 'idrak-journal-show-hero';
        hero.innerHTML = ''
          + '<div class="jsh-hero-top">'
          + '  <a href="' + escJ(backUrl) + '" class="jsh-back-btn" title="Geri"><i class="fas fa-arrow-left"></i></a>'
          + '  <div class="jsh-title-box">'
          + '    <h3 class="jsh-title"><i class="fas fa-book-reader" style="color:#60A5FA;font-size:15px;"></i> ' + escJ(titleText) + '</h3>'
          + '    <div class="jsh-sub">'
          + '      <span><i class="fas fa-chalkboard-teacher"></i> ' + escJ(teacherText || 'Davamiyyət') + '</span>'
          + (roomText ? '      <span>• <i class="fas fa-door-open"></i> ' + escJ(roomText) + '</span>' : '')
          + '    </div>'
          + '  </div>'
          + '  <div class="jsh-hero-actions">'
          + '    <button type="button" class="jsh-action-btn" id="jsh-recreate-btn" title="Cədvəli Bərpa Et"><i class="fas fa-sync-alt"></i><span>Bərpa</span></button>'
          + '  </div>'
          + '</div>'
          + '<!-- Interactive Calendar Bar -->'
          + '<div class="jsh-calendar-bar">'
          + '  <button type="button" class="jsh-cal-nav-btn" id="jsh-cal-prev" title="Əvvəlki Ay"><i class="fas fa-chevron-left"></i></button>'
          + '  <button type="button" class="jsh-cal-center-btn" id="jsh-cal-picker-trigger">'
          + '    <i class="far fa-calendar-alt"></i>'
          + '    <span>' + escJ(monthLabel + ' ' + currentYear) + '</span>'
          + '    <i class="fas fa-chevron-down"></i>'
          + '  </button>'
          + '  <button type="button" class="jsh-cal-nav-btn" id="jsh-cal-next" title="Növbəti Ay"><i class="fas fa-chevron-right"></i></button>'
          + '</div>'
          + '<!-- 3 Summary Chips -->'
          + '<div class="jsh-hero-chips">'
          + '  <div class="jsh-chip">'
          + '    <span class="jsh-chip-val">' + studentCount + '</span>'
          + '    <span class="jsh-chip-lbl">Şagird</span>'
          + '  </div>'
          + '  <div class="jsh-chip">'
          + '    <span class="jsh-chip-val">' + dateCount + '</span>'
          + '    <span class="jsh-chip-lbl">Dərs Günü</span>'
          + '  </div>'
          + '  <div class="jsh-chip">'
          + '    <span class="jsh-chip-val">' + escJ(monthLabel) + '</span>'
          + '    <span class="jsh-chip-lbl">Aktiv Ay</span>'
          + '  </div>'
          + '</div>';

        if (pageContent) {
          pageContent.insertBefore(hero, pageContent.firstChild);
        }

        // Add Month Picker Bottom Sheet & Backdrop
        var sheetHtml = ''
          + '<div id="jsh-month-picker-backdrop"></div>'
          + '<div id="jsh-month-picker-sheet">'
          + '  <div class="jsh-mps-handle"></div>'
          + '  <div class="jsh-mps-header">'
          + '    <h4 class="jsh-mps-title"><i class="far fa-calendar-alt text-primary me-2"></i>Tədris Ayını Seçin</h4>'
          + '    <button type="button" class="jsh-mps-close" id="jsh-mps-close-btn">✕</button>'
          + '  </div>'
          + '  <div class="jsh-mps-months-grid">'
          + monthNamesAz.map(function(mName, mIdx) {
              var mNum = mIdx + 1;
              var isAct = (mNum === currentMonth) ? ' is-active' : '';
              return '<button type="button" class="jsh-mps-month-btn' + isAct + '" data-month="' + mNum + '">' + mName + '</button>';
            }).join('')
          + '  </div>'
          + '</div>';

        document.body.insertAdjacentHTML('beforeend', sheetHtml);

        // Wire Recreate Schedule Button
        var recreateBtn = document.getElementById('jsh-recreate-btn');
        if (recreateBtn) {
          recreateBtn.addEventListener('click', function() {
            if (typeof window.recreateSchedules === 'function') {
              window.recreateSchedules();
            } else {
              var origRecreate = document.querySelector('button[onclick*="recreateSchedules()"]');
              if (origRecreate) origRecreate.click();
            }
          });
        }

        // Helper to jump to a specific month & year
        var navigateToMonth = function(newMonth, newYear) {
          var y = newYear || currentYear;
          var m = newMonth;
          if (m < 1) { m = 12; y--; }
          else if (m > 12) { m = 1; y++; }

          if (origForm) {
            var mSel = origForm.querySelector('select[name="month"]');
            var ySel = origForm.querySelector('select[name="year"]');
            if (mSel) mSel.value = m;
            if (ySel) ySel.value = y;
            origForm.submit();
          } else {
            var curUrl = new URL(window.location.href);
            curUrl.searchParams.set('month', m);
            curUrl.searchParams.set('year', y);
            window.location.href = curUrl.toString();
          }
        };

        // Wire Prev & Next Buttons
        var prevBtn = document.getElementById('jsh-cal-prev');
        var nextBtn = document.getElementById('jsh-cal-next');
        if (prevBtn) {
          prevBtn.addEventListener('click', function() { navigateToMonth(currentMonth - 1); });
        }
        if (nextBtn) {
          nextBtn.addEventListener('click', function() { navigateToMonth(currentMonth + 1); });
        }

        // Wire Month Picker Sheet
        var sheetEl = document.getElementById('jsh-month-picker-sheet');
        var backdropEl = document.getElementById('jsh-month-picker-backdrop');
        var triggerBtn = document.getElementById('jsh-cal-picker-trigger');
        var closeBtn = document.getElementById('jsh-mps-close-btn');

        var openSheet = function() {
          if (sheetEl) sheetEl.classList.add('is-open');
          if (backdropEl) backdropEl.classList.add('is-open');
        };
        var closeSheet = function() {
          if (sheetEl) sheetEl.classList.remove('is-open');
          if (backdropEl) backdropEl.classList.remove('is-open');
        };

        if (triggerBtn) triggerBtn.addEventListener('click', openSheet);
        if (closeBtn) closeBtn.addEventListener('click', closeSheet);
        if (backdropEl) backdropEl.addEventListener('click', closeSheet);

        // Wire Month Buttons in sheet
        var monthBtns = document.querySelectorAll('.jsh-mps-month-btn');
        monthBtns.forEach(function(b) {
          b.addEventListener('click', function() {
            var selectedM = parseInt(b.getAttribute('data-month'), 10);
            closeSheet();
            navigateToMonth(selectedM);
          });
        });
      }

      // Add Swipe Hint Pill and Legend above/below journal table
      var journalContainer = document.querySelector('.journal-container');
      if (journalContainer && !document.querySelector('.jsh-swipe-pill')) {
        var swipePill = document.createElement('div');
        swipePill.className = 'jsh-swipe-pill';
        swipePill.innerHTML = '<i class="fas fa-arrows-alt-h"></i> Cədvəli sağa-sola sürüşdürün';
        journalContainer.parentNode.insertBefore(swipePill, journalContainer);

        var legend = document.createElement('div');
        legend.className = 'jsh-legend-bar';
        legend.innerHTML = ''
          + '<div class="jsh-legend-item"><span class="jsh-legend-dot absent"></span> Q — Qayıb</div>'
          + '<div class="jsh-legend-item"><span class="jsh-legend-dot late"></span> G — Gecikir</div>'
          + '<div class="jsh-legend-item"><span class="jsh-legend-dot excused"></span> Ü — Üzrlü</div>'
          + '<div class="jsh-legend-item"><span class="jsh-legend-dot grade"></span> 5 — Qiymət</div>';
        journalContainer.parentNode.insertBefore(legend, journalContainer.nextSibling);
      }
    }

    /* =========================================================
       2. ELEKTRON JURNAL SİYAHISI (/operations/attendance)
       ========================================================= */
    if (!isJournalListPage) return;

    document.documentElement.classList.add('idrak-journal-route');
    document.body.classList.add('idrak-journal-mobile');

    var jTable = document.getElementById('journal_table') || document.querySelector('table#journal_table');
    if (!jTable) {
      var checkTableTimer = setInterval(function() {
        jTable = document.getElementById('journal_table') || document.querySelector('table#journal_table');
        if (jTable) {
          clearInterval(checkTableTimer);
          initJournalList();
        }
      }, 50);
      setTimeout(function() { clearInterval(checkTableTimer); }, 10000);
      return;
    }

    initJournalList();

    function initJournalList() {
      var jPage = document.querySelector('.page-content');
      var jContainer = jPage ? jPage.querySelector('.container-fluid') : null;

      var filterForm = document.getElementById('journal-filter-form');
      var filtersOpen = false;
      var currentSearch = '';
      var isRendering = false;

      // Safe DataTable API accessor
      var jDtApi = null;
      var getDt = function() {
        if (jDtApi) return jDtApi;
        try {
          if (window.jQuery && window.jQuery.fn && window.jQuery.fn.DataTable) {
            if (window.jQuery.fn.dataTable && window.jQuery.fn.dataTable.ext) {
              window.jQuery.fn.dataTable.ext.errMode = 'none';
            }
            if (window.jQuery.fn.dataTable.isDataTable(jTable)) {
              jDtApi = window.jQuery(jTable).DataTable({ retrieve: true });
            }
          }
        } catch (e) { jDtApi = null; }
        return jDtApi;
      };

      // Hide raw desktop Fors-Major button safely
      var rawFmBtn = document.querySelector('button[onclick*="openForceMajeureModal()"]');
      if (rawFmBtn) {
        var pWrap = rawFmBtn.closest('.d-flex.justify-content-between') || rawFmBtn.parentElement;
        if (pWrap) pWrap.style.display = 'none';
      }

      // ── BUILD 2026-2027 SEAMLESS DARK HEADER ──
      if ((jPage || jContainer) && !document.getElementById('idrak-journal-dark-header')) {
        var classSelect = document.getElementById('journal-class-select');
        var activeClassLabel = 'Bütün Siniflər';
        if (classSelect && classSelect.selectedIndex >= 0 && classSelect.value) {
          activeClassLabel = classSelect.options[classSelect.selectedIndex].textContent.trim();
        }

        var darkHdr = document.createElement('div');
        darkHdr.id = 'idrak-journal-dark-header';
        darkHdr.innerHTML = ''
          + '<div class="jrm-dh-top">'
          + '  <div class="jrm-dh-title-wrap">'
          + '    <div class="jrm-dh-icon"><i class="fas fa-book-open"></i></div>'
          + '    <div class="jrm-dh-titles">'
          + '      <h3 class="jrm-dh-title">Elektron Jurnal</h3>'
          + '      <div class="jrm-dh-sub">Davamiyyət və Qiymətləndirmə</div>'
          + '    </div>'
          + '  </div>'
          + '  <div class="jrm-dh-actions">'
          + '    <button type="button" class="jrm-dh-btn" id="jrm-batch-fm-btn" title="Fors-Major Toplu"><i class="fas fa-exclamation-triangle"></i><span>Fors-Major</span></button>'
          + (filterForm ? '<button type="button" class="jrm-dh-btn" id="jrm-filter-toggle"><i class="fas fa-sliders-h"></i><span>Filtr</span></button>' : '')
          + '    <button type="button" class="jrm-dh-btn icon-only" id="jrm-refresh-btn" title="Yenilə"><i class="fas fa-sync-alt"></i></button>'
          + '  </div>'
          + '</div>'
          + '<div class="jrm-dh-kpis">'
          + '  <div class="jrm-dh-kpi">'
          + '    <span class="jrm-dh-kpi-val" id="jrm-kpi-total">0</span>'
          + '    <span class="jrm-dh-kpi-lbl">Cəmi Jurnal</span>'
          + '  </div>'
          + '  <div class="jrm-dh-kpi">'
          + '    <span class="jrm-dh-kpi-val" id="jrm-kpi-class">' + escJ(activeClassLabel) + '</span>'
          + '    <span class="jrm-dh-kpi-lbl">Sinif</span>'
          + '  </div>'
          + '  <div class="jrm-dh-kpi">'
          + '    <span class="jrm-dh-kpi-val" id="jrm-kpi-week">Cari</span>'
          + '    <span class="jrm-dh-kpi-lbl">Tədris Həftəsi</span>'
          + '  </div>'
          + '</div>'
          + '<div class="jrm-dh-search">'
          + '  <i class="fas fa-search"></i>'
          + '  <input type="text" id="jrm-quick-search" placeholder="Fənn, müəllim və ya sinif axtar..." />'
          + '  <button type="button" class="jrm-dh-search-clear" id="jrm-search-clear">✕</button>'
          + '</div>';

        if (jPage) {
          jPage.insertBefore(darkHdr, jPage.firstChild);
        } else if (jContainer) {
          jContainer.insertBefore(darkHdr, jContainer.firstChild);
        }

        // Wire Fors-Major Batch Top Button
        var fmBatchBtn = document.getElementById('jrm-batch-fm-btn');
        if (fmBatchBtn) {
          fmBatchBtn.addEventListener('click', function() {
            if (typeof window.openForceMajeureModal === 'function') {
              window.openForceMajeureModal();
            } else {
              var realBtn = document.querySelector('button[onclick*="openForceMajeureModal()"]');
              if (realBtn) realBtn.click();
            }
          });
        }

        // Wire Filter Toggle
        var fBtn = document.getElementById('jrm-filter-toggle');
        if (fBtn && filterForm) {
          fBtn.addEventListener('click', function() {
            filtersOpen = !filtersOpen;
            document.body.classList.toggle('jrm-filters-open', filtersOpen);
            fBtn.classList.toggle('is-active', filtersOpen);
          });
        }

        // Wire Refresh button
        var refreshBtn = document.getElementById('jrm-refresh-btn');
        if (refreshBtn) {
          refreshBtn.addEventListener('click', function() {
            var dt = getDt();
            if (dt && dt.ajax && typeof dt.ajax.reload === 'function') {
              refreshBtn.classList.add('spinning');
              dt.ajax.reload(function() {
                refreshBtn.classList.remove('spinning');
                setTimeout(renderJournalCards, 60);
              }, false);
            } else {
              window.location.reload();
            }
          });
        }

        // Wire Quick Search
        var qSearch = document.getElementById('jrm-quick-search');
        var clearBtn = document.getElementById('jrm-search-clear');
        var debounceTimer = null;

        var applySearch = function(val) {
          currentSearch = val;
          if (clearBtn) clearBtn.classList.toggle('is-visible', !!val);
          clearTimeout(debounceTimer);
          debounceTimer = setTimeout(function() {
            renderJournalCards();
            var dt = getDt();
            if (dt && typeof dt.search === 'function') {
              try { dt.search(val).draw(); } catch (e) {}
            }
          }, 180);
        };

        if (qSearch) {
          qSearch.addEventListener('input', function() { applySearch(qSearch.value); });
        }
        if (clearBtn && qSearch) {
          clearBtn.addEventListener('click', function() {
            qSearch.value = '';
            applySearch('');
          });
        }
      }

      // ── CREATE JOURNAL CARDS CONTAINER ──
      var cardsContainer = document.getElementById('idrak-journal-cards-container');
      if (!cardsContainer) {
        cardsContainer = document.createElement('div');
        cardsContainer.id = 'idrak-journal-cards-container';
        cardsContainer.className = 'jrm-cards-list';
        var tableWrap = jTable.closest('.card') || jTable.closest('.datatable-responsive-container');
        if (tableWrap && tableWrap.parentNode) {
          tableWrap.parentNode.insertBefore(cardsContainer, tableWrap);
        } else if (jContainer) {
          jContainer.appendChild(cardsContainer);
        }
      }

      // Helper to safely get cell by class or index
      function getJournalCell(tr, className, offsetIdx) {
        if (className) {
          var el = tr.querySelector('.' + className);
          if (el) return el;
        }
        var tds = tr.querySelectorAll('td');
        if (!tds || tds.length === 0) return null;
        var hasCheckbox = tds[0] && (tds[0].querySelector('input[type="checkbox"]') || tds[0].classList.contains('col-checkbox'));
        var actualIdx = (hasCheckbox ? 1 : 0) + offsetIdx;
        return tds[actualIdx] || null;
      }

      // ── RENDER JOURNAL CARDS FROM LIVE TABLE ──
      function renderJournalCards() {
        if (!cardsContainer || isRendering) return;
        isRendering = true;

        try {
          var tbody = jTable.querySelector('tbody');
          if (!tbody) {
            isRendering = false;
            return;
          }

          var trs = tbody.querySelectorAll('tr');

          // Check if table is loading
          var emptyTd = tbody.querySelector('.dataTables_empty');
          var isLoading = false;
          if (emptyTd) {
            var txt = (emptyTd.textContent || '').trim().toLowerCase();
            if (txt.includes('yüklənir') || txt.includes('loading') || txt.includes('processing') || tbody.querySelector('.spinner-border') || document.querySelector('.dt-processing-box')) {
              isLoading = true;
            }
          }

          if (isLoading) {
            cardsContainer.innerHTML = ''
              + '<div class="jrm-loading-card">'
              + '  <div class="spinner-border text-primary" role="status" style="width:2.2rem;height:2.2rem;border-width:0.22em;"></div>'
              + '  <div style="font-size:13.5px;font-weight:700;color:#334155;">Jurnallar yüklənir...</div>'
              + '</div>';
            isRendering = false;
            return;
          }

          var cardsHtml = [];
          var validCount = 0;
          var q = (currentSearch || '').toLowerCase().trim();

          for (var i = 0; i < trs.length; i++) {
            var tr = trs[i];
            if (tr.classList.contains('dataTables_empty') || tr.querySelector('.dataTables_empty')) continue;

            var tds = tr.querySelectorAll('td');
            if (tds.length < 4) continue;

            var tdClass = getJournalCell(tr, 'col-class_name', 1) || getJournalCell(tr, 'col-class', 1);
            var tdGroup = getJournalCell(tr, 'col-class_group_name', 2) || getJournalCell(tr, 'col-group', 2);
            var tdSubject = getJournalCell(tr, 'col-subject_title', 3) || getJournalCell(tr, 'col-subject', 3);
            var tdTeacher = getJournalCell(tr, 'col-teachers_list', 4) || getJournalCell(tr, 'col-teacher', 4) || getJournalCell(tr, 'col-teachers', 4);
            var tdHours = getJournalCell(tr, 'col-total_hours', 5) || getJournalCell(tr, 'col-hours', 5);

            var className = (tdClass && tdClass.textContent ? tdClass.textContent : '').replace(/\\s+/g, ' ').trim();
            var groupName = (tdGroup && tdGroup.textContent ? tdGroup.textContent : '').replace(/\\s+/g, ' ').trim();
            var subjectTitle = (tdSubject && tdSubject.textContent ? tdSubject.textContent : '').replace(/\\s+/g, ' ').trim();
            var teachers = (tdTeacher && tdTeacher.textContent ? tdTeacher.textContent : '').replace(/\\s+/g, ' ').trim();
            var totalHours = (tdHours && tdHours.textContent ? tdHours.textContent : '').replace(/\\s+/g, ' ').trim();

            if (!subjectTitle && !className) continue;

            // Search filtering
            if (q) {
              var searchHaystack = (className + ' ' + groupName + ' ' + subjectTitle + ' ' + teachers).toLowerCase();
              if (!searchHaystack.includes(q)) continue;
            }

            validCount++;

            var openLink = tr.querySelector('a[href*="/attendance/show"]');
            var manageLink = tr.querySelector('a[href*="/attendance/manage"]');
            var fmBtn = tr.querySelector('button[onclick*="openForceMajeureModal"]');

            var openHref = openLink ? (openLink.getAttribute('href') || '') : '';
            var manageHref = manageLink ? (manageLink.getAttribute('href') || '') : '';

            var cardHtml = ''
              + '<div class="jrm-card" data-jrm-idx="' + i + '">'
              + '  <div class="jrm-card-top">'
              + '    <div class="jrm-badges-left">'
              + '      <span class="jrm-class-badge">' + escJ(className) + '</span>'
              + (groupName && groupName !== '-' && groupName !== '—' ? '      <span class="jrm-group-badge">' + escJ(groupName) + '</span>' : '')
              + '    </div>'
              + (totalHours ? '    <span class="jrm-hours-badge"><i class="far fa-clock me-1"></i>' + escJ(totalHours) + '</span>' : '')
              + '  </div>'
              + '  <h4 class="jrm-subject-title">' + escJ(subjectTitle) + '</h4>'
              + '  <div class="jrm-teacher-row"><i class="fas fa-chalkboard-teacher"></i> <span>' + escJ(teachers || 'Müəllim təyin edilməyib') + '</span></div>'
              + '  <div class="jrm-card-actions">'
              + (openHref ? '    <a href="' + escJ(openHref) + '" class="jrm-btn-open"><i class="fas fa-table"></i> Jurnalı Aç</a>' : '')
              + (manageHref ? '    <a href="' + escJ(manageHref) + '" class="jrm-btn-manage"><i class="fas fa-cog"></i> İdarə</a>' : '')
              + (fmBtn ? '    <button type="button" class="jrm-btn-fm" data-fm-idx="' + i + '" title="Fors-Major"><i class="fas fa-exclamation-triangle"></i></button>' : '')
              + '  </div>'
              + '</div>';

            cardsHtml.push(cardHtml);
          }

          if (validCount === 0) {
            cardsContainer.innerHTML = ''
              + '<div class="jrm-empty-card">'
              + '  <div class="jrm-empty-icon"><i class="fas fa-book-open"></i></div>'
              + '  <h4 class="jrm-empty-title">Jurnal tapılmadı</h4>'
              + '  <p class="jrm-empty-sub">Filtr bölməsindən sinif, müəllim və ya fənni dəyişərək yenidən yoxlayın.</p>'
              + '</div>';
          } else {
            cardsContainer.innerHTML = cardsHtml.join('');
          }

          // Sync KPIs
          var dt = getDt();
          var totalRecords = dt && dt.page && dt.page.info ? dt.page.info().recordsTotal : validCount;
          var totalKpiEl = document.getElementById('jrm-kpi-total');
          if (totalKpiEl) totalKpiEl.textContent = String(totalRecords || validCount);

          var classSelect = document.getElementById('journal-class-select');
          var classKpiEl = document.getElementById('jrm-kpi-class');
          if (classKpiEl && classSelect && classSelect.selectedIndex >= 0 && classSelect.value) {
            classKpiEl.textContent = classSelect.options[classSelect.selectedIndex].textContent.trim();
          }

          // Wire Fors-Major individual buttons on cards
          var fmBtns = cardsContainer.querySelectorAll('[data-fm-idx]');
          fmBtns.forEach(function(b) {
            b.addEventListener('click', function(e) {
              e.stopPropagation();
              var idx = parseInt(b.getAttribute('data-fm-idx'), 10);
              var origTr = trs[idx];
              if (origTr) {
                var realFm = origTr.querySelector('button[onclick*="openForceMajeureModal"]');
                if (realFm) {
                  if (window.jQuery) window.jQuery(realFm).trigger('click');
                  else realFm.click();
                }
              }
            });
          });
        } finally {
          isRendering = false;
        }
      }

      // Initial render attempt
      renderJournalCards();

      // Hook DataTables draw and xhr events
      if (window.jQuery) {
        window.jQuery(document).on('draw.dt', function(e, settings) {
          if (settings && (settings.sTableId === 'journal_table' || settings.nTable === jTable || (settings.sInstance && settings.sInstance.includes('journal')))) {
            setTimeout(renderJournalCards, 30);
          }
        });
        window.jQuery(document).on('xhr.dt', function(e, settings) {
          if (settings && (settings.sTableId === 'journal_table' || settings.nTable === jTable || (settings.sInstance && settings.sInstance.includes('journal')))) {
            setTimeout(renderJournalCards, 50);
          }
        });
      }

      // Observe jTable changes
      var jObs = new MutationObserver(function() {
        renderJournalCards();
      });
      jObs.observe(jTable, { childList: true, subtree: true });

      if (jTable.parentNode) {
        jObs.observe(jTable.parentNode, { childList: true, subtree: true });
      }

      // Polling fallback: check for rows as soon as AJAX completes (up to 15s)
      var pAttempts = 0;
      var pInterval = setInterval(function() {
        pAttempts++;
        var rows = jTable.querySelectorAll('tbody tr');
        var hasRows = false;
        for (var r = 0; r < rows.length; r++) {
          if (!rows[r].classList.contains('dataTables_empty') && !rows[r].querySelector('.dataTables_empty')) {
            hasRows = true;
            break;
          }
        }
        if (hasRows) {
          renderJournalCards();
          if (cardsContainer.querySelectorAll('.jrm-card').length > 0) {
            clearInterval(pInterval);
          }
        }
        if (pAttempts >= 40) clearInterval(pInterval);
      }, 350);
    }
  })();
`;
