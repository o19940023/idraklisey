/**
 * 2026–2027 FLAGSHIP MOBILE MEDICAL SERVICES MODULE ("Tibbi Xidmət")
 * Covers EVERY page under /panel/medical/* & /panel/admissions/ambulatory-requests:
 *   1. Multi-tab Medical Results (/panel/medical/medical_results)
 *   2. Allergy & Sickness (/panel/medical/allergy_sickness)
 *   3. Ambulatory Journals (/panel/medical/ambulatory_journals)
 *   4. Mantu Journals (/panel/medical/mantu_journals)
 *   5. Vaccination Journals (/panel/medical/vaccination_journals)
 *   6. Daily Meals Controls / Braj (/panel/medical/daily_meals_controls)
 *   7. Reference / Sick Note Journals (/panel/medical/reference_journals)
 *   8. Sanitary Inspection Journals (/panel/medical/sanitary_inspection_journals)
 *   9. Meal Quality & First-Time Medical Applications
 *  10. Medical Excuses (/panel/medical/excuses)
 *  11. Medical Cards Checklist (/panel/medical/medical_cards)
 *  12. Psychology Index & Assessment Show (/panel/medical/psychology & /show/:id)
 *  13. Ambulatory Requests (/panel/admissions/ambulatory-requests)
 */

