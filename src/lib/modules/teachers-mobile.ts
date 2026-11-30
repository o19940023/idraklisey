/**
 * 2026-2027 Flagship Native Mobile Module — Müəllimlər (Teacher Management & Profile)
 *
 * Covers ALL Teacher Management screens + Modals & Bottom Sheets:
 * 1. /panel/academic/teachers/teachers            (Teachers List + Dynamic Cards + Filters + Bulk/Single Schedule PDF)
 * 2. /panel/academic/teachers/teachers/:id/profile (Teacher Profile, Homeroom Assignments, Subjects, Color & Unavailability Matrix)
 * 3. /panel/academic/teachers/teachers/workload*  (Workload Reports)
 *
 * 100% Mobile-Only, zero changes to Laravel backend code.
 */

export const TEACHERS_MOBILE_CSS = `
  /* =========================================================
     MÜƏLLİMLƏR (TEACHERS) — ZERO-GAP CANVAS & BASE LAYOUT
     ========================================================= */
  html.idrak-teachers-route,
  html.idrak-teachers-route body,
  body.idrak-teachers-page,
  html.idrak-teacher-profile-route,
  html.idrak-teacher-profile-route body {
    background: #F4F7FC !important;
    overflow-x: hidden !important;
  }

  html.idrak-teachers-route .page-content,
  .page-content.idrak-tc-page,
  html.idrak-teacher-profile-route .page-content {
    padding: 0 0 calc(120px + env(safe-area-inset-bottom)) 0 !important;
    margin: 0 !important;
    background: #F4F7FC !important;
  }

  html.idrak-teachers-route .page-content > .container-fluid,
  .page-content.idrak-tc-page > .container-fluid,
  html.idrak-teacher-profile-route .page-content > .container-fluid {
    padding: 0 12px 16px 12px !important;
    margin: 0 !important;
    max-width: 100% !important;
  }

  /* Hide desktop page title box & breadcrumbs */
  html.idrak-teachers-route .page-title-box,
  html.idrak-teacher-profile-route .page-title-box,
  .idrak-tc-orig-header {
    display: none !important;
  }

  /* =========================================================
     SEAMLESS 2026-2027 MIDNIGHT NAVY CURVED HEADER
     ========================================================= */
  #idrak-teachers-dark-header {
    background: linear-gradient(155deg, #081028 0%, #0D1B3E 52%, #13285C 100%) !important;
    color: #FFFFFF !important;
    padding: 16px 16px 20px 16px !important;
    margin: 0 0 14px 0 !important;
    border-radius: 0 0 26px 26px !important;
    box-shadow: 0 10px 28px rgba(8, 16, 40, 0.22) !important;
    position: relative !important;
    overflow: hidden !important;
  }

  #idrak-teachers-dark-header::before {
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

  #idrak-teachers-dark-header::after {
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

  .itc-dh-top {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 10px !important;
    margin-bottom: 14px !important;
    position: relative !important;
    z-index: 2 !important;
  }

  .itc-dh-title-wrap {
    display: flex !important;
    align-items: center !important;
    gap: 10px !important;
    min-width: 0 !important;
  }

  .itc-dh-icon {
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

  .itc-dh-titles {
    min-width: 0 !important;
  }

  .itc-dh-title {
    font-size: 18px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    margin: 0 !important;
    line-height: 1.2 !important;
    letter-spacing: -0.2px !important;
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
  }

  .itc-dh-sub {
    font-size: 11.5px !important;
    font-weight: 500 !important;
    color: rgba(255, 255, 255, 0.72) !important;
    margin-top: 2px !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .itc-dh-actions {
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
    flex-shrink: 0 !important;
  }

  .itc-dh-btn {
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
    text-decoration: none !important;
  }

  .itc-dh-btn.icon-only {
    width: 36px !important;
    padding: 0 !important;
  }

  .itc-dh-btn:active,
  .itc-dh-btn.is-active {
    background: rgba(255, 255, 255, 0.26) !important;
    border-color: rgba(255, 255, 255, 0.35) !important;
    transform: scale(0.96) !important;
  }

  .itc-dh-btn.spinning i {
    animation: itcSpin 0.8s linear infinite !important;
  }

  @keyframes itcSpin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  /* 3 KPI Stats Grid */
  .itc-dh-kpis {
    display: grid !important;
    grid-template-columns: repeat(3, 1fr) !important;
    gap: 8px !important;
    margin-bottom: 12px !important;
    position: relative !important;
    z-index: 2 !important;
  }

  .itc-dh-kpi {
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
    transition: all 0.2s ease !important;
  }

  .itc-dh-kpi-val {
    font-size: 16px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    line-height: 1.1 !important;
  }

  .itc-dh-kpi-lbl {
    font-size: 10px !important;
    font-weight: 700 !important;
    color: rgba(255, 255, 255, 0.72) !important;
    text-transform: uppercase !important;
    letter-spacing: 0.3px !important;
  }

  /* Dark Glass Search Bar */
  .itc-dh-search {
    position: relative !important;
    z-index: 2 !important;
  }

  .itc-dh-search i.fa-search {
    position: absolute !important;
    left: 14px !important;
    top: 50% !important;
    transform: translateY(-50%) !important;
    color: rgba(255, 255, 255, 0.5) !important;
    font-size: 13.5px !important;
    pointer-events: none !important;
  }

  .itc-dh-search input {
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

  .itc-dh-search input::placeholder {
    color: rgba(255, 255, 255, 0.55) !important;
    font-weight: 500 !important;
  }

  .itc-dh-search input:focus {
    background: rgba(255, 255, 255, 0.18) !important;
    border-color: rgba(96, 165, 250, 0.6) !important;
    box-shadow: 0 0 0 3px rgba(96, 165, 250, 0.2) !important;
  }

  .itc-dh-search-clear {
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
    padding: 0 !important;
  }

  .itc-dh-search-clear.is-visible {
    display: flex !important;
  }

  /* =========================================================
     COLLAPSIBLE FILTER & BULK PRINT CARD
     ========================================================= */
  .idrak-teachers-filter-card {
    background: #FFFFFF !important;
    border-radius: 20px !important;
    border: 1px solid rgba(15, 23, 42, 0.08) !important;
    box-shadow: 0 4px 18px rgba(15, 23, 42, 0.05) !important;
    margin-bottom: 12px !important;
    overflow: hidden !important;
    transition: all 0.25s ease !important;
  }

  .idrak-teachers-filter-card.is-collapsed {
    display: none !important;
  }

  .idrak-teachers-filter-card .card-header {
    background: #F8FAFC !important;
    border-bottom: 1px solid #EDF2F7 !important;
    padding: 12px 14px !important;
  }

  .idrak-teachers-filter-card .card-body {
    padding: 14px !important;
  }

  .idrak-teachers-filter-card .form-label {
    font-size: 11.5px !important;
    font-weight: 700 !important;
    color: #475569 !important;
    text-transform: uppercase !important;
    letter-spacing: 0.3px !important;
    margin-bottom: 4px !important;
  }

  .idrak-teachers-filter-card .form-select,
  .idrak-teachers-filter-card .select2-container--default .select2-selection--single {
    height: 42px !important;
    border-radius: 12px !important;
    border: 1px solid #CBD5E1 !important;
    font-size: 13px !important;
    font-weight: 600 !important;
    color: #0F172A !important;
  }

  .idrak-teachers-filter-card .select2-container {
    width: 100% !important;
  }

  /* =========================================================
     DESKTOP DATATABLE TABLE WRAPPER CONCEALMENT (SAFE OFF-SCREEN)
     ========================================================= */
  html.idrak-teachers-route .card:has(#teacherManagement),
  html.idrak-teachers-route #teacherManagement_wrapper,
  .idrak-tc-table-card {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    margin: 0 !important;
    padding: 0 !important;
  }

  html.idrak-teachers-route .card:has(#teacherManagement) > .card-body {
    padding: 0 !important;
  }

  /* Position desktop table container offscreen without display:none so DataTables processes smoothly */
  html.idrak-teachers-route .datatable-scroll-wrapper,
  html.idrak-teachers-route .datatable-responsive-container:has(#teacherManagement) {
    position: absolute !important;
    left: -9999px !important;
    top: -9999px !important;
    width: 1px !important;
    height: 1px !important;
    overflow: hidden !important;
    opacity: 0 !important;
    pointer-events: none !important;
  }

  html.idrak-teachers-route .datatable-header-tools,
  html.idrak-teachers-route .datatable-footer-tools > div:first-child,
  html.idrak-teachers-route .dataTables_info,
  html.idrak-teachers-route .dataTables_length,
  html.idrak-teachers-route .dataTables_filter,
  html.idrak-teachers-route .dt-buttons {
    display: none !important;
  }

  /* Centered mobile pagination */
  html.idrak-teachers-route .dataTables_paginate {
    display: flex !important;
    justify-content: center !important;
    margin: 16px 0 24px 0 !important;
    padding: 0 !important;
  }

  html.idrak-teachers-route .dataTables_paginate .pagination {
    display: flex !important;
    gap: 4px !important;
    flex-wrap: wrap !important;
    justify-content: center !important;
  }

  html.idrak-teachers-route .dataTables_paginate .page-link {
    border-radius: 10px !important;
    border: 1px solid #E2E8F0 !important;
    color: #334155 !important;
    font-size: 12.5px !important;
    font-weight: 700 !important;
    padding: 6px 12px !important;
  }

  html.idrak-teachers-route .dataTables_paginate .page-item.active .page-link {
    background: #2563EB !important;
    border-color: #2563EB !important;
    color: #FFFFFF !important;
  }

  /* =========================================================
     2026-2027 SIGNATURE TEACHER CARDS CONTAINER
     ========================================================= */
  #idrak-teachers-cards {
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
  }

  .itc-card {
    background: #FFFFFF !important;
    border-radius: 20px !important;
    border: 1px solid rgba(15, 23, 42, 0.07) !important;
    border-left: 4.5px solid #2563EB !important;
    box-shadow: 0 4px 16px rgba(15, 23, 42, 0.04) !important;
    padding: 13px 14px 12px 14px !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
    position: relative !important;
    transition: transform 0.15s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.15s ease !important;
    -webkit-tap-highlight-color: transparent !important;
  }

  .itc-card:active {
    transform: scale(0.985) !important;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06) !important;
  }

  .itc-card.has-workload {
    border-left-color: #10B981 !important;
  }

  .itc-card.no-workload {
    border-left-color: #F59E0B !important;
  }

  .itc-card.terminated {
    border-left-color: #EF4444 !important;
  }

  .itc-card.maternity {
    border-left-color: #EC4899 !important;
  }

  /* Card Top Row: Avatar + Names + Status */
  .itc-card-top {
    display: flex !important;
    align-items: flex-start !important;
    gap: 12px !important;
  }

  .itc-avatar {
    width: 46px !important;
    height: 46px !important;
    border-radius: 16px !important;
    background: linear-gradient(145deg, #081028 0%, #1E3A8A 55%, #2563EB 100%) !important;
    color: #FFFFFF !important;
    font-size: 15px !important;
    font-weight: 900 !important;
    letter-spacing: 0.3px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    flex-shrink: 0 !important;
    overflow: hidden !important;
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.22) !important;
  }

  .itc-avatar.maternity {
    background: linear-gradient(145deg, #831843 0%, #DB2777 60%, #F472B6 100%) !important;
    box-shadow: 0 4px 12px rgba(219, 39, 119, 0.22) !important;
  }

  .itc-avatar.terminated {
    background: linear-gradient(145deg, #450A0A 0%, #DC2626 60%, #F87171 100%) !important;
    box-shadow: 0 4px 12px rgba(220, 38, 38, 0.22) !important;
  }

  .itc-card-info {
    flex: 1 !important;
    min-width: 0 !important;
  }

  .itc-name-wrap {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 6px !important;
  }

  .itc-name {
    font-size: 14.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.25 !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .itc-order-pill {
    font-size: 10.5px !important;
    font-weight: 800 !important;
    color: #64748B !important;
    background: #F1F5F9 !important;
    padding: 2px 6px !important;
    border-radius: 6px !important;
    flex-shrink: 0 !important;
  }

  .itc-father {
    font-size: 11.5px !important;
    font-weight: 500 !important;
    color: #64748B !important;
    margin-top: 1px !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  /* Badges row (Termination, Maternity, etc.) */
  .itc-badges-row {
    display: flex !important;
    flex-wrap: wrap !important;
    gap: 4px !important;
    margin-top: 4px !important;
  }

  .itc-badge {
    font-size: 10px !important;
    font-weight: 700 !important;
    padding: 2px 7px !important;
    border-radius: 6px !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 3px !important;
  }

  .itc-badge.term {
    background: #FEE2E2 !important;
    color: #B91C1C !important;
    border: 1px solid rgba(239, 68, 68, 0.2) !important;
  }

  .itc-badge.mat {
    background: #FCE7F3 !important;
    color: #BE185D !important;
    border: 1px solid rgba(236, 72, 153, 0.2) !important;
  }

  /* Details Pills Row: Fənn, İş Yükü, Təyinat */
  .itc-chips-row {
    display: flex !important;
    flex-wrap: wrap !important;
    gap: 5px !important;
    margin-top: 6px !important;
  }

  .itc-chip {
    font-size: 11px !important;
    font-weight: 700 !important;
    padding: 3px 8px !important;
    border-radius: 999px !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 4px !important;
    line-height: 1.2 !important;
  }

  .itc-chip.subject {
    background: #EFF6FF !important;
    color: #1D4ED8 !important;
    border: 1px solid rgba(37, 99, 235, 0.15) !important;
    max-width: 100% !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .itc-chip.workload {
    background: #ECFDF5 !important;
    color: #047857 !important;
    border: 1px solid rgba(16, 185, 129, 0.2) !important;
  }

  .itc-chip.workload.zero {
    background: #FFFBEB !important;
    color: #B45309 !important;
    border: 1px solid rgba(245, 158, 11, 0.2) !important;
  }

  .itc-chip.count {
    background: #F1F5F9 !important;
    color: #334155 !important;
  }

  /* Email & Contact bar */
  .itc-meta-contact {
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
    font-size: 11.5px !important;
    color: #475569 !important;
    font-weight: 500 !important;
    padding: 4px 8px !important;
    background: #F8FAFC !important;
    border-radius: 8px !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .itc-meta-contact i {
    color: #64748B !important;
    font-size: 11px !important;
  }

  /* Quick Actions Row */
  .itc-actions-bar {
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
    margin-top: 4px !important;
    padding-top: 8px !important;
    border-top: 1px solid #F1F5F9 !important;
  }

  .itc-act-btn {
    flex: 1 !important;
    height: 35px !important;
    border-radius: 10px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 5px !important;
    cursor: pointer !important;
    transition: all 0.15s ease !important;
    text-decoration: none !important;
    border: none !important;
    -webkit-tap-highlight-color: transparent !important;
    white-space: nowrap !important;
  }

  .itc-act-btn:active {
    transform: scale(0.95) !important;
  }

  .itc-act-btn.profile {
    background: #EFF6FF !important;
    color: #1D4ED8 !important;
    border: 1px solid rgba(37, 99, 235, 0.2) !important;
  }

  .itc-act-btn.journal {
    background: #F0FDF4 !important;
    color: #15803D !important;
    border: 1px solid rgba(22, 163, 74, 0.2) !important;
  }

  .itc-act-btn.schedule {
    background: #FFFBEB !important;
    color: #B45309 !important;
    border: 1px solid rgba(245, 158, 11, 0.2) !important;
  }

  .itc-act-btn.pdf {
    width: 35px !important;
    flex: 0 0 35px !important;
    background: #FEF2F2 !important;
    color: #DC2626 !important;
    border: 1px solid rgba(239, 68, 68, 0.2) !important;
  }

  .itc-act-btn.more {
    width: 35px !important;
    flex: 0 0 35px !important;
    background: #F8FAFC !important;
    color: #475569 !important;
    border: 1px solid #E2E8F0 !important;
  }

  /* Empty & Loading States */
  .itc-empty-state,
  .itc-loading-state {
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

  .itc-empty-icon {
    width: 54px !important;
    height: 54px !important;
    border-radius: 50% !important;
    background: #EFF6FF !important;
    color: #2563EB !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 24px !important;
  }

  .itc-empty-title {
    font-size: 15px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    margin: 0 !important;
  }

  .itc-empty-sub {
    font-size: 12px !important;
    color: #64748B !important;
    max-width: 260px !important;
  }

  /* =========================================================
     TEACHER DETAILS & ACTIONS BOTTOM SHEET
     ========================================================= */
  .itc-sheet-backdrop {
    position: fixed !important;
    inset: 0 !important;
    background: rgba(15, 23, 42, 0.5) !important;
    backdrop-filter: blur(4px) !important;
    -webkit-backdrop-filter: blur(4px) !important;
    z-index: 99990 !important;
    display: none !important;
    opacity: 0 !important;
    transition: opacity 0.25s ease !important;
  }

  .itc-sheet-backdrop.show {
    display: block !important;
    opacity: 1 !important;
  }

  .itc-sheet {
    position: fixed !important;
    left: 0 !important;
    right: 0 !important;
    bottom: 0 !important;
    max-height: 88vh !important;
    background: #FFFFFF !important;
    border-radius: 26px 26px 0 0 !important;
    z-index: 99995 !important;
    padding: 16px 18px calc(110px + env(safe-area-inset-bottom)) 18px !important;
    box-shadow: 0 -10px 40px rgba(15, 23, 42, 0.25) !important;
    transform: translateY(100%) !important;
    transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1) !important;
    overflow-y: auto !important;
    -webkit-overflow-scrolling: touch !important;
  }

  .itc-sheet.show {
    transform: translateY(0) !important;
  }

  .itc-sheet-handle {
    width: 38px !important;
    height: 4.5px !important;
    border-radius: 3px !important;
    background: #CBD5E1 !important;
    margin: 0 auto 14px auto !important;
  }

  .itc-sheet-head {
    display: flex !important;
    align-items: center !important;
    gap: 12px !important;
    padding-bottom: 12px !important;
    border-bottom: 1px solid #F1F5F9 !important;
    margin-bottom: 14px !important;
  }

  .itc-sheet-avatar {
    width: 50px !important;
    height: 50px !important;
    border-radius: 16px !important;
    background: linear-gradient(145deg, #081028 0%, #1E3A8A 55%, #2563EB 100%) !important;
    color: #FFFFFF !important;
    font-size: 16px !important;
    font-weight: 900 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    flex-shrink: 0 !important;
  }

  .itc-sheet-title-box {
    flex: 1 !important;
    min-width: 0 !important;
  }

  .itc-sheet-name {
    font-size: 16px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    margin: 0 !important;
    line-height: 1.25 !important;
  }

  .itc-sheet-sub {
    font-size: 12px !important;
    color: #64748B !important;
    margin-top: 2px !important;
  }

  .itc-sheet-close {
    width: 32px !important;
    height: 32px !important;
    border-radius: 16px !important;
    background: #F1F5F9 !important;
    border: none !important;
    color: #64748B !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 14px !important;
    cursor: pointer !important;
  }

  .itc-sheet-info-grid {
    display: flex !important;
    flex-direction: column !important;
    gap: 8px !important;
    margin-bottom: 16px !important;
    background: #F8FAFC !important;
    padding: 12px !important;
    border-radius: 16px !important;
    border: 1px solid #EDF2F7 !important;
  }

  .itc-sheet-info-row {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    font-size: 12.5px !important;
    gap: 8px !important;
  }

  .itc-sheet-info-lbl {
    color: #64748B !important;
    font-weight: 600 !important;
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
  }

  .itc-sheet-info-val {
    color: #0F172A !important;
    font-weight: 700 !important;
    text-align: right !important;
  }

  .itc-sheet-actions {
    display: flex !important;
    flex-direction: column !important;
    gap: 8px !important;
  }

  .itc-sheet-act-btn {
    width: 100% !important;
    padding: 13px 16px !important;
    border-radius: 14px !important;
    font-size: 13.5px !important;
    font-weight: 800 !important;
    display: flex !important;
    align-items: center !important;
    gap: 12px !important;
    text-decoration: none !important;
    border: none !important;
    cursor: pointer !important;
    transition: all 0.15s ease !important;
    -webkit-tap-highlight-color: transparent !important;
  }

  .itc-sheet-act-btn:active {
    transform: scale(0.98) !important;
  }

  .itc-sheet-act-btn i {
    font-size: 17px !important;
    width: 22px !important;
    text-align: center !important;
  }

  .itc-sheet-act-btn.primary {
    background: #2563EB !important;
    color: #FFFFFF !important;
    box-shadow: 0 4px 14px rgba(37, 99, 235, 0.25) !important;
  }

  .itc-sheet-act-btn.journal {
    background: #10B981 !important;
    color: #FFFFFF !important;
    box-shadow: 0 4px 14px rgba(16, 185, 129, 0.25) !important;
  }

  .itc-sheet-act-btn.schedule {
    background: #F59E0B !important;
    color: #FFFFFF !important;
    box-shadow: 0 4px 14px rgba(245, 158, 11, 0.25) !important;
  }

  .itc-sheet-act-btn.pdf {
    background: #EF4444 !important;
    color: #FFFFFF !important;
    box-shadow: 0 4px 14px rgba(239, 68, 68, 0.25) !important;
  }

  .itc-sheet-act-btn.sub {
    background: #F0FDF4 !important;
    color: #16A34A !important;
    border: 1px solid rgba(22, 163, 74, 0.3) !important;
  }

  /* =========================================================
     MODALS & BACKDROPS (PREVENTS TOUCH BLOCKING & SAFE Z-INDEX)
     ========================================================= */
  .modal {
    z-index: 99995 !important;
  }

  .modal-backdrop {
    z-index: 99990 !important;
    pointer-events: none !important;
    opacity: 0.5 !important;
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
    box-shadow: 0 -10px 35px rgba(15, 23, 42, 0.25) !important;
  }

  /* =========================================================
     TEACHER PROFILE PAGE ENHANCEMENTS (/teachers/:id/profile)
     ========================================================= */
  #idrak-teacher-profile-header {
    background: linear-gradient(155deg, #081028 0%, #0D1B3E 52%, #13285C 100%) !important;
    color: #FFFFFF !important;
    padding: 16px 16px 20px 16px !important;
    margin: 0 0 14px 0 !important;
    border-radius: 0 0 26px 26px !important;
    box-shadow: 0 10px 28px rgba(8, 16, 40, 0.22) !important;
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 10px !important;
  }

  .itp-back-btn {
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
  }

  .itp-back-btn:active {
    transform: scale(0.94) !important;
    background: rgba(255, 255, 255, 0.22) !important;
  }

  .itp-title-box {
    flex: 1 !important;
    min-width: 0 !important;
  }

  .itp-name {
    font-size: 16.5px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    margin: 0 !important;
    line-height: 1.25 !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .itp-sub {
    font-size: 11.5px !important;
    color: rgba(255, 255, 255, 0.72) !important;
    margin-top: 2px !important;
  }

  .itp-pdf-btn {
    height: 38px !important;
    padding: 0 12px !important;
    border-radius: 12px !important;
    background: #EF4444 !important;
    color: #FFFFFF !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 6px !important;
    font-size: 12.5px !important;
    font-weight: 800 !important;
    text-decoration: none !important;
    box-shadow: 0 4px 12px rgba(239, 68, 68, 0.3) !important;
    flex-shrink: 0 !important;
  }

  /* Profile page cards styling */
  html.idrak-teacher-profile-route .card {
    border-radius: 20px !important;
    border: 1px solid rgba(15, 23, 42, 0.08) !important;
    box-shadow: 0 4px 18px rgba(15, 23, 42, 0.04) !important;
    margin-bottom: 14px !important;
    overflow: hidden !important;
  }

  html.idrak-teacher-profile-route .card-header {
    background: #F8FAFC !important;
    border-bottom: 1px solid #EDF2F7 !important;
    padding: 13px 16px !important;
  }

  html.idrak-teacher-profile-route .card-title {
    font-size: 14.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    margin: 0 !important;
  }

  html.idrak-teacher-profile-route .card-body {
    padding: 16px !important;
  }

  /* Unavailability Matrix Horizontal Scroll & Touch */
  .schedule-table-wrap {
    overflow-x: auto !important;
    -webkit-overflow-scrolling: touch !important;
    border-radius: 14px !important;
    border: 1px solid #CBD5E1 !important;
    margin-bottom: 14px !important;
  }

  .schedule-table {
    min-width: 580px !important;
  }

  .slot-label {
    min-height: 48px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    touch-action: manipulation !important;
    -webkit-tap-highlight-color: transparent !important;
  }

  html.idrak-teacher-profile-route button[type="submit"] {
    height: 44px !important;
    border-radius: 12px !important;
    font-weight: 800 !important;
    font-size: 13.5px !important;
  }
`;

export const TEACHERS_MOBILE_JS = `
  (function initTeachersMobile() {
    var path = window.location.pathname || '';
    var isTeachersList = (path.includes('/academic/teachers/teachers') || path.includes('/academic/teachers'))
      && !path.includes('/profile')
      && !path.includes('/classes')
      && !path.includes('/curriculum')
      && !path.includes('/workload');
    var isTeacherProfile = path.includes('/academic/teachers/teachers') && path.includes('/profile');

    var escT = function(s) {
      return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    };

    /* =========================================================
       1. TEACHER PROFILE PAGE ENHANCEMENTS (/teachers/:id/profile)
       ========================================================= */
    if (isTeacherProfile) {
      document.documentElement.classList.add('idrak-teacher-profile-route');
      document.body.classList.add('idrak-teacher-profile-page');

      // Wrap schedule table with touch-friendly scroll container
      var schTable = document.querySelector('.schedule-table');
      if (schTable && schTable.parentElement && !schTable.parentElement.classList.contains('schedule-table-wrap')) {
        var wrap = document.createElement('div');
        wrap.className = 'schedule-table-wrap';
        schTable.parentNode.insertBefore(wrap, schTable);
        wrap.appendChild(schTable);
      }

      // Build Mobile Top Header
      var pageContent = document.querySelector('.page-content');
      var containerFluid = pageContent ? pageContent.querySelector('.container-fluid') : null;
      var origHeader = containerFluid ? containerFluid.querySelector('.page-title-box') : null;

      if ((pageContent || containerFluid) && !document.getElementById('idrak-teacher-profile-header')) {
        var teacherNameText = 'Müəllim Profili';
        var backUrl = '/panel/academic/teachers/teachers';
        var pdfUrl = '';

        if (origHeader) {
          var h4 = origHeader.querySelector('h4');
          if (h4) {
            teacherNameText = (h4.textContent || '').trim().replace(/\\s+/g, ' ');
          }
          var backLink = origHeader.querySelector('a[href*="teachers"]');
          if (backLink && backLink.href) backUrl = backLink.href;
          var pdfLink = origHeader.querySelector('a[href*="export-schedule-pdf"]');
          if (pdfLink && pdfLink.href) pdfUrl = pdfLink.href;
        }

        var pHeader = document.createElement('div');
        pHeader.id = 'idrak-teacher-profile-header';
        pHeader.innerHTML = ''
          + '<a href="' + escT(backUrl) + '" class="itp-back-btn" title="Geri">'
          + '  <i class="fas fa-arrow-left"></i>'
          + '</a>'
          + '<div class="itp-title-box">'
          + '  <h4 class="itp-name">' + escT(teacherNameText) + '</h4>'
          + '  <div class="itp-sub">Müəllim fərdi tənzimləmələri və fənləri</div>'
          + '</div>'
          + (pdfUrl ? '<a href="' + escT(pdfUrl) + '" target="_blank" class="itp-pdf-btn"><i class="fas fa-file-pdf"></i> PDF</a>' : '');

        if (pageContent) {
          pageContent.insertBefore(pHeader, pageContent.firstChild);
        }
      }
      return;
    }

    /* =========================================================
       2. TEACHERS LIST PAGE (/panel/academic/teachers/teachers)
       ========================================================= */
    if (!isTeachersList) return;

    document.documentElement.classList.add('idrak-teachers-route');
    document.body.classList.add('idrak-teachers-page');

    var tcTable = document.getElementById('teacherManagement') || document.querySelector('table#teacherManagement');
    if (!tcTable) {
      // Retry once table mounts
      var checkTableTimer = setInterval(function() {
        tcTable = document.getElementById('teacherManagement') || document.querySelector('table#teacherManagement');
        if (tcTable) {
          clearInterval(checkTableTimer);
          initTeachersList();
        }
      }, 50);
      setTimeout(function() { clearInterval(checkTableTimer); }, 10000);
      return;
    }

    initTeachersList();

    function initTeachersList() {
      var tcPage = document.querySelector('.page-content');
      if (tcPage) tcPage.classList.add('idrak-tc-page');
      var tcContainer = tcPage ? tcPage.querySelector('.container-fluid') : null;

      // Tag table card
      var tCard = tcTable.closest('.card');
      if (tCard) tCard.classList.add('idrak-tc-table-card');

      // Tag filter card
      var fForm = document.getElementById('filterFormForTeacherPdf');
      var fCard = fForm ? fForm.closest('.card') : null;
      if (fCard) {
        fCard.classList.add('idrak-teachers-filter-card', 'is-collapsed');
      }

      // Global live DataTable instance helper
      var tcDtApi = null;
      var getDt = function() {
        if (tcDtApi) return tcDtApi;
        try {
          if (window.jQuery && window.jQuery.fn && window.jQuery.fn.DataTable) {
            if (window.jQuery.fn.dataTable && window.jQuery.fn.dataTable.ext) {
              window.jQuery.fn.dataTable.ext.errMode = 'none';
            }
            if (window.jQuery.fn.dataTable.isDataTable(tcTable)) {
              tcDtApi = window.jQuery(tcTable).DataTable({ retrieve: true });
            }
          }
        } catch (e) { tcDtApi = null; }
        return tcDtApi;
      };

      // ── BUILD 2026-2027 SEAMLESS DARK HEADER ──
      if ((tcPage || tcContainer) && !document.getElementById('idrak-teachers-dark-header')) {
        var darkHdr = document.createElement('div');
        darkHdr.id = 'idrak-teachers-dark-header';
        darkHdr.innerHTML = ''
          + '<div class="itc-dh-top">'
          + '  <div class="itc-dh-title-wrap">'
          + '    <div class="itc-dh-icon"><i class="fas fa-chalkboard-teacher"></i></div>'
          + '    <div class="itc-dh-titles">'
          + '      <h3 class="itc-dh-title">Müəllimlər</h3>'
          + '      <div class="itc-dh-sub">Akademik heyət və tədris saatları</div>'
          + '    </div>'
          + '  </div>'
          + '  <div class="itc-dh-actions">'
          + (fCard ? '<button type="button" class="itc-dh-btn" id="idrak-tc-filter-btn"><i class="fas fa-sliders-h"></i><span>Filtr</span></button>' : '')
          + '    <button type="button" class="itc-dh-btn icon-only" id="idrak-tc-refresh" title="Yenilə"><i class="fas fa-sync-alt"></i></button>'
          + '  </div>'
          + '</div>'
          + '<div class="itc-dh-kpis">'
          + '  <div class="itc-dh-kpi">'
          + '    <span class="itc-dh-kpi-val" id="itc-kpi-total">0</span>'
          + '    <span class="itc-dh-kpi-lbl">Cəmi</span>'
          + '  </div>'
          + '  <div class="itc-dh-kpi">'
          + '    <span class="itc-dh-kpi-val" id="itc-kpi-page">0</span>'
          + '    <span class="itc-dh-kpi-lbl">Səhifədə</span>'
          + '  </div>'
          + '  <div class="itc-dh-kpi">'
          + '    <span class="itc-dh-kpi-val" id="itc-kpi-hours">0 s</span>'
          + '    <span class="itc-dh-kpi-lbl">Ümumi Yük</span>'
          + '  </div>'
          + '</div>'
          + '<div class="itc-dh-search">'
          + '  <i class="fas fa-search"></i>'
          + '  <input type="text" id="idrak-tc-quick-search" placeholder="Müəllim, fənn və ya email axtar..." />'
          + '  <button type="button" class="itc-dh-search-clear" id="idrak-tc-search-clear">✕</button>'
          + '</div>';

        if (tcPage) {
          tcPage.insertBefore(darkHdr, tcPage.firstChild);
        } else if (tcContainer) {
          tcContainer.insertBefore(darkHdr, tcContainer.firstChild);
        }

        // Wire Filter Toggle
        var fBtn = document.getElementById('idrak-tc-filter-btn');
        if (fBtn && fCard) {
          fBtn.addEventListener('click', function() {
            var isOpen = !fCard.classList.toggle('is-collapsed');
            fBtn.classList.toggle('is-active', isOpen);
          });
        }

        // Wire Refresh button
        var refreshBtn = document.getElementById('idrak-tc-refresh');
        if (refreshBtn) {
          refreshBtn.addEventListener('click', function() {
            var dt = getDt();
            if (dt && dt.ajax && typeof dt.ajax.reload === 'function') {
              refreshBtn.classList.add('spinning');
              dt.ajax.reload(function() {
                refreshBtn.classList.remove('spinning');
                setTimeout(renderTeacherCards, 60);
              }, false);
            } else {
              window.location.reload();
            }
          });
        }

        // Wire Live Search Input with DataTables
        var qSearch = document.getElementById('idrak-tc-quick-search');
        var clearSearchBtn = document.getElementById('idrak-tc-search-clear');
        var searchDebounceTimer = null;

        var applySearch = function(val) {
          if (clearSearchBtn) clearSearchBtn.classList.toggle('is-visible', !!val);
          clearTimeout(searchDebounceTimer);
          searchDebounceTimer = setTimeout(function() {
            var dt = getDt();
            if (dt && typeof dt.search === 'function') {
              try {
                dt.search(val).draw();
              } catch (e) {}
            }
          }, 180);
        };

        if (qSearch) {
          qSearch.addEventListener('input', function() { applySearch(qSearch.value); });
        }
        if (clearSearchBtn && qSearch) {
          clearSearchBtn.addEventListener('click', function() {
            qSearch.value = '';
            applySearch('');
          });
        }
      }

      // ── CREATE TEACHER CARDS CONTAINER ──
      var cardsContainer = document.getElementById('idrak-teachers-cards');
      if (!cardsContainer) {
        cardsContainer = document.createElement('div');
        cardsContainer.id = 'idrak-teachers-cards';
        if (tCard && tCard.parentNode) {
          tCard.parentNode.insertBefore(cardsContainer, tCard);
        } else if (tcContainer) {
          tcContainer.appendChild(cardsContainer);
        }
      }

      // ── BUILD BOTTOM SHEET MODAL CONTAINER ──
      var sheetBackdrop = document.getElementById('idrak-tc-sheet-backdrop');
      if (!sheetBackdrop) {
        sheetBackdrop = document.createElement('div');
        sheetBackdrop.id = 'idrak-tc-sheet-backdrop';
        sheetBackdrop.className = 'itc-sheet-backdrop';
        document.body.appendChild(sheetBackdrop);
      }

      var sheetModal = document.getElementById('idrak-tc-sheet');
      if (!sheetModal) {
        sheetModal = document.createElement('div');
        sheetModal.id = 'idrak-tc-sheet';
        sheetModal.className = 'itc-sheet';
        sheetModal.innerHTML = ''
          + '<div class="itc-sheet-handle"></div>'
          + '<div class="itc-sheet-head">'
          + '  <div class="itc-sheet-avatar" id="itc-sheet-avatar">TC</div>'
          + '  <div class="itc-sheet-title-box">'
          + '    <h4 class="itc-sheet-name" id="itc-sheet-name">-</h4>'
          + '    <div class="itc-sheet-sub" id="itc-sheet-sub">-</div>'
          + '  </div>'
          + '  <button type="button" class="itc-sheet-close" id="itc-sheet-close"><i class="fas fa-times"></i></button>'
          + '</div>'
          + '<div class="itc-sheet-info-grid" id="itc-sheet-info-grid"></div>'
          + '<div class="itc-sheet-actions" id="itc-sheet-actions"></div>';
        document.body.appendChild(sheetModal);

        var closeSheet = function() {
          sheetBackdrop.classList.remove('show');
          sheetModal.classList.remove('show');
        };

        sheetBackdrop.addEventListener('click', closeSheet);
        var cBtn = document.getElementById('itc-sheet-close');
        if (cBtn) cBtn.addEventListener('click', closeSheet);
      }

      // Helper to safely get a table cell by class or by index offset
      function getTableCell(tr, className, offsetIdx) {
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

      // ── RENDER TEACHER CARDS FROM LIVE TABLE ──
      var isRenderingCards = false;
      function renderTeacherCards() {
        if (!cardsContainer || isRenderingCards) return;
        isRenderingCards = true;

        try {
          var tbody = tcTable.querySelector('tbody');
          if (!tbody) {
            isRenderingCards = false;
            return;
          }

          var trs = tbody.querySelectorAll('tr');

          // Check if table is in loading/empty state
          var emptyTd = tbody.querySelector('.dataTables_empty');
          var isLoading = false;
          if (emptyTd) {
            var txt = (emptyTd.textContent || '').trim().toLowerCase();
            if (txt.includes('yüklənir') || txt.includes('loading') || txt.includes('processing') || tbody.querySelector('.spinner-border')) {
              isLoading = true;
            }
          }

          if (isLoading) {
            cardsContainer.innerHTML = ''
              + '<div class="itc-loading-state">'
              + '  <div class="spinner-border text-primary" role="status" style="width:2.2rem;height:2.2rem;border-width:0.22em;"></div>'
              + '  <div style="font-size:13.5px;font-weight:700;color:#334155;">Müəllimlər yüklənir...</div>'
              + '</div>';
            isRenderingCards = false;
            return;
          }

          var cardsHtml = [];
          var totalHours = 0;
          var validCardsCount = 0;

          for (var i = 0; i < trs.length; i++) {
            var tr = trs[i];
            if (tr.classList.contains('dataTables_empty') || tr.querySelector('.dataTables_empty')) {
              continue;
            }

            var tds = tr.querySelectorAll('td');
            if (tds.length < 4) continue;

            // Extract cells safely via class or index offset
            var tdOrder = getTableCell(tr, 'col-order_number', 0) || getTableCell(tr, 'col-order', 0);
            var tdFirst = getTableCell(tr, 'col-first_name', 1);
            var tdLast = getTableCell(tr, 'col-last_name', 2);
            var tdFather = getTableCell(tr, 'col-father_name', 3);
            var tdSubject = getTableCell(tr, 'col-subject', 4);
            var tdEmail = getTableCell(tr, 'col-email', 5);
            var tdWorkload = getTableCell(tr, 'col-workload', 6);
            var tdCount = getTableCell(tr, 'col-subjects_count', 7);
            var actionsTd = tr.querySelector('.actions-column') || tr.querySelector('td:last-child');

            var orderTxt = (tdOrder?.textContent || (i + 1)).trim();
            var firstNameHtml = tdFirst?.innerHTML || '';
            var lastNameTxt = (tdLast?.textContent || '').trim();
            var fatherNameTxt = (tdFather?.textContent || '').trim();
            var subjectTxt = (tdSubject?.textContent || '').trim();
            var emailTxt = (tdEmail?.textContent || '').trim();
            var workloadTxt = (tdWorkload?.textContent || '').trim();
            var countTxt = (tdCount?.textContent || '').trim();

            validCardsCount++;

            // Hours extraction for KPI
            var hoursMatch = workloadTxt.match(/(\\d+)\\s*saat/i);
            var hoursNum = hoursMatch ? parseInt(hoursMatch[1], 10) : 0;
            totalHours += hoursNum;

            // Parse name & check badges
            var hasTermBadge = firstNameHtml.includes('(İ.A)') || firstNameHtml.includes('bg-danger');
            var hasMatBadge = firstNameHtml.includes('Analıq') || firstNameHtml.includes('bg-pink');

            // Clean first name
            var tempDiv = document.createElement('div');
            tempDiv.innerHTML = firstNameHtml;
            var badgesHtml = '';
            var badges = tempDiv.querySelectorAll('.badge');
            badges.forEach(function(b) {
              var bText = b.textContent.trim();
              if (bText.includes('İ.A') || bText.includes('bitmə') || bText.includes('Analıq')) {
                var isTerm = bText.includes('İ.A');
                badgesHtml += '<span class="itc-badge ' + (isTerm ? 'term' : 'mat') + '">'
                  + '<i class="fas ' + (isTerm ? 'fa-user-slash' : 'fa-baby') + '"></i> '
                  + escT(bText)
                  + '</span>';
              }
              b.remove();
            });
            var cleanFirstName = tempDiv.textContent.trim();
            var fullName = (cleanFirstName + ' ' + lastNameTxt).trim() || 'Müəllim';

            // Initials for avatar
            var initials = '';
            if (cleanFirstName.length) initials += cleanFirstName[0];
            if (lastNameTxt.length) initials += lastNameTxt[0];
            if (!initials) initials = 'TC';
            initials = initials.toUpperCase();

            // Action links extraction
            var profileHref = '';
            var journalHref = '';
            var scheduleHref = '';
            var pdfHref = '';
            var subHref = '';

            if (actionsTd) {
              var pLink = actionsTd.querySelector('a[href*="/profile"]');
              if (pLink) profileHref = pLink.getAttribute('href') || '';

              var jLink = actionsTd.querySelector('a[href*="/operations/attendance"]');
              if (jLink) journalHref = jLink.getAttribute('href') || '';

              var sLink = actionsTd.querySelector('a[href*="/scheduling"]');
              if (sLink) scheduleHref = sLink.getAttribute('href') || '';

              var pdfLink = actionsTd.querySelector('a[href*="export-schedule-pdf"]');
              if (pdfLink) pdfHref = pdfLink.getAttribute('href') || '';

              var subLink = actionsTd.querySelector('a[href*="substitution-modal"]');
              if (subLink) subHref = subLink.getAttribute('href') || '';
            }

            // Card class determination
            var cardClass = 'itc-card';
            if (hasTermBadge) cardClass += ' terminated';
            else if (hasMatBadge) cardClass += ' maternity';
            else if (hoursNum > 0) cardClass += ' has-workload';
            else cardClass += ' no-workload';

            // Build Card HTML
            var cardHtml = ''
              + '<div class="' + cardClass + '" data-card-idx="' + i + '">'
              + '  <div class="itc-card-top">'
              + '    <div class="itc-avatar' + (hasTermBadge ? ' terminated' : (hasMatBadge ? ' maternity' : '')) + '">'
              + '      <span>' + escT(initials) + '</span>'
              + '    </div>'
              + '    <div class="itc-card-info">'
              + '      <div class="itc-name-wrap">'
              + '        <span class="itc-name">' + escT(fullName) + '</span>'
              + '        <span class="itc-order-pill">#' + escT(orderTxt) + '</span>'
              + '      </div>'
              + (fatherNameTxt && fatherNameTxt !== '-' ? '      <div class="itc-father"><i class="fas fa-user-tag me-1" style="font-size:10px;opacity:0.7;"></i>Ata: ' + escT(fatherNameTxt) + '</div>' : '')
              + (badgesHtml ? '      <div class="itc-badges-row">' + badgesHtml + '</div>' : '')
              + '      <div class="itc-chips-row">'
              + (subjectTxt && subjectTxt !== '-' ? '        <span class="itc-chip subject" title="' + escT(subjectTxt) + '"><i class="fas fa-book-open"></i> ' + escT(subjectTxt) + '</span>' : '')
              + (hoursNum > 0 ? '        <span class="itc-chip workload"><i class="fas fa-clock"></i> ' + hoursNum + ' saat</span>' : '        <span class="itc-chip workload zero"><i class="fas fa-minus-circle"></i> 0 saat</span>')
              + (countTxt && countTxt !== '-' && countTxt !== '0' ? '        <span class="itc-chip count"><i class="fas fa-layer-group"></i> ' + escT(countTxt) + ' təyinat</span>' : '')
              + '      </div>'
              + '    </div>'
              + '  </div>'
              + (emailTxt && emailTxt !== '-' ? '  <div class="itc-meta-contact"><i class="fas fa-envelope"></i><span>' + escT(emailTxt) + '</span></div>' : '')
              + '  <div class="itc-actions-bar">'
              + (profileHref ? '    <a href="' + escT(profileHref) + '" class="itc-act-btn profile" title="Profil"><i class="fas fa-user-cog"></i> Profil</a>' : '')
              + (journalHref ? '    <a href="' + escT(journalHref) + '" class="itc-act-btn journal" title="Jurnal"><i class="fas fa-clipboard-check"></i> Jurnal</a>' : '')
              + (scheduleHref ? '    <a href="' + escT(scheduleHref) + '" class="itc-act-btn schedule" title="Cədvəl"><i class="fas fa-calendar-alt"></i> Cədvəl</a>' : '')
              + (pdfHref ? '    <a href="' + escT(pdfHref) + '" target="_blank" class="itc-act-btn pdf" title="PDF Cədvəl"><i class="fas fa-file-pdf"></i></a>' : '')
              + '    <button type="button" class="itc-act-btn more" data-more-idx="' + i + '" title="Ətraflı"><i class="fas fa-ellipsis-h"></i></button>'
              + '  </div>'
              + '</div>';

            cardsHtml.push(cardHtml);
          }

          // Empty state handling
          if (validCardsCount === 0) {
            cardsContainer.innerHTML = ''
              + '<div class="itc-empty-state">'
              + '  <div class="itc-empty-icon"><i class="fas fa-search"></i></div>'
              + '  <h4 class="itc-empty-title">Müəllim tapılmadı</h4>'
              + '  <p class="itc-empty-sub">Axtarış sorğusunu və ya seçilmiş filtrləri dəyişərək yenidən yoxlayın.</p>'
              + '</div>';
          } else {
            cardsContainer.innerHTML = cardsHtml.join('');
          }

          // Sync KPIs
          var dt = getDt();
          var totalRecords = dt && dt.page && dt.page.info ? dt.page.info().recordsTotal : validCardsCount;
          var totalKpiEl = document.getElementById('itc-kpi-total');
          var pageKpiEl = document.getElementById('itc-kpi-page');
          var hoursKpiEl = document.getElementById('itc-kpi-hours');

          if (totalKpiEl) totalKpiEl.textContent = String(totalRecords || validCardsCount);
          if (pageKpiEl) pageKpiEl.textContent = String(validCardsCount);
          if (hoursKpiEl) hoursKpiEl.textContent = String(totalHours) + ' s';

          // Wire "More" / Details Bottom Sheet on Cards
          var moreBtns = cardsContainer.querySelectorAll('[data-more-idx]');
          moreBtns.forEach(function(btn) {
            btn.addEventListener('click', function(e) {
              e.stopPropagation();
              var idx = parseInt(btn.getAttribute('data-more-idx'), 10);
              openTeacherSheet(idx);
            });
          });

          // Also tapping the card body opens the bottom sheet
          var cards = cardsContainer.querySelectorAll('.itc-card');
          cards.forEach(function(card) {
            card.addEventListener('click', function(e) {
              if (e.target.closest('.itc-act-btn')) return;
              var idx = parseInt(card.getAttribute('data-card-idx'), 10);
              openTeacherSheet(idx);
            });
          });
        } finally {
          isRenderingCards = false;
        }
      }

      function openTeacherSheet(trIndex) {
        var tbody = tcTable.querySelector('tbody');
        if (!tbody) return;
        var trs = tbody.querySelectorAll('tr');
        var tr = trs[trIndex];
        if (!tr) return;

        var tdFirst = getTableCell(tr, 'col-first_name', 1);
        var tdLast = getTableCell(tr, 'col-last_name', 2);
        var tdFather = getTableCell(tr, 'col-father_name', 3);
        var tdSubject = getTableCell(tr, 'col-subject', 4);
        var tdEmail = getTableCell(tr, 'col-email', 5);
        var tdWorkload = getTableCell(tr, 'col-workload', 6);
        var tdCount = getTableCell(tr, 'col-subjects_count', 7);
        var actionsTd = tr.querySelector('.actions-column') || tr.querySelector('td:last-child');

        var firstNameHtml = tdFirst?.innerHTML || '';
        var lastNameTxt = (tdLast?.textContent || '').trim();
        var fatherNameTxt = (tdFather?.textContent || '').trim();
        var subjectTxt = (tdSubject?.textContent || '').trim();
        var emailTxt = (tdEmail?.textContent || '').trim();
        var workloadTxt = (tdWorkload?.textContent || '').trim();
        var countTxt = (tdCount?.textContent || '').trim();

        var tempDiv = document.createElement('div');
        tempDiv.innerHTML = firstNameHtml;
        var cleanFirstName = tempDiv.textContent.replace(/\\(İ\\.A\\)/g, '').trim();
        var fullName = (cleanFirstName + ' ' + lastNameTxt).trim() || 'Müəllim';

        var initials = '';
        if (cleanFirstName.length) initials += cleanFirstName[0];
        if (lastNameTxt.length) initials += lastNameTxt[0];
        if (!initials) initials = 'TC';

        // Set Bottom Sheet Header
        var sAvatar = document.getElementById('itc-sheet-avatar');
        var sName = document.getElementById('itc-sheet-name');
        var sSub = document.getElementById('itc-sheet-sub');

        if (sAvatar) sAvatar.textContent = initials.toUpperCase();
        if (sName) sName.textContent = fullName;
        if (sSub) sSub.textContent = fatherNameTxt ? 'Ata adı: ' + fatherNameTxt : 'Müəllim';

        // Set Info Grid
        var infoGrid = document.getElementById('itc-sheet-info-grid');
        if (infoGrid) {
          infoGrid.innerHTML = ''
            + '<div class="itc-sheet-info-row">'
            + '  <span class="itc-sheet-info-lbl"><i class="fas fa-book-open text-primary"></i> Fənn / İxtisas:</span>'
            + '  <span class="itc-sheet-info-val">' + escT(subjectTxt || '-') + '</span>'
            + '</div>'
            + '<div class="itc-sheet-info-row">'
            + '  <span class="itc-sheet-info-lbl"><i class="fas fa-clock text-success"></i> Dərs Yükü:</span>'
            + '  <span class="itc-sheet-info-val">' + escT(workloadTxt || '-') + '</span>'
            + '</div>'
            + '<div class="itc-sheet-info-row">'
            + '  <span class="itc-sheet-info-lbl"><i class="fas fa-layer-group text-warning"></i> Təyin Edilmiş Siniflər:</span>'
            + '  <span class="itc-sheet-info-val">' + escT(countTxt || '-') + '</span>'
            + '</div>'
            + (emailTxt && emailTxt !== '-' ? ''
              + '<div class="itc-sheet-info-row">'
              + '  <span class="itc-sheet-info-lbl"><i class="fas fa-envelope text-info"></i> E-poçt:</span>'
              + '  <span class="itc-sheet-info-val"><a href="mailto:' + escT(emailTxt) + '" style="color:#2563EB;text-decoration:none;">' + escT(emailTxt) + '</a></span>'
              + '</div>' : '');
        }

        // Action links in Bottom Sheet
        var actionsBox = document.getElementById('itc-sheet-actions');
        if (actionsBox && actionsTd) {
          var pLink = actionsTd.querySelector('a[href*="/profile"]');
          var jLink = actionsTd.querySelector('a[href*="/operations/attendance"]');
          var sLink = actionsTd.querySelector('a[href*="/scheduling"]');
          var pdfLink = actionsTd.querySelector('a[href*="export-schedule-pdf"]');
          var subLink = actionsTd.querySelector('a[href*="substitution-modal"]');

          var actHtml = '';
          if (pLink) {
            actHtml += '<a href="' + escT(pLink.href) + '" class="itc-sheet-act-btn primary"><i class="fas fa-user-cog"></i> Müəllim Profili & Tənzimləmələri</a>';
          }
          if (jLink) {
            actHtml += '<a href="' + escT(jLink.href) + '" class="itc-sheet-act-btn journal"><i class="fas fa-clipboard-check"></i> Elektron Jurnal & Davamiyyət</a>';
          }
          if (sLink) {
            actHtml += '<a href="' + escT(sLink.href) + '" class="itc-sheet-act-btn schedule"><i class="fas fa-calendar-alt"></i> Həftəlik Dərs Cədvəli</a>';
          }
          if (pdfLink) {
            actHtml += '<a href="' + escT(pdfLink.href) + '" target="_blank" class="itc-sheet-act-btn pdf"><i class="fas fa-file-pdf"></i> Dərs Cədvəlini PDF Yüklə</a>';
          }
          if (subLink) {
            actHtml += '<button type="button" class="itc-sheet-act-btn sub" id="itc-sub-trigger-btn"><i class="fas fa-exchange-alt"></i> Əvəzetmə / Xitam Sənədləşməsi</button>';
          }

          actionsBox.innerHTML = actHtml;

          // Wire substitution trigger button if present
          var subBtn = document.getElementById('itc-sub-trigger-btn');
          if (subBtn && subLink) {
            subBtn.addEventListener('click', function() {
              var closeSheet = function() {
                var sb = document.getElementById('idrak-tc-sheet-backdrop');
                var sm = document.getElementById('idrak-tc-sheet');
                if (sb) sb.classList.remove('show');
                if (sm) sm.classList.remove('show');
              };
              closeSheet();
              subLink.click();
            });
          }
        }

        // Show Bottom Sheet
        var sb = document.getElementById('idrak-tc-sheet-backdrop');
        var sm = document.getElementById('idrak-tc-sheet');
        if (sb) sb.classList.add('show');
        if (sm) sm.classList.add('show');
      }

      // Initial render attempt
      renderTeacherCards();

      // ── ROBUST MULTI-LAYER HOOKS ──
      // 1. Hook DataTables draw and xhr events on document
      if (window.jQuery) {
        window.jQuery(document).on('draw.dt', function(e, settings) {
          if (settings && (settings.sTableId === 'teacherManagement' || settings.nTable === tcTable || (settings.sInstance && settings.sInstance.includes('teacher')))) {
            setTimeout(renderTeacherCards, 30);
          }
        });
        window.jQuery(document).on('xhr.dt', function(e, settings) {
          if (settings && (settings.sTableId === 'teacherManagement' || settings.nTable === tcTable || (settings.sInstance && settings.sInstance.includes('teacher')))) {
            setTimeout(renderTeacherCards, 50);
          }
        });
      }

      // 2. Observe tcTable with subtree:true
      var tcObserver = new MutationObserver(function() {
        renderTeacherCards();
      });
      tcObserver.observe(tcTable, { childList: true, subtree: true });

      // 3. Observe table parent container in case table is replaced
      if (tcTable.parentNode) {
        tcObserver.observe(tcTable.parentNode, { childList: true, subtree: true });
      }

      // 4. Polling loop: verify cards render as soon as AJAX completes (up to 15s)
      var pollAttempts = 0;
      var pollInterval = setInterval(function() {
        pollAttempts++;
        var rows = tcTable.querySelectorAll('tbody tr');
        var hasData = false;
        for (var r = 0; r < rows.length; r++) {
          if (!rows[r].classList.contains('dataTables_empty') && !rows[r].querySelector('.dataTables_empty')) {
            hasData = true;
            break;
          }
        }
        if (hasData) {
          renderTeacherCards();
          // If cards are successfully rendered, stop fast polling
          if (cardsContainer.querySelectorAll('.itc-card').length > 0) {
            clearInterval(pollInterval);
          }
        }
        if (pollAttempts >= 40) {
          clearInterval(pollInterval);
        }
      }, 350);
    }
  })();
`;