export const MEDICAL_MOBILE_CSS = `
  /* =========================================================
     TİBBİ XİDMƏT — 2026–2027 FLAGSHIP MOBILE DESIGN (ALL PAGES)
     ========================================================= */
  html.idrak-medical-route .page-content,
  html.idrak-medical-route .main-content,
  body.idrak-medical-mobile,
  body.idrak-medical-mobile .main-content,
  body.idrak-medical-mobile .page-content {
    padding: 0 !important;
    margin: 0 !important;
    background: #F4F7FC !important;
    overflow-x: hidden !important;
  }

  html.idrak-medical-route .page-content > .container-fluid,
  body.idrak-medical-mobile .page-content > .container-fluid {
    padding: 0 12px 104px 12px !important;
    margin: 0 !important;
  }

  html.idrak-medical-route .page-title-box,
  body.idrak-medical-mobile .page-title-box,
  body.idrak-medical-mobile .idrak-med-orig-title-row {
    display: none !important;
  }

  /* =========================================================
     1. SEAMLESS DEEP MIDNIGHT NAVY CURVED HEADER (0px GAP)
     ========================================================= */
  #idrak-med-dark-header {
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

  .imed-top-row {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
  }

  .imed-title-pill {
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
    max-width: 56% !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .imed-actions {
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
    flex-shrink: 0 !important;
  }

  .imed-dh-btn {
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

  .imed-dh-btn:active { transform: scale(0.95) !important; }
  .imed-dh-btn.imed-icon { width: 32px !important; padding: 0 !important; }
  .imed-dh-btn.imed-primary {
    background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%) !important;
    border-color: rgba(96, 165, 250, 0.55) !important;
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.35) !important;
  }
  .imed-dh-btn.imed-success {
    background: linear-gradient(135deg, #059669 0%, #047857 100%) !important;
    border-color: rgba(52, 211, 153, 0.5) !important;
  }
  .imed-dh-btn.imed-danger {
    background: rgba(239, 68, 68, 0.22) !important;
    border-color: rgba(248, 113, 113, 0.5) !important;
    color: #FECACA !important;
  }
  .imed-dh-btn.is-active {
    background: #2563EB !important;
    border-color: #60A5FA !important;
  }

  /* Compact Dark-Glass KPI Strip (3 or 4 cols) */
  .imed-kpis {
    display: grid !important;
    grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
    gap: 6px !important;
  }
  .imed-kpis.cols-3 {
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
  }
  .imed-kpi {
    background: rgba(255, 255, 255, 0.08) !important;
    border: 1px solid rgba(255, 255, 255, 0.12) !important;
    border-radius: 13px !important;
    padding: 7px 8px !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 2px !important;
  }
  .imed-kpi-lbl {
    font-size: 8.5px !important;
    font-weight: 700 !important;
    color: rgba(203, 213, 225, 0.85) !important;
    text-transform: uppercase !important;
    letter-spacing: 0.25px !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }
  .imed-kpi-val {
    font-size: 16px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    line-height: 1.15 !important;
  }

  /* Dark-Glass Live Search Input */
  .imed-search {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
    background: rgba(255, 255, 255, 0.11) !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    border-radius: 13px !important;
    padding: 0 11px !important;
    height: 40px !important;
  }
  .imed-search i { color: rgba(203, 213, 225, 0.85) !important; font-size: 13px !important; flex-shrink: 0 !important; }
  .imed-search input {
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
  .imed-search input::placeholder { color: rgba(203, 213, 225, 0.65) !important; }
  .imed-search-clear {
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
  .imed-search-clear.is-visible { display: inline-flex !important; }

  /* Excuses Status Pills inside Dark Header */
  .imed-status-pills {
    display: flex !important;
    gap: 6px !important;
    overflow-x: auto !important;
    scrollbar-width: none !important;
    -webkit-overflow-scrolling: touch !important;
  }
  .imed-status-pills::-webkit-scrollbar { display: none !important; }
  .imed-status-pill {
    flex: 0 0 auto !important;
    padding: 6px 12px !important;
    border-radius: 999px !important;
    font-size: 11.5px !important;
    font-weight: 800 !important;
    background: rgba(255, 255, 255, 0.09) !important;
    border: 1px solid rgba(255, 255, 255, 0.15) !important;
    color: #E2E8F0 !important;
    text-decoration: none !important;
    white-space: nowrap !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
  }
  .imed-status-pill.active {
    background: linear-gradient(135deg, #2563EB 0%, #3B82F6 100%) !important;
    border-color: rgba(147, 197, 253, 0.6) !important;
    color: #FFFFFF !important;
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.35) !important;
  }

  /* =========================================================
     2. MULTI-TAB MEDICAL RESULTS (#medical-tabs)
     ========================================================= */
  body.idrak-medical-mobile #medical-tabs {
    display: flex !important;
    flex-wrap: nowrap !important;
    overflow-x: auto !important;
    -webkit-overflow-scrolling: touch !important;
    gap: 6px !important;
    background: #FFFFFF !important;
    padding: 6px !important;
    border-radius: 16px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 3px 12px rgba(15, 23, 42, 0.04) !important;
    margin: 0 0 12px 0 !important;
    scrollbar-width: none !important;
  }
  body.idrak-medical-mobile #medical-tabs::-webkit-scrollbar { display: none !important; }
  body.idrak-medical-mobile #medical-tabs .nav-item { flex: 0 0 auto !important; }
  body.idrak-medical-mobile #medical-tabs .nav-link {
    border: none !important;
    border-radius: 11px !important;
    padding: 8px 13px !important;
    font-size: 12px !important;
    font-weight: 800 !important;
    color: #475569 !important;
    background: transparent !important;
    white-space: nowrap !important;
  }
  body.idrak-medical-mobile #medical-tabs .nav-link.active {
    background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%) !important;
    color: #FFFFFF !important;
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.28) !important;
  }

  /* Collapsible Filter Panel */
  body.idrak-medical-mobile .idrak-med-filter-wrap.is-collapsed {
    display: none !important;
  }
  body.idrak-medical-mobile .idrak-med-filter-wrap {
    background: #FFFFFF !important;
    border-radius: 20px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06) !important;
    margin-bottom: 12px !important;
    padding: 13px !important;
  }
  body.idrak-medical-mobile .idrak-med-filter-wrap .form-control,
  body.idrak-medical-mobile .idrak-med-filter-wrap .form-select,
  body.idrak-medical-mobile .idrak-med-filter-wrap .select2-container,
  body.idrak-medical-mobile .idrak-med-filter-wrap .select2-selection--single {
    width: 100% !important;
    min-height: 40px !important;
    height: 40px !important;
    border-radius: 12px !important;
    font-size: 13px !important;
  }

  /* =========================================================
     3. UNIVERSAL MEDICAL DATATABLE -> 2026 MOBILE CARDS
     ========================================================= */
  body.idrak-medical-dt-mode .idrak-med-table-card {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    margin: 0 !important;
  }
  body.idrak-medical-dt-mode .idrak-med-table-card > .card-body {
    padding: 0 !important;
    background: transparent !important;
  }
  body.idrak-medical-dt-mode .datatable-responsive-container,
  body.idrak-medical-dt-mode .dataTables_wrapper,
  body.idrak-medical-dt-mode .datatable-header-tools,
  body.idrak-medical-dt-mode .datatable-footer-tools,
  body.idrak-medical-dt-mode .dt-buttons,
  body.idrak-medical-dt-mode .dataTables_info,
  body.idrak-medical-dt-mode .dataTables_paginate,
  body.idrak-medical-dt-mode .dataTables_processing,
  body.idrak-medical-dt-mode .datatable-tab-pane > .d-flex.justify-content-end {
    display: none !important;
  }

  #idrak-med-cards-list {
    display: flex !important;
    flex-direction: column !important;
    gap: 9px !important;
  }

  .imed-card {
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
  .imed-card::before {
    content: '' !important;
    position: absolute !important;
    left: 0 !important;
    top: 0 !important;
    bottom: 0 !important;
    width: 3.5px !important;
    background: linear-gradient(180deg, #E11D48 0%, #FB7185 100%) !important;
  }
  .imed-card:active { transform: scale(0.985) !important; background: #F8FAFC !important; }

  .imed-ico {
    width: 42px !important;
    height: 42px !important;
    border-radius: 13px !important;
    background: linear-gradient(145deg, #881337 0%, #BE123C 58%, #E11D48 100%) !important;
    color: #FFFFFF !important;
    font-size: 16px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    flex-shrink: 0 !important;
    box-shadow: 0 4px 10px rgba(225, 29, 72, 0.22) !important;
  }

  .imed-body { flex: 1 !important; min-width: 0 !important; }
  .imed-name {
    font-size: 14px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    line-height: 1.25 !important;
  }
  .imed-sub {
    font-size: 11.5px !important;
    font-weight: 600 !important;
    color: #64748B !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    margin-top: 2px !important;
  }
  .imed-meta {
    display: flex !important;
    align-items: center !important;
    flex-wrap: wrap !important;
    gap: 5px !important;
    margin-top: 6px !important;
  }
  .imed-chip {
    font-size: 10.5px !important;
    font-weight: 700 !important;
    padding: 2px 8px !important;
    border-radius: 999px !important;
    background: #F1F5F9 !important;
    color: #475569 !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 4px !important;
    max-width: 100% !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    white-space: nowrap !important;
  }
  .imed-chip.blue { background: #EFF6FF !important; color: #1D4ED8 !important; }
  .imed-chip.green { background: #ECFDF5 !important; color: #059669 !important; }
  .imed-chip.amber { background: #FEF3C7 !important; color: #92400E !important; }
  .imed-chip.red { background: #FEF2F2 !important; color: #DC2626 !important; }
  .imed-chev { color: #94A3B8 !important; font-size: 12px !important; flex-shrink: 0 !important; }

  /* Mobile Pager */
  #idrak-med-pager {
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
  #idrak-med-pager.is-visible { display: flex !important; }
  .imed-pg-btn {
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
  .imed-pg-btn:disabled { opacity: 0.42 !important; pointer-events: none !important; }
  .imed-pg-info { font-size: 11.5px !important; font-weight: 700 !important; color: #475569 !important; }

  /* =========================================================
     4. MEDICAL EXCUSES (/panel/medical/excuses) MOBILE CARDS
     ========================================================= */
  body.idrak-med-excuses-mode .container-fluid > .row.mb-3:first-of-type,
  body.idrak-med-excuses-mode .table-responsive {
    display: none !important;
  }
  body.idrak-med-excuses-mode .card {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
  }
  body.idrak-med-excuses-mode .card-body { padding: 0 !important; }

  .imex-card {
    background: #FFFFFF !important;
    border-radius: 18px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    border-left: 4px solid #E11D48 !important;
    box-shadow: 0 4px 14px rgba(15, 23, 42, 0.045) !important;
    padding: 13px 14px !important;
    margin-bottom: 10px !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 8px !important;
  }
  .imex-top { display: flex !important; align-items: flex-start !important; justify-content: space-between !important; gap: 8px !important; }
  .imex-student { font-size: 15px !important; font-weight: 800 !important; color: #0F172A !important; }
  .imex-note-box {
    background: #F8FAFC !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 11px !important;
    padding: 8px 10px !important;
    font-size: 12px !important;
    color: #334155 !important;
  }
  .imex-actions { display: flex !important; flex-wrap: wrap !important; gap: 6px !important; padding-top: 6px !important; border-top: 1px solid #F1F5F9 !important; }
  .imex-btn {
    flex: 1 1 auto !important;
    min-height: 36px !important;
    border-radius: 11px !important;
    border: 1px solid #E2E8F0 !important;
    background: #F8FAFC !important;
    color: #0F172A !important;
    font-size: 11.5px !important;
    font-weight: 800 !important;
    padding: 6px 10px !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 5px !important;
    text-decoration: none !important;
    cursor: pointer !important;
  }
  .imex-btn.doc { background: #FEF2F2 !important; border-color: #FECACA !important; color: #DC2626 !important; }
  .imex-btn.approve { background: #ECFDF5 !important; border-color: #A7F3D0 !important; color: #047857 !important; }
  .imex-btn.reject { background: #FEF2F2 !important; border-color: #FECACA !important; color: #DC2626 !important; }

  /* =========================================================
     5. MEDICAL CARDS CHECKLIST (/panel/medical/medical_cards)
     ========================================================= */
  body.idrak-med-cards-mode .idrak-mc-stats-col,
  body.idrak-med-cards-mode #medical-cards-table thead th:nth-child(1),
  body.idrak-med-cards-mode #medical-cards-table thead th:nth-child(2),
  body.idrak-med-cards-mode #medical-cards-table thead th:nth-child(3),
  body.idrak-med-cards-mode #medical-cards-table thead th:nth-child(5),
  body.idrak-med-cards-mode #medical-cards-table thead th:nth-child(6),
  body.idrak-med-cards-mode .card-header #table-quick-search,
  body.idrak-med-cards-mode .card-header .input-group {
    display: none !important;
  }
  body.idrak-med-cards-mode #medical-cards-table,
  body.idrak-med-cards-mode #medical-cards-table tbody {
    display: flex !important;
    flex-direction: column !important;
    border: none !important;
  }
  body.idrak-med-cards-mode #medical-cards-table thead {
    display: block !important;
    background: transparent !important;
    margin-bottom: 8px !important;
  }
  body.idrak-med-cards-mode #medical-cards-table thead tr,
  body.idrak-med-cards-mode #medical-cards-table thead th:nth-child(4) {
    display: block !important;
    width: 100% !important;
    border: none !important;
    padding: 0 !important;
    background: transparent !important;
  }
  body.idrak-med-cards-mode #medical-cards-table tbody tr.student-card-row {
    display: grid !important;
    grid-template-columns: 1fr auto !important;
    gap: 8px !important;
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    border-left: 3.5px solid #2563EB !important;
    border-radius: 16px !important;
    padding: 12px 13px !important;
    margin-bottom: 9px !important;
    box-shadow: 0 3px 10px rgba(15, 23, 42, 0.035) !important;
    align-items: center !important;
  }
  body.idrak-med-cards-mode #medical-cards-table tbody tr.student-card-row td {
    border: none !important;
    padding: 0 !important;
    background: transparent !important;
  }
  body.idrak-med-cards-mode #medical-cards-table tbody tr.student-card-row td:nth-child(1) { display: none !important; }
  body.idrak-med-cards-mode #medical-cards-table tbody tr.student-card-row td:nth-child(2) { grid-column: 1 / 2 !important; font-size: 14px !important; font-weight: 800 !important; }
  body.idrak-med-cards-mode #medical-cards-table tbody tr.student-card-row td:nth-child(4) { grid-column: 2 / 3 !important; grid-row: 1 / 2 !important; }
  body.idrak-med-cards-mode #medical-cards-table tbody tr.student-card-row td:nth-child(3) { grid-column: 1 / 2 !important; }
  body.idrak-med-cards-mode #medical-cards-table tbody tr.student-card-row td:nth-child(6) { grid-column: 2 / 3 !important; text-align: right !important; font-size: 11px !important; }
  body.idrak-med-cards-mode #medical-cards-table tbody tr.student-card-row td:nth-child(5) { grid-column: 1 / -1 !important; }

  /* =========================================================
     6. DETAIL BOTTOM SHEET & ALL MEDICAL MODALS
     ========================================================= */
  #idrak-med-sheet-backdrop {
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
  #idrak-med-sheet {
    width: 100% !important;
    max-height: 86vh !important;
    overflow-y: auto !important;
    background: #FFFFFF !important;
    border-radius: 26px 26px 0 0 !important;
    padding: 10px 16px 26px 16px !important;
    box-shadow: 0 -14px 40px rgba(8, 16, 40, 0.25) !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 12px !important;
  }
  .imed-sheet-handle { width: 40px !important; height: 4px !important; border-radius: 99px !important; background: #CBD5E1 !important; margin: 0 auto 2px auto !important; }
  .imed-sheet-grid { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 8px !important; }
  .imed-sheet-cell { background: #F8FAFC !important; border: 1px solid #E2E8F0 !important; border-radius: 13px !important; padding: 9px 11px !important; }
  .imed-sheet-cell.full { grid-column: 1 / -1 !important; }
  .imed-sheet-k { font-size: 9.5px !important; font-weight: 800 !important; color: #64748B !important; text-transform: uppercase !important; letter-spacing: 0.3px !important; }
  .imed-sheet-v { font-size: 12.5px !important; font-weight: 800 !important; color: #0F172A !important; margin-top: 2px !important; word-break: break-word !important; }
  .imed-sheet-actions { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 8px !important; }
  .imed-sheet-act {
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
  .imed-sheet-act.primary { background: #EFF6FF !important; border-color: #BFDBFE !important; color: #1D4ED8 !important; }
  .imed-sheet-act.success { background: #ECFDF5 !important; border-color: #A7F3D0 !important; color: #047857 !important; }
  .imed-sheet-act.danger { background: #FEF2F2 !important; border-color: #FECACA !important; color: #DC2626 !important; }

  /* All Medical Modals -> Native Dark-Header Bottom Sheets */
  body.idrak-medical-mobile .modal .modal-dialog {
    margin: 0 !important;
    position: fixed !important;
    left: 0 !important;
    right: 0 !important;
    bottom: 0 !important;
    max-width: 100vw !important;
    width: 100vw !important;
    transform: none !important;
  }
  body.idrak-medical-mobile .modal .modal-content {
    border-radius: 26px 26px 0 0 !important;
    border: none !important;
    max-height: 90vh !important;
    overflow: hidden !important;
    background: #F4F7FC !important;
  }
  body.idrak-medical-mobile .modal .modal-header {
    background: linear-gradient(180deg, #081028 0%, #10204A 100%) !important;
    color: #FFFFFF !important;
    padding: 15px 16px !important;
    border-bottom: none !important;
    border-radius: 26px 26px 0 0 !important;
  }
  body.idrak-medical-mobile .modal .modal-header .modal-title { color: #FFFFFF !important; font-size: 15.5px !important; font-weight: 800 !important; }
  body.idrak-medical-mobile .modal .modal-header .btn-close { filter: invert(1) grayscale(100%) brightness(200%) !important; }
  body.idrak-medical-mobile .modal .modal-body {
    padding: 14px 14px 28px 14px !important;
    max-height: 76vh !important;
    overflow-y: auto !important;
    background: #F4F7FC !important;
  }
  body.idrak-medical-mobile .modal .modal-footer {
    background: #FFFFFF !important;
    border-top: 1px solid #E2E8F0 !important;
    padding: 12px 16px !important;
  }
`;

export const MEDICAL_MOBILE_JS = `
  (function() {
    try {
      var path = window.location.pathname || '';
      var isMedical = path.indexOf('/medical') !== -1 || path.indexOf('/ambulatory-requests') !== -1;
      if (!isMedical) return;

      document.body.classList.add('idrak-medical-mobile');
      if (document.documentElement) document.documentElement.classList.add('idrak-medical-route');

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
      if (titleBox && titleBox.closest('.row')) titleBox.closest('.row').classList.add('idrak-med-orig-title-row');
      var rawTitle = titleBox ? (titleBox.querySelector('h4')?.textContent || '').replace(/\\s+/g, ' ').trim() : 'Tibbi Xidmət';
      var pageLabel = rawTitle || 'Tibbi Xidmət';

      // =========================================================
      // PATTERN 1: MEDICAL EXCUSES (/panel/medical/excuses)
      // =========================================================
      if (path.indexOf('/medical/excuses') !== -1) {
        document.body.classList.add('idrak-med-excuses-mode');
        var statusLinks = container.querySelectorAll('.btn-group a.btn');
        var pillsHtml = '';
        statusLinks.forEach(function(a) {
          var isAct = a.className.indexOf('btn-outline-') === -1;
          var txt = (a.textContent || '').replace(/\\s+/g, ' ').trim();
          pillsHtml += '<a href="' + esc(a.href) + '" class="imed-status-pill' + (isAct ? ' active' : '') + '">' + esc(txt) + '</a>';
        });

        if (!document.getElementById('idrak-med-dark-header')) {
          var exHdr = document.createElement('div');
          exHdr.id = 'idrak-med-dark-header';
          exHdr.innerHTML = ''
            + '<div class="imed-top-row">'
            + '  <span class="imed-title-pill"><i class="fas fa-stethoscope" style="color:#FB7185;"></i>' + esc(pageLabel) + '</span>'
            + '  <button type="button" class="imed-dh-btn imed-icon" id="imed-ex-ref"><i class="fas fa-sync-alt"></i></button>'
            + '</div>'
            + '<div class="imed-status-pills">' + pillsHtml + '</div>'
            + '<div class="imed-search"><i class="fas fa-search"></i><input type="text" id="imed-ex-search" placeholder="Şagird, sinif və ya valideyn axtar..." /></div>';
          pageContent.insertBefore(exHdr, pageContent.firstChild);
          var rB = document.getElementById('imed-ex-ref');
          if (rB) rB.addEventListener('click', function() { window.location.reload(); });
        }

        var exList = document.getElementById('idrak-med-cards-list');
        if (!exList) {
          exList = document.createElement('div');
          exList.id = 'idrak-med-cards-list';
          container.insertBefore(exList, container.firstChild);
        }

        var rows = container.querySelectorAll('table tbody tr[id^="req-row-"]');
        exList.innerHTML = '';
        if (!rows.length) {
          exList.innerHTML = '<div style="text-align:center;padding:32px 14px;background:#FFFFFF;border-radius:18px;border:1px solid rgba(15,23,42,0.06);color:#64748B;font-size:13px;font-weight:700;"><i class="fas fa-file-medical" style="display:block;font-size:24px;color:#94A3B8;margin-bottom:8px;"></i>Bu bölmədə arayış müraciəti tapılmadı</div>';
        } else {
          rows.forEach(function(tr) {
            var tds = tr.querySelectorAll('td');
            var clean = function(el) { return el ? (el.textContent || '').replace(/\\s+/g, ' ').trim() : ''; };
            var stName = clean(tds[1]);
            var clsTxt = clean(tds[2]);
            var parName = clean(tds[3]);
            var datesTxt = clean(tds[4]);
            var docLink = tds[5] ? tds[5].querySelector('a[href]') : null;
            var parNote = clean(tds[6]);
            var docNote = clean(tds[7]);
            var statusTxt = clean(tds[8]);
            var approveBtn = tr.querySelector('.btn-doctor-approve');
            var rejectBtn = tr.querySelector('.btn-doctor-reject');
            var editBtn = tr.querySelector('.btn-doctor-edit');

            var stTone = 'amber';
            if (statusTxt.toLowerCase().indexOf('təsdiq') !== -1) stTone = 'green';
            else if (statusTxt.toLowerCase().indexOf('imtina') !== -1) stTone = 'red';

            var card = document.createElement('div');
            card.className = 'imex-card';
            card.setAttribute('data-search', (stName + ' ' + clsTxt + ' ' + parName + ' ' + datesTxt).toLowerCase());
            card.innerHTML = ''
              + '<div class="imex-top">'
              + '  <div><div class="imex-student">' + esc(stName) + '</div>'
              + '  <div class="imed-meta"><span class="imed-chip blue">' + esc(clsTxt) + '</span><span class="imed-chip ' + stTone + '">' + esc(statusTxt) + '</span></div></div>'
              + '</div>'
              + '<div style="font-size:12px;font-weight:700;color:#475569;"><i class="fas fa-user-friends" style="color:#64748B;margin-right:5px;"></i>Valideyn: ' + esc(parName) + '</div>'
              + '<div style="font-size:12px;font-weight:700;color:#0F172A;"><i class="far fa-calendar-alt" style="color:#2563EB;margin-right:5px;"></i>' + esc(datesTxt) + '</div>'
              + (parNote && parNote !== '-' ? '<div class="imex-note-box"><strong>Valideyn qeydi:</strong> ' + esc(parNote) + '</div>' : '')
              + (docNote && docNote !== '-' ? '<div class="imex-note-box"><strong>Həkim qeydi:</strong> ' + esc(docNote) + '</div>' : '')
              + '<div class="imex-actions"></div>';

            var actBar = card.querySelector('.imex-actions');
            if (docLink) {
              var dA = document.createElement('a');
              dA.href = docLink.href;
              dA.target = '_blank';
              dA.className = 'imex-btn doc';
              dA.innerHTML = '<i class="fas fa-file-medical"></i>Arayış';
              actBar.appendChild(dA);
            }
            if (approveBtn) {
              var aB = document.createElement('button');
              aB.type = 'button';
              aB.className = 'imex-btn approve';
              aB.innerHTML = '<i class="fas fa-check"></i>Təsdiqlə';
              aB.addEventListener('click', function() { approveBtn.click(); });
              actBar.appendChild(aB);
            }
            if (rejectBtn) {
              var rjB = document.createElement('button');
              rjB.type = 'button';
              rjB.className = 'imex-btn reject';
              rjB.innerHTML = '<i class="fas fa-times"></i>İmtina';
              rjB.addEventListener('click', function() { rejectBtn.click(); });
              actBar.appendChild(rjB);
            }
            if (editBtn) {
              var eB = document.createElement('button');
              eB.type = 'button';
              eB.className = 'imex-btn';
              eB.innerHTML = '<i class="fas fa-pen"></i>Redaktə';
              eB.addEventListener('click', function() { editBtn.click(); });
              actBar.appendChild(eB);
            }
            exList.appendChild(card);
          });
        }

        var exSearch = document.getElementById('imed-ex-search');
        if (exSearch) {
          exSearch.addEventListener('input', function() {
            var q = (exSearch.value || '').toLowerCase().trim();
            exList.querySelectorAll('.imex-card').forEach(function(c) {
              c.style.display = (!q || (c.getAttribute('data-search') || '').indexOf(q) !== -1) ? '' : 'none';
            });
          });
        }
        return;
      }

      // =========================================================
      // PATTERN 2: MEDICAL CARDS CHECKLIST (/panel/medical/medical_cards)
      // =========================================================
      if (path.indexOf('/medical/medical_cards') !== -1 || document.getElementById('medical-cards-form')) {
        document.body.classList.add('idrak-med-cards-mode');
        var statTotal = document.getElementById('stat-total');
        var statWith = document.getElementById('stat-with-card');
        var statWithout = document.getElementById('stat-without-card');
        var statPct = document.getElementById('stat-percentage');
        if (statTotal && statTotal.closest('.col-md-8')) {
          statTotal.closest('.col-md-8').classList.add('idrak-mc-stats-col');
        }

        if (!document.getElementById('idrak-med-dark-header')) {
          var pdfBtn = document.getElementById('btn-export-pdf');
          var saveBtn = document.getElementById('btn-batch-save');

          var mcHdr = document.createElement('div');
          mcHdr.id = 'idrak-med-dark-header';
          mcHdr.innerHTML = ''
            + '<div class="imed-top-row">'
            + '  <span class="imed-title-pill"><i class="fas fa-id-card" style="color:#60A5FA;"></i>Tibbi Kartiçkalar</span>'
            + '  <div class="imed-actions">'
            + (pdfBtn ? '<button type="button" class="imed-dh-btn imed-danger" id="imed-mc-pdf"><i class="fas fa-file-pdf"></i>PDF</button>' : '')
            + (saveBtn ? '<button type="button" class="imed-dh-btn imed-success" id="imed-mc-save"><i class="fas fa-save"></i>Yadda saxla</button>' : '')
            + '  </div>'
            + '</div>'
            + '<div class="imed-kpis">'
            + '  <div class="imed-kpi"><span class="imed-kpi-lbl">Cəmi</span><span class="imed-kpi-val" id="imed-mc-tot">' + esc(statTotal ? statTotal.textContent.trim() : '0') + '</span></div>'
            + '  <div class="imed-kpi"><span class="imed-kpi-lbl" style="color:#6EE7B7 !important;">Var</span><span class="imed-kpi-val" id="imed-mc-with">' + esc(statWith ? statWith.textContent.trim() : '0') + '</span></div>'
            + '  <div class="imed-kpi"><span class="imed-kpi-lbl" style="color:#FCA5A5 !important;">Yoxdur</span><span class="imed-kpi-val" id="imed-mc-without">' + esc(statWithout ? statWithout.textContent.trim() : '0') + '</span></div>'
            + '  <div class="imed-kpi"><span class="imed-kpi-lbl" style="color:#93C5FD !important;">Təminat</span><span class="imed-kpi-val" id="imed-mc-pct">' + esc(statPct ? statPct.textContent.trim() : '0%') + '</span></div>'
            + '</div>'
            + '<div class="imed-search"><i class="fas fa-search"></i><input type="text" id="imed-mc-search" placeholder="Şagird adı və ya kod axtar..." /></div>';

          pageContent.insertBefore(mcHdr, pageContent.firstChild);

          var pP = document.getElementById('imed-mc-pdf');
          if (pP && pdfBtn) pP.addEventListener('click', function() { pdfBtn.click(); });
          var pS = document.getElementById('imed-mc-save');
          if (pS && saveBtn) pS.addEventListener('click', function() { saveBtn.click(); });

          var realQuick = document.getElementById('table-quick-search');
          var mcSearch = document.getElementById('imed-mc-search');
          if (mcSearch && realQuick) {
            mcSearch.addEventListener('input', function() {
              realQuick.value = mcSearch.value;
              realQuick.dispatchEvent(new Event('input', { bubbles: true }));
              realQuick.dispatchEvent(new Event('keyup', { bubbles: true }));
            });
          }

          // Sync live KPI counters when class changes or toggle switches
          var syncMcKpis = function() {
            var a = document.getElementById('imed-mc-tot');
            var b = document.getElementById('imed-mc-with');
            var c = document.getElementById('imed-mc-without');
            var d = document.getElementById('imed-mc-pct');
            if (a && statTotal) a.textContent = statTotal.textContent.trim();
            if (b && statWith) b.textContent = statWith.textContent.trim();
            if (c && statWithout) c.textContent = statWithout.textContent.trim();
            if (d && statPct) d.textContent = statPct.textContent.trim();
          };
          if (statTotal && typeof MutationObserver !== 'undefined') {
            [statTotal, statWith, statWithout, statPct].forEach(function(el) {
              if (el) new MutationObserver(syncMcKpis).observe(el, { childList: true, characterData: true, subtree: true });
            });
          }
        }
        return;
      }

      // =========================================================
      // PATTERN 3: PSYCHOLOGY ASSESSMENT SHOW (/medical/psychology/show/:id)
      // =========================================================
      if (path.indexOf('/medical/psychology/show/') !== -1) {
        if (!document.getElementById('idrak-med-dark-header')) {
          var backA = titleBox ? titleBox.querySelector('a[href]') : null;
          var psHdr = document.createElement('div');
          psHdr.id = 'idrak-med-dark-header';
          psHdr.innerHTML = ''
            + '<div class="imed-top-row">'
            + '  <span class="imed-title-pill"><i class="fas fa-brain" style="color:#A78BFA;"></i>' + esc(pageLabel) + '</span>'
            + (backA ? '<a href="' + esc(backA.href) + '" class="imed-dh-btn"><i class="fas fa-arrow-left"></i>Geri</a>' : '')
            + '</div>';
          pageContent.insertBefore(psHdr, pageContent.firstChild);
        }
        return;
      }

      // =========================================================
      // PATTERN 4: ALL MEDICAL DATATABLE PAGES (Standard + Multi-Tab medical_results!)
      // =========================================================
      var getActiveTable = function() {
        var activePane = document.querySelector('#medical-datatables-content .tab-pane.active');
        if (activePane) {
          return activePane.querySelector('table.dataTable') || activePane.querySelector('table');
        }
        return container.querySelector('table.dataTable') || container.querySelector('.datatable-responsive-container table') || container.querySelector('table');
      };

      var activeTbl = getActiveTable();
      if (!activeTbl) return;

      document.body.classList.add('idrak-medical-dt-mode');

      var getMedDt = function(tbl) {
        if (!tbl) return null;
        try {
          if (window.jQuery && window.jQuery.fn && window.jQuery.fn.DataTable) {
            if (window.jQuery.fn.dataTable && window.jQuery.fn.dataTable.ext) {
              window.jQuery.fn.dataTable.ext.errMode = 'none';
            }
            if (window.jQuery.fn.dataTable.isDataTable(tbl)) {
              return window.jQuery(tbl).DataTable({ retrieve: true });
            }
          }
        } catch (e) {}
        return null;
      };

      var tblCard = activeTbl.closest ? activeTbl.closest('.card') : null;
      if (tblCard && !document.getElementById('medical-tabs')) {
        tblCard.classList.add('idrak-med-table-card');
      }

      var medFilterWrap = document.getElementById('medical-filters-content') || (document.querySelector('.filter-area') ? (document.querySelector('.filter-area').closest('.card') || document.querySelector('.filter-area')) : null);
      if (medFilterWrap) medFilterWrap.classList.add('idrak-med-filter-wrap', 'is-collapsed');

      if (!document.getElementById('idrak-med-dark-header')) {
        var realAddBtn = document.getElementById('open-create-modal');
        var dHdr = document.createElement('div');
        dHdr.id = 'idrak-med-dark-header';
        dHdr.innerHTML = ''
          + '<div class="imed-top-row">'
          + '  <span class="imed-title-pill"><i class="fas fa-heartbeat" style="color:#FB7185;"></i><span id="imed-hdr-title">' + esc(pageLabel) + '</span></span>'
          + '  <div class="imed-actions">'
          + (realAddBtn ? '<button type="button" class="imed-dh-btn imed-primary" id="imed-add-btn"><i class="fas fa-plus"></i><span>Yeni</span></button>' : '')
          + '    <button type="button" class="imed-dh-btn imed-icon" id="imed-ref-btn" title="Yenilə"><i class="fas fa-sync-alt"></i></button>'
          + (medFilterWrap ? '<button type="button" class="imed-dh-btn" id="imed-flt-btn"><i class="fas fa-sliders-h"></i><span>Filtr</span></button>' : '')
          + '  </div>'
          + '</div>'
          + '<div class="imed-kpis cols-3">'
          + '  <div class="imed-kpi"><span class="imed-kpi-lbl">Cəmi Qeyd</span><span class="imed-kpi-val" id="imed-kpi-total">0</span></div>'
          + '  <div class="imed-kpi"><span class="imed-kpi-lbl">Səhifədə</span><span class="imed-kpi-val" id="imed-kpi-shown">0</span></div>'
          + '  <div class="imed-kpi"><span class="imed-kpi-lbl">Səhifə</span><span class="imed-kpi-val" id="imed-kpi-page">1/1</span></div>'
          + '</div>'
          + '<div class="imed-search">'
          + '  <i class="fas fa-search"></i>'
          + '  <input type="text" id="imed-quick-search" placeholder="Ad, soyad, diaqnoz və ya tarix axtar..." />'
          + '  <button type="button" class="imed-search-clear" id="imed-search-clear">✕</button>'
          + '</div>';

        pageContent.insertBefore(dHdr, pageContent.firstChild);

        var aB = document.getElementById('imed-add-btn');
        if (aB && realAddBtn) aB.addEventListener('click', function() { realAddBtn.click(); });

        var fB = document.getElementById('imed-flt-btn');
        if (fB && medFilterWrap) {
          fB.addEventListener('click', function() {
            var open = !medFilterWrap.classList.toggle('is-collapsed');
            fB.classList.toggle('is-active', open);
          });
        }

        var rfB = document.getElementById('imed-ref-btn');
        if (rfB) {
          rfB.addEventListener('click', function() {
            var dt = getMedDt(getActiveTable());
            if (dt && dt.ajax && typeof dt.ajax.reload === 'function') {
              dt.ajax.reload(function() { setTimeout(renderMedCards, 80); }, false);
            } else {
              window.location.reload();
            }
          });
        }

        var qIn = document.getElementById('imed-quick-search');
        var qClr = document.getElementById('imed-search-clear');
        var doMedSearch = function(val) {
          if (qClr) qClr.classList.toggle('is-visible', !!val);
          var dt = getMedDt(getActiveTable());
          if (dt && typeof dt.search === 'function') {
            try { dt.search(val).draw(); } catch (e) {}
          }
        };
        if (qIn) qIn.addEventListener('input', function() { doMedSearch(qIn.value); });
        if (qClr && qIn) qClr.addEventListener('click', function() { qIn.value = ''; doMedSearch(''); });
      }

      var cardsHost = document.getElementById('medical-datatables-content') || (tblCard ? tblCard.querySelector('.card-body') : container);
      var medCardsWrap = document.getElementById('idrak-med-cards-list');
      if (!medCardsWrap && cardsHost) {
        medCardsWrap = document.createElement('div');
        medCardsWrap.id = 'idrak-med-cards-list';
        cardsHost.parentNode.insertBefore(medCardsWrap, cardsHost.nextSibling);
      }

      var medPager = document.getElementById('idrak-med-pager');
      if (!medPager && medCardsWrap) {
        medPager = document.createElement('div');
        medPager.id = 'idrak-med-pager';
        medPager.innerHTML = '<button type="button" class="imed-pg-btn" id="imed-pg-prev"><i class="fas fa-chevron-left"></i>Əvvəlki</button>'
          + '<div class="imed-pg-info" id="imed-pg-info"></div>'
          + '<button type="button" class="imed-pg-btn" id="imed-pg-next">Növbəti<i class="fas fa-chevron-right"></i></button>';
        medCardsWrap.parentNode.insertBefore(medPager, medCardsWrap.nextSibling);
        var pPrv = document.getElementById('imed-pg-prev');
        var pNxt = document.getElementById('imed-pg-next');
        if (pPrv) pPrv.addEventListener('click', function() { var dt = getMedDt(getActiveTable()); if (dt) { dt.page('previous').draw('page'); window.scrollTo({ top: 0, behavior: 'smooth' }); } });
        if (pNxt) pNxt.addEventListener('click', function() { var dt = getMedDt(getActiveTable()); if (dt) { dt.page('next').draw('page'); window.scrollTo({ top: 0, behavior: 'smooth' }); } });
      }

      var openMedSheet = function(headers, tds, actTd) {
        var prev = document.getElementById('idrak-med-sheet-backdrop');
        if (prev && prev.parentNode) prev.parentNode.removeChild(prev);
        var clean = function(el) { return el ? (el.textContent || '').replace(/\\s+/g, ' ').trim() : ''; };

        var fieldsHtml = '';
        var titleVal = 'Tibbi Qeyd';
        for (var i = 0; i < tds.length; i++) {
          if (tds[i] === actTd) continue;
          var h = headers[i] || ('Məlumat ' + (i + 1));
          var hLow = h.toLowerCase();
          if (hLow === '#' || hLow === 'id' || hLow === '№' || hLow === 'sıra') continue;
          var v = clean(tds[i]);
          if (!v || v === '-' || v === '—') continue;
          if (titleVal === 'Tibbi Qeyd' && v.length > 2) titleVal = v;
          var isLong = v.length > 36;
          fieldsHtml += '<div class="imed-sheet-cell' + (isLong ? ' full' : '') + '"><div class="imed-sheet-k">' + esc(h) + '</div><div class="imed-sheet-v">' + esc(v) + '</div></div>';
        }

        var bd = document.createElement('div');
        bd.id = 'idrak-med-sheet-backdrop';
        bd.innerHTML = '<div id="idrak-med-sheet">'
          + '<div class="imed-sheet-handle"></div>'
          + '<div style="display:flex;align-items:center;gap:12px;">'
          + '  <div class="imed-ico" style="width:46px;height:46px;border-radius:15px;"><i class="fas fa-notes-medical"></i></div>'
          + '  <div style="flex:1;min-width:0;"><div style="font-size:15.5px;font-weight:900;color:#0F172A;line-height:1.25;">' + esc(titleVal) + '</div></div>'
          + '  <button type="button" id="imed-sheet-close" style="width:32px;height:32px;border-radius:16px;border:none;background:#F1F5F9;color:#475569;font-size:18px;font-weight:700;">×</button>'
          + '</div>'
          + '<div class="imed-sheet-grid">' + fieldsHtml + '</div>'
          + '<div class="imed-sheet-actions" id="imed-sheet-actions"></div>'
          + '</div>';

        document.body.appendChild(bd);
        var close = function() { if (bd && bd.parentNode) bd.parentNode.removeChild(bd); };
        bd.addEventListener('click', function(ev) {
          if (ev.target === bd || (ev.target && ev.target.id === 'imed-sheet-close')) close();
        });

        var actWrap = document.getElementById('imed-sheet-actions');
        var btns = actTd ? actTd.querySelectorAll('a, button') : [];
        if (actWrap && btns.length) {
          btns.forEach(function(orig) {
            var ico = orig.querySelector('i');
            var icoCls = ico ? ico.className : 'fas fa-bolt';
            var bCls = orig.className || '';
            var lbl = (orig.getAttribute('data-bs-original-title') || orig.getAttribute('title') || orig.textContent || '').replace(/\\s+/g, ' ').trim();
            var tone = '';
            if (icoCls.indexOf('fa-pdf') !== -1 || icoCls.indexOf('fa-print') !== -1) { lbl = lbl || 'PDF Çap'; tone = 'primary'; }
            else if (icoCls.indexOf('fa-eye') !== -1) { lbl = lbl || 'Ətraflı bax'; tone = 'primary'; }
            else if (icoCls.indexOf('fa-pen') !== -1 || icoCls.indexOf('fa-edit') !== -1) { lbl = lbl || 'Düzəliş et'; tone = 'primary'; }
            else if (icoCls.indexOf('fa-check') !== -1) { lbl = lbl || 'Təsdiqlə'; tone = 'success'; }
            else if (icoCls.indexOf('fa-trash') !== -1 || bCls.indexOf('danger') !== -1) { lbl = lbl || 'Sil'; tone = 'danger'; }
            if (!lbl) lbl = 'Əməliyyat';

            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'imed-sheet-act ' + tone;
            b.innerHTML = '<i class="' + esc(icoCls) + '"></i><span>' + esc(lbl) + '</span>';
            b.addEventListener('click', function() { close(); orig.click(); });
            actWrap.appendChild(b);
          });
        }
      };

      var renderMedCards = function() {
        var tbl = getActiveTable();
        var cw = document.getElementById('idrak-med-cards-list');
        if (!tbl || !cw) return;

        var headTbl = (tbl.closest('.dataTables_wrapper') ? tbl.closest('.dataTables_wrapper').querySelector('.dataTables_scrollHead table') : null) || tbl;
        var ths = headTbl.querySelectorAll('thead th');
        var headers = [];
        for (var h = 0; h < ths.length; h++) {
          headers.push((ths[h].textContent || '').replace(/\\s+/g, ' ').trim());
        }

        var tbody = tbl.querySelector('tbody');
        var rows = tbody ? tbody.querySelectorAll('tr') : [];
        cw.innerHTML = '';

        var clean = function(el) { return el ? (el.textContent || '').replace(/\\s+/g, ' ').trim() : ''; };
        var shownCount = 0;

        if (!rows.length || (tbody && tbody.querySelector('.dataTables_empty'))) {
          cw.innerHTML = '<div style="text-align:center;padding:30px 14px;background:#FFFFFF;border-radius:18px;border:1px solid rgba(15,23,42,0.06);color:#64748B;font-size:13px;font-weight:700;"><i class="fas fa-notes-medical" style="display:block;font-size:22px;color:#94A3B8;margin-bottom:8px;"></i>Məlumat tapılmadı</div>';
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
              if (txt && txt !== '-' && txt !== '—') {
                vals.push({ k: headers[c] || '', v: txt });
              }
            }

            var mainTitle = vals[0] ? vals[0].v : 'Tibbi Qeyd';
            var subLine = vals[1] ? vals[1].v : '';
            var chips = vals.slice(2, 5).map(function(item, idx) {
              var tone = idx === 0 ? 'blue' : (idx === 1 ? 'green' : 'amber');
              return '<span class="imed-chip ' + tone + '">' + esc(item.v) + '</span>';
            }).join('');

            var card = document.createElement('div');
            card.className = 'imed-card';
            card.innerHTML = '<div class="imed-ico"><i class="fas fa-notes-medical"></i></div>'
              + '<div class="imed-body">'
              + '  <div class="imed-name">' + esc(mainTitle) + '</div>'
              + (subLine ? '<div class="imed-sub">' + esc(subLine) + '</div>' : '')
              + (chips ? '<div class="imed-meta">' + chips + '</div>' : '')
              + '</div>'
              + '<i class="fas fa-chevron-right imed-chev"></i>';
            card.addEventListener('click', function() { openMedSheet(headers, tds, actTd); });
            cw.appendChild(card);
          });
        }

        var dt = getMedDt(tbl);
        var info = (dt && dt.page && typeof dt.page.info === 'function') ? dt.page.info() : null;
        var kt = document.getElementById('imed-kpi-total');
        var ks = document.getElementById('imed-kpi-shown');
        var kp = document.getElementById('imed-kpi-page');
        if (kt) kt.textContent = String(info ? info.recordsDisplay : shownCount);
        if (ks) ks.textContent = String(shownCount);
        if (kp) kp.textContent = info ? ((info.page + 1) + '/' + Math.max(1, info.pages)) : '1/1';

        var pg = document.getElementById('idrak-med-pager');
        if (pg) {
          if (!info || info.pages <= 1) {
            pg.classList.remove('is-visible');
          } else {
            pg.classList.add('is-visible');
            var pInfo = document.getElementById('imed-pg-info');
            var pPrv = document.getElementById('imed-pg-prev');
            var pNxt = document.getElementById('imed-pg-next');
            if (pInfo) pInfo.textContent = (info.start + 1) + '–' + info.end + ' / ' + info.recordsDisplay;
            if (pPrv) pPrv.disabled = info.page <= 0;
            if (pNxt) pNxt.disabled = info.page >= info.pages - 1;
          }
        }
      };

      renderMedCards();

      // Re-render when DataTables draws or when switching tabs on medical_results
      if (!window.__idrakMedObsBound) {
        window.__idrakMedObsBound = true;
        if (window.jQuery) {
          window.jQuery(document).on('draw.dt', 'table', function() {
            setTimeout(renderMedCards, 40);
          });
          window.jQuery(document).on('shown.bs.tab', '#medical-tabs a[data-bs-toggle="tab"]', function(ev) {
            var t = ev.target && ev.target.getAttribute ? ev.target.getAttribute('data-title') : '';
            var ht = document.getElementById('imed-hdr-title');
            if (t && ht) ht.textContent = t;
            setTimeout(renderMedCards, 120);
          });
        }
      }
    } catch (e) {}
  })();
`;
