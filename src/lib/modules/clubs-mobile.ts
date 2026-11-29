/**
 * Dərnəklər — 2026–2027 Flagship Mobile Module
 * Covers ALL 3 routes & ALL Roles (Student, Parent, Teacher/Club Leader, Admissions/Türkan, Admin):
 *   1. /panel/academic/clubs (Management DataTable -> Mobile Cards, KPIs, Bottom-Sheet Actions, Modals)
 *   2. /panel/clubs-catalog (Student/Parent Catalog -> Dark Header, Live Search, Category Pills, Join Modal)
 *   3. /panel/academic/clubs/journal (Club Journal -> Dark Header, Mobile Selector & Responsive Table)
 */

export const CLUBS_MOBILE_CSS = `
  /* =========================================================
     DƏRNƏKLƏR — 2026–2027 FLAGSHIP MOBILE DESIGN (ALL ROLES)
     ========================================================= */
  html.idrak-clubs-route .page-content,
  html.idrak-clubs-route .main-content,
  body.idrak-clubs-mobile,
  body.idrak-clubs-mobile .main-content,
  body.idrak-clubs-mobile .page-content {
    padding: 0 !important;
    margin: 0 !important;
    background: #F4F7FC !important;
    overflow-x: hidden !important;
  }

  html.idrak-clubs-route .page-content > .container-fluid,
  body.idrak-clubs-mobile .page-content > .container-fluid {
    padding: 0 12px 104px 12px !important;
    margin: 0 !important;
  }

  /* Zero-flash: hide web .club-hero-card and desktop page-title-box immediately */
  html.idrak-clubs-route .page-title-box,
  body.idrak-clubs-mobile .page-title-box,
  .page-content .row:has(.club-hero-card) {
    display: none !important;
  }

  /* =========================================================
     1. SHARED SEAMLESS DEEP MIDNIGHT NAVY CURVED HEADER (0px GAP)
     ========================================================= */
  #idrak-clubs-dark-header,
  #idrak-clubs-mgmt-header,
  #idrak-club-journal-header {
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

  .icl-top-row {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
  }

  .icl-actions {
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
    flex-shrink: 0 !important;
  }

  .icl-dh-btn {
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
    position: relative !important;
    transition: transform 0.12s ease, background 0.15s ease !important;
  }

  .icl-dh-btn:active {
    transform: scale(0.95) !important;
  }

  .icl-dh-btn.icl-icon {
    width: 32px !important;
    padding: 0 !important;
  }

  .icl-dh-btn.icl-primary {
    background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%) !important;
    border-color: rgba(96, 165, 250, 0.55) !important;
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.35) !important;
  }

  .icl-dh-btn.icl-amber {
    background: rgba(245, 158, 11, 0.18) !important;
    border-color: rgba(251, 191, 36, 0.45) !important;
    color: #FDE68A !important;
  }

  .icl-dh-btn.is-active {
    background: #2563EB !important;
    border-color: #60A5FA !important;
  }

  .icl-req-badge {
    background: #EF4444 !important;
    color: #FFFFFF !important;
    font-size: 10px !important;
    font-weight: 900 !important;
    padding: 1px 6px !important;
    border-radius: 999px !important;
    line-height: 1.3 !important;
  }

  /* 1-Row 3-Column Dark-Glass KPI Strip */
  .icl-kpis {
    display: grid !important;
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    gap: 7px !important;
  }

  .icl-kpi {
    background: rgba(255, 255, 255, 0.08) !important;
    border: 1px solid rgba(255, 255, 255, 0.12) !important;
    border-radius: 14px !important;
    padding: 8px 9px !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 2px !important;
  }

  .icl-kpi-lbl {
    font-size: 9px !important;
    font-weight: 700 !important;
    color: rgba(203, 213, 225, 0.85) !important;
    text-transform: uppercase !important;
    letter-spacing: 0.3px !important;
    display: flex !important;
    align-items: center !important;
    gap: 4px !important;
  }

  .icl-kpi-val {
    font-size: 17px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    line-height: 1.15 !important;
  }

  /* Dark-Glass Live Search Input */
  .icl-search-bar {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
    background: rgba(255, 255, 255, 0.11) !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    border-radius: 13px !important;
    padding: 0 11px !important;
    height: 40px !important;
  }

  .icl-search-bar i {
    color: rgba(203, 213, 225, 0.85) !important;
    font-size: 13px !important;
    flex-shrink: 0 !important;
  }

  .icl-search-bar input {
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

  .icl-search-bar input::placeholder {
    color: rgba(203, 213, 225, 0.65) !important;
  }

  .icl-search-clear {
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

  .icl-search-clear.is-visible {
    display: inline-flex !important;
  }

  /* =========================================================
     2. ADMIN / MANAGEMENT DATATABLE -> MOBILE CARDS
     ========================================================= */
  body.idrak-clubs-mgmt-mode .idrak-cl-table-card {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    margin: 0 !important;
  }

  body.idrak-clubs-mgmt-mode .idrak-cl-table-card > .card-body {
    padding: 0 !important;
    background: transparent !important;
  }

  body.idrak-clubs-mgmt-mode .idrak-cl-table-card > .card-body > *:not(#idrak-clubs-cards-list):not(#idrak-cl-pager),
  body.idrak-clubs-mgmt-mode .datatable-header-tools,
  body.idrak-clubs-mgmt-mode .datatable-footer-tools,
  body.idrak-clubs-mgmt-mode .dt-buttons,
  body.idrak-clubs-mgmt-mode .dataTables_info,
  body.idrak-clubs-mgmt-mode .dataTables_paginate,
  body.idrak-clubs-mgmt-mode .dataTables_processing {
    display: none !important;
  }

  body.idrak-clubs-mgmt-mode .idrak-cl-filter-wrap.is-collapsed {
    display: none !important;
  }

  body.idrak-clubs-mgmt-mode .idrak-cl-filter-wrap {
    background: #FFFFFF !important;
    border-radius: 20px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06) !important;
    margin-bottom: 12px !important;
    padding: 13px !important;
  }

  #idrak-clubs-cards-list {
    display: flex !important;
    flex-direction: column !important;
    gap: 9px !important;
  }

  .icl-card {
    position: relative !important;
    display: flex !important;
    align-items: center !important;
    gap: 12px !important;
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 3px 12px rgba(15, 23, 42, 0.04) !important;
    border-radius: 18px !important;
    padding: 13px 13px 13px 16px !important;
    cursor: pointer !important;
    overflow: hidden !important;
    transition: transform 0.12s ease !important;
  }

  .icl-card::before {
    content: '' !important;
    position: absolute !important;
    left: 0 !important;
    top: 0 !important;
    bottom: 0 !important;
    width: 3.5px !important;
    background: linear-gradient(180deg, #4F46E5 0%, #2563EB 100%) !important;
  }

  .icl-card:active {
    transform: scale(0.985) !important;
    background: #F8FAFC !important;
  }

  .icl-ico {
    width: 44px !important;
    height: 44px !important;
    border-radius: 14px !important;
    background: linear-gradient(145deg, #081028 0%, #312E81 58%, #4F46E5 100%) !important;
    color: #FFFFFF !important;
    font-size: 17px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    flex-shrink: 0 !important;
    box-shadow: 0 4px 10px rgba(79, 70, 229, 0.24) !important;
  }

  .icl-body {
    flex: 1 !important;
    min-width: 0 !important;
  }

  .icl-name {
    font-size: 14.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    line-height: 1.25 !important;
  }

  .icl-sub {
    font-size: 11.5px !important;
    font-weight: 600 !important;
    color: #64748B !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    margin-top: 2px !important;
  }

  .icl-meta {
    display: flex !important;
    align-items: center !important;
    flex-wrap: wrap !important;
    gap: 5px !important;
    margin-top: 6px !important;
  }

  .icl-chip {
    font-size: 10.5px !important;
    font-weight: 700 !important;
    padding: 2px 8px !important;
    border-radius: 999px !important;
    background: #F1F5F9 !important;
    color: #475569 !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 4px !important;
  }

  .icl-chip.type {
    background: #EEF2FF !important;
    color: #4338CA !important;
  }

  .icl-chip.free {
    background: #ECFDF5 !important;
    color: #059669 !important;
    font-weight: 800 !important;
  }

  .icl-chip.paid {
    background: #FEF3C7 !important;
    color: #92400E !important;
    font-weight: 800 !important;
  }

  .icl-chip.active {
    background: #EFF6FF !important;
    color: #1D4ED8 !important;
  }

  .icl-chip.pending {
    background: #FFF7ED !important;
    color: #C2410C !important;
    border: 1px solid rgba(234, 88, 12, 0.28) !important;
    font-weight: 800 !important;
  }

  .icl-chev {
    color: #94A3B8 !important;
    font-size: 12px !important;
    flex-shrink: 0 !important;
  }

  /* Mobile Pager */
  #idrak-cl-pager {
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

  #idrak-cl-pager.is-visible {
    display: flex !important;
  }

  .icl-pg-btn {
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

  .icl-pg-btn:disabled {
    opacity: 0.42 !important;
    pointer-events: none !important;
  }

  .icl-pg-info {
    font-size: 11.5px !important;
    font-weight: 700 !important;
    color: #475569 !important;
  }

  /* 2026 Club Detail + Actions Bottom Sheet */
  #idrak-club-sheet-backdrop {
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

  #idrak-club-sheet {
    width: 100% !important;
    max-height: 86vh !important;
    overflow-y: auto !important;
    background: #FFFFFF !important;
    border-radius: 26px 26px 0 0 !important;
    padding: 10px 16px 26px 16px !important;
    box-shadow: 0 -14px 40px rgba(8, 16, 40, 0.25) !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 13px !important;
  }

  .icl-sheet-handle {
    width: 40px !important;
    height: 4px !important;
    border-radius: 99px !important;
    background: #CBD5E1 !important;
    margin: 0 auto 2px auto !important;
  }

  .icl-sheet-grid {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 8px !important;
  }

  .icl-sheet-cell {
    background: #F8FAFC !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 13px !important;
    padding: 9px 11px !important;
  }

  .icl-sheet-k {
    font-size: 10px !important;
    font-weight: 800 !important;
    color: #64748B !important;
    text-transform: uppercase !important;
    letter-spacing: 0.3px !important;
  }

  .icl-sheet-v {
    font-size: 13px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    margin-top: 2px !important;
    word-break: break-word !important;
  }

  .icl-sheet-actions {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 8px !important;
  }

  .icl-sheet-act {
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

  .icl-sheet-act.primary { background: #EFF6FF !important; border-color: #BFDBFE !important; color: #1D4ED8 !important; }
  .icl-sheet-act.success { background: #ECFDF5 !important; border-color: #A7F3D0 !important; color: #047857 !important; }
  .icl-sheet-act.amber { background: #FFFBEB !important; border-color: #FDE68A !important; color: #B45309 !important; }
  .icl-sheet-act.danger { background: #FEF2F2 !important; border-color: #FECACA !important; color: #DC2626 !important; }

  /* =========================================================
     3. STUDENT / PARENT CATALOG (/panel/clubs-catalog)
     ========================================================= */
  .idrak-clubs-top-strip {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
  }

  .idrak-clubs-info-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    background: rgba(255, 255, 255, 0.09) !important;
    border: 1px solid rgba(255, 255, 255, 0.14) !important;
    color: #E2E8F0 !important;
    border-radius: 999px !important;
    padding: 5px 11px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    max-width: 72% !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .idrak-clubs-quota-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    background: rgba(16, 185, 129, 0.16) !important;
    border: 1px solid rgba(52, 211, 153, 0.4) !important;
    color: #6EE7B7 !important;
    border-radius: 999px !important;
    padding: 5px 10px !important;
    font-size: 11px !important;
    font-weight: 800 !important;
    flex-shrink: 0 !important;
  }

  .idrak-clubs-toolbar {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
  }

  .idrak-clubs-search-wrap {
    flex: 1 !important;
    position: relative !important;
    display: flex !important;
    align-items: center !important;
  }

  .idrak-clubs-search-wrap i {
    position: absolute !important;
    left: 12px !important;
    color: rgba(148, 163, 184, 0.9) !important;
    font-size: 13px !important;
    pointer-events: none !important;
  }

  .idrak-clubs-search-input {
    width: 100% !important;
    height: 38px !important;
    padding: 0 12px 0 34px !important;
    border-radius: 13px !important;
    border: 1px solid rgba(255, 255, 255, 0.14) !important;
    background: rgba(255, 255, 255, 0.1) !important;
    color: #FFFFFF !important;
    font-size: 13px !important;
    font-weight: 500 !important;
    outline: none !important;
  }

  .idrak-clubs-search-input::placeholder {
    color: rgba(148, 163, 184, 0.85) !important;
  }

  .idrak-clubs-filter-btn {
    height: 38px !important;
    padding: 0 12px !important;
    border-radius: 13px !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    background: rgba(255, 255, 255, 0.09) !important;
    color: #E2E8F0 !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    cursor: pointer !important;
    flex-shrink: 0 !important;
  }

  .idrak-clubs-filter-btn.active {
    background: #2563EB !important;
    border-color: #60A5FA !important;
    color: #FFFFFF !important;
  }

  .idrak-clubs-pills {
    display: flex !important;
    gap: 7px !important;
    overflow-x: auto !important;
    -webkit-overflow-scrolling: touch !important;
    padding: 0 0 10px 0 !important;
    scrollbar-width: none !important;
  }

  .idrak-clubs-pills::-webkit-scrollbar {
    display: none !important;
  }

  .idrak-clubs-pill {
    flex: 0 0 auto !important;
    border-radius: 999px !important;
    padding: 7px 14px !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.08) !important;
    color: #475569 !important;
    box-shadow: 0 2px 6px rgba(15, 23, 42, 0.03) !important;
    cursor: pointer !important;
    white-space: nowrap !important;
  }

  .idrak-clubs-pill.active {
    background: linear-gradient(135deg, #2563EB 0%, #3B82F6 100%) !important;
    border-color: transparent !important;
    color: #FFFFFF !important;
    box-shadow: 0 6px 16px rgba(37, 99, 235, 0.34) !important;
  }

  body.idrak-clubs-mobile .card:has(.bx-filter-alt) {
    display: none !important;
    border-radius: 18px !important;
    margin-bottom: 12px !important;
  }

  body.idrak-clubs-mobile.clubs-filters-open .card:has(.bx-filter-alt) {
    display: block !important;
  }

  body.idrak-clubs-mobile .club-card {
    border-radius: 20px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 6px 20px rgba(15, 23, 42, 0.05) !important;
    background: #FFFFFF !important;
    overflow: hidden !important;
    margin-bottom: 12px !important;
    transition: transform 0.14s ease !important;
  }

  body.idrak-clubs-mobile .club-card:active {
    transform: scale(0.985) !important;
  }

  body.idrak-clubs-mobile .club-card .card-body {
    padding: 15px !important;
  }

  body.idrak-clubs-mobile .club-card .btn-open-join-modal {
    border-radius: 13px !important;
    padding: 11px 14px !important;
    font-size: 13px !important;
    font-weight: 800 !important;
    background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%) !important;
    border: none !important;
    box-shadow: 0 6px 16px rgba(37, 99, 235, 0.3) !important;
  }

  /* =========================================================
     4. ALL CLUB MODALS -> 2026 DARK-HEADER BOTTOM SHEETS
     ========================================================= */
  body.idrak-clubs-mobile .modal .modal-dialog {
    margin: 0 !important;
    position: fixed !important;
    left: 0 !important;
    right: 0 !important;
    bottom: 0 !important;
    max-width: 100vw !important;
    width: 100vw !important;
    transform: none !important;
  }

  body.idrak-clubs-mobile .modal .modal-content {
    border-radius: 26px 26px 0 0 !important;
    border: none !important;
    max-height: 88vh !important;
    overflow: hidden !important;
    background: #F4F7FC !important;
    box-shadow: 0 -14px 40px rgba(8, 16, 40, 0.28) !important;
  }

  body.idrak-clubs-mobile .modal .modal-header {
    background: linear-gradient(180deg, #081028 0%, #10204A 100%) !important;
    color: #FFFFFF !important;
    padding: 15px 16px !important;
    border-bottom: none !important;
    border-radius: 26px 26px 0 0 !important;
  }

  body.idrak-clubs-mobile .modal .modal-header .modal-title {
    color: #FFFFFF !important;
    font-size: 15.5px !important;
    font-weight: 800 !important;
  }

  body.idrak-clubs-mobile .modal .modal-header .btn-close {
    filter: invert(1) grayscale(100%) brightness(200%) !important;
  }

  body.idrak-clubs-mobile .modal .modal-body {
    padding: 14px 14px 26px 14px !important;
    max-height: 75vh !important;
    overflow-y: auto !important;
    background: #F4F7FC !important;
  }

  body.idrak-clubs-mobile .modal .modal-footer {
    background: #FFFFFF !important;
    border-top: 1px solid #E2E8F0 !important;
    padding: 12px 16px !important;
  }

  body.idrak-clubs-mobile .modal .modal-footer .btn-primary,
  body.idrak-clubs-mobile .modal .modal-footer .btn-success {
    border-radius: 12px !important;
    padding: 9px 18px !important;
    font-weight: 800 !important;
  }
`;

export const CLUBS_MOBILE_JS = `
  (function() {
    try {
      var path = window.location.pathname || '';
      if (path.indexOf('/clubs-catalog') === -1 && path.indexOf('/academic/clubs') === -1) return;

      document.body.classList.add('idrak-clubs-mobile');
      if (document.documentElement) document.documentElement.classList.add('idrak-clubs-route');

      var esc = function(s) {
        return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
      };

      var pageContent = document.querySelector('.page-content');
      var container = document.querySelector('.page-content > .container-fluid');

      // =========================================================
      // A. STUDENT / PARENT CATALOG (/panel/clubs-catalog)
      // =========================================================
      var hero = document.querySelector('.club-hero-card');
      if (pageContent && container && hero && !document.getElementById('idrak-clubs-dark-header')) {
        var heroText = (hero.textContent || '').replace(/\\s+/g, ' ').trim();
        var classEl = hero.querySelector('.badge.bg-info');
        var classTxt = classEl ? (classEl.textContent || '').trim() : '';
        var quotaMatch = heroText.match(/(\\d+\\s*\\/\\s*\\d+)/);
        var quotaTxt = quotaMatch ? quotaMatch[1].replace(/\\s+/g, '') : '';
        var studentNameEl = hero.querySelector('.fw-bold.text-white.font-size-15');
        var studentTxt = '';
        if (studentNameEl) {
          var clone = studentNameEl.cloneNode(true);
          var innerBadge = clone.querySelector('.badge');
          if (innerBadge) innerBadge.remove();
          studentTxt = (clone.textContent || '').replace(/\\s+/g, ' ').trim();
        }

        var headerEl = document.createElement('div');
        headerEl.id = 'idrak-clubs-dark-header';
        headerEl.innerHTML =
          '<div class="idrak-clubs-top-strip">'
          + '<span class="idrak-clubs-info-pill"><i class="fas fa-palette" style="color:#60A5FA;"></i> '
          + esc(studentTxt || 'Dərnəklər Kataloqu') + (classTxt ? ' • ' + esc(classTxt) : '') + '</span>'
          + (quotaTxt ? '<span class="idrak-clubs-quota-pill"><i class="fas fa-check-circle"></i> Aktiv: ' + esc(quotaTxt) + '</span>' : '')
          + '</div>'
          + '<div class="idrak-clubs-toolbar">'
          + '<div class="idrak-clubs-search-wrap">'
          + '<i class="fas fa-search"></i>'
          + '<input type="search" id="idrak-clubs-live-search" class="idrak-clubs-search-input" placeholder="Dərnək, fənn və ya müəllim axtar..." />'
          + '</div>'
          + '<button type="button" id="idrak-clubs-filter-btn" class="idrak-clubs-filter-btn"><i class="fas fa-sliders-h"></i> Filtr</button>'
          + '</div>';

        var pills = document.createElement('div');
        pills.id = 'idrak-clubs-pills';
        pills.className = 'idrak-clubs-pills';
        pills.innerHTML =
          '<button type="button" class="idrak-clubs-pill active" data-cfilter="all">Hamısı</button>'
          + '<button type="button" class="idrak-clubs-pill" data-cfilter="free">Ödənişsiz</button>'
          + '<button type="button" class="idrak-clubs-pill" data-cfilter="paid">Ödənişli</button>'
          + '<button type="button" class="idrak-clubs-pill" data-cfilter="joined">Qoşulduqlarım</button>';

        pageContent.insertBefore(headerEl, pageContent.firstChild);
        container.insertBefore(pills, container.firstChild);

        var activeCat = 'all';
        var searchInput = document.getElementById('idrak-clubs-live-search');

        var applyClubFilter = function() {
          var q = searchInput ? (searchInput.value || '').toLowerCase().trim() : '';
          var cols = document.querySelectorAll('[id^="club-card-col-"]');
          for (var i = 0; i < cols.length; i++) {
            var col = cols[i];
            var txt = (col.textContent || '').toLowerCase();
            var isPaid = txt.indexOf('azn') !== -1 && txt.indexOf('ödənişsiz') === -1;
            var isFree = txt.indexOf('ödənişsiz') !== -1 || txt.indexOf('pulsuz') !== -1;
            var isJoined = txt.indexOf('üzvsünüz') !== -1 || txt.indexOf('təsdiq gözləyir') !== -1 || !!col.querySelector('.btn-cancel-join');
            var matchCat =
              activeCat === 'all' ||
              (activeCat === 'free' && isFree) ||
              (activeCat === 'paid' && isPaid) ||
              (activeCat === 'joined' && isJoined);
            var matchQ = !q || txt.indexOf(q) !== -1;
            col.style.display = (matchCat && matchQ) ? '' : 'none';
          }
        };

        if (searchInput) {
          searchInput.addEventListener('input', applyClubFilter);
        }

        pills.querySelectorAll('.idrak-clubs-pill').forEach(function(p) {
          p.addEventListener('click', function() {
            pills.querySelectorAll('.idrak-clubs-pill').forEach(function(b) { b.classList.remove('active'); });
            p.classList.add('active');
            activeCat = p.getAttribute('data-cfilter') || 'all';
            applyClubFilter();
          });
        });

        var fBtn = document.getElementById('idrak-clubs-filter-btn');
        if (fBtn) {
          fBtn.addEventListener('click', function() {
            var open = document.body.classList.toggle('clubs-filters-open');
            fBtn.classList.toggle('active', open);
          });
        }
        return;
      }

      // =========================================================
      // B. ADMIN / STAFF CLUBS MANAGEMENT (/panel/academic/clubs)
      // =========================================================
      var clubsTable = document.getElementById('clubs') || document.querySelector('table[data-model*="clubs"]');
      if (clubsTable && pageContent) {
        document.body.classList.add('idrak-clubs-mgmt-mode');

        var clDtApi = null;
        var getClDt = function() {
          if (clDtApi) return clDtApi;
          try {
            if (window.jQuery && window.jQuery.fn && window.jQuery.fn.DataTable) {
              if (window.jQuery.fn.dataTable && window.jQuery.fn.dataTable.ext) {
                window.jQuery.fn.dataTable.ext.errMode = 'none';
              }
              if (window.jQuery.fn.dataTable.isDataTable(clubsTable)) {
                clDtApi = window.jQuery(clubsTable).DataTable({ retrieve: true });
              }
            }
          } catch (e) { clDtApi = null; }
          return clDtApi;
        };

        var clTableCard = clubsTable.closest ? clubsTable.closest('.card') : null;
        if (clTableCard) clTableCard.classList.add('idrak-cl-table-card');
        var clCardBody = clTableCard ? clTableCard.querySelector('.card-body') : null;

        var filterArea = document.querySelector('.filter-area');
        var filterWrap = filterArea ? (filterArea.closest('.card') || filterArea) : null;
        if (filterWrap) filterWrap.classList.add('idrak-cl-filter-wrap', 'is-collapsed');

        if (!document.getElementById('idrak-clubs-mgmt-header')) {
          var realAddBtn = document.getElementById('open-create-modal');
          var origBadge = document.getElementById('global-pending-badge');
          var pendNum = origBadge ? parseInt((origBadge.textContent || '0').replace(/[^0-9]/g, ''), 10) || 0 : 0;

          var mHdr = document.createElement('div');
          mHdr.id = 'idrak-clubs-mgmt-header';
          mHdr.innerHTML = ''
            + '<div class="icl-top-row">'
            + '  <button type="button" class="icl-dh-btn icl-amber" id="icl-req-btn"><i class="fas fa-user-clock"></i><span>Müraciətlər</span>'
            + (pendNum > 0 ? '<span class="icl-req-badge" id="icl-req-badge">' + pendNum + '</span>' : '<span class="icl-req-badge" id="icl-req-badge" style="display:none;">0</span>')
            + '  </button>'
            + '  <div class="icl-actions">'
            + (realAddBtn ? '<button type="button" class="icl-dh-btn icl-primary" id="icl-add-btn"><i class="fas fa-plus"></i><span>Yeni</span></button>' : '')
            + '    <button type="button" class="icl-dh-btn icl-icon" id="icl-refresh-btn" title="Yenilə"><i class="fas fa-sync-alt"></i></button>'
            + (filterWrap ? '<button type="button" class="icl-dh-btn" id="icl-filter-btn"><i class="fas fa-sliders-h"></i><span>Filtr</span></button>' : '')
            + '  </div>'
            + '</div>'
            + '<div class="icl-kpis">'
            + '  <div class="icl-kpi"><span class="icl-kpi-lbl"><i class="fas fa-palette" style="color:#818CF8;"></i>Dərnək</span><span class="icl-kpi-val" id="icl-kpi-total">0</span></div>'
            + '  <div class="icl-kpi"><span class="icl-kpi-lbl"><i class="fas fa-user-graduate" style="color:#34D399;"></i>Aktiv Şagird</span><span class="icl-kpi-val" id="icl-kpi-students">0</span></div>'
            + '  <div class="icl-kpi"><span class="icl-kpi-lbl"><i class="fas fa-user-clock" style="color:#FBBF24;"></i>Gözləyən</span><span class="icl-kpi-val" id="icl-kpi-pending">' + pendNum + '</span></div>'
            + '</div>'
            + '<div class="icl-search-bar">'
            + '  <i class="fas fa-search"></i>'
            + '  <input type="text" id="icl-quick-search" placeholder="Dərnək adı, fənn və ya rəhbər axtar..." />'
            + '  <button type="button" class="icl-search-clear" id="icl-search-clear">✕</button>'
            + '</div>';

          pageContent.insertBefore(mHdr, pageContent.firstChild);

          var reqBtn = document.getElementById('icl-req-btn');
          if (reqBtn) reqBtn.addEventListener('click', function() {
            if (typeof window.openClubRequestsModal === 'function') window.openClubRequestsModal();
          });

          var addBtn = document.getElementById('icl-add-btn');
          if (addBtn && realAddBtn) addBtn.addEventListener('click', function() { realAddBtn.click(); });

          var fltBtn = document.getElementById('icl-filter-btn');
          if (fltBtn && filterWrap) fltBtn.addEventListener('click', function() {
            var isOpen = !filterWrap.classList.toggle('is-collapsed');
            fltBtn.classList.toggle('is-active', isOpen);
          });

          var refBtn = document.getElementById('icl-refresh-btn');
          if (refBtn) refBtn.addEventListener('click', function() {
            var dt = getClDt();
            if (dt && dt.ajax && typeof dt.ajax.reload === 'function') {
              dt.ajax.reload(function() { setTimeout(renderClubCards, 80); }, false);
            } else {
              window.location.reload();
            }
          });

          var qIn = document.getElementById('icl-quick-search');
          var qClr = document.getElementById('icl-search-clear');
          var doSearch = function(val) {
            if (qClr) qClr.classList.toggle('is-visible', !!val);
            var dt = getClDt();
            if (dt && typeof dt.search === 'function') {
              try { dt.search(val).draw(); } catch (e) {}
            }
          };
          if (qIn) qIn.addEventListener('input', function() { doSearch(qIn.value); });
          if (qClr && qIn) qClr.addEventListener('click', function() { qIn.value = ''; doSearch(''); });
        }

        var cardsWrap = document.getElementById('idrak-clubs-cards-list');
        if (clCardBody && !cardsWrap) {
          cardsWrap = document.createElement('div');
          cardsWrap.id = 'idrak-clubs-cards-list';
          clCardBody.insertBefore(cardsWrap, clCardBody.firstChild);
        }

        var pagerEl = document.getElementById('idrak-cl-pager');
        if (clCardBody && !pagerEl) {
          pagerEl = document.createElement('div');
          pagerEl.id = 'idrak-cl-pager';
          pagerEl.innerHTML = '<button type="button" class="icl-pg-btn" id="icl-pg-prev"><i class="fas fa-chevron-left"></i>Əvvəlki</button>'
            + '<div class="icl-pg-info" id="icl-pg-info"></div>'
            + '<button type="button" class="icl-pg-btn" id="icl-pg-next">Növbəti<i class="fas fa-chevron-right"></i></button>';
          clCardBody.appendChild(pagerEl);
          var pPrev = document.getElementById('icl-pg-prev');
          var pNext = document.getElementById('icl-pg-next');
          if (pPrev) pPrev.addEventListener('click', function() { var dt = getClDt(); if (dt) { dt.page('previous').draw('page'); window.scrollTo({ top: 0, behavior: 'smooth' }); } });
          if (pNext) pNext.addEventListener('click', function() { var dt = getClDt(); if (dt) { dt.page('next').draw('page'); window.scrollTo({ top: 0, behavior: 'smooth' }); } });
        }

        var parseClubRow = function(row) {
          var tds = row.querySelectorAll('td');
          var clean = function(el) { return el ? (el.textContent || '').replace(/\\s+/g, ' ').trim() : ''; };
          // ClubsDatatable columns: [0] id/order, [1] name, [2] type_label, [3] subject, [4] teacher, [5] price, [6] students_count, [7] status/actions
          var nameTd = row.querySelector('td.col-name') || tds[1];
          var typeTd = row.querySelector('td.col-type_label') || tds[2];
          var subjTd = row.querySelector('td.col-subject__title') || tds[3];
          var teachTd = row.querySelector('td.col-teacher__full_name') || tds[4];
          var priceTd = row.querySelector('td.col-price') || tds[5];
          var cntTd = row.querySelector('td.col-students_count') || tds[6];
          var actTd = row.querySelector('td.actions-column') || tds[tds.length - 1];

          var name = clean(nameTd) || 'Dərnək';
          var typeTxt = clean(typeTd);
          var subject = clean(subjTd);
          if (subject === '-' || subject === '—') subject = '';
          var teacher = clean(teachTd);
          if (teacher === '-' || teacher === '—') teacher = '';
          var priceRaw = clean(priceTd);
          var priceNum = parseFloat(priceRaw.replace(/[^0-9.]/g, '')) || 0;
          var priceLabel = priceNum > 0 ? (priceNum + ' AZN') : 'Ödənişsiz';

          var activeBadge = cntTd ? cntTd.querySelector('.badge') : null;
          var activeCount = activeBadge ? parseInt((activeBadge.textContent || '0').replace(/[^0-9]/g, ''), 10) || 0 : 0;
          var pendingBtn = cntTd ? cntTd.querySelector('button') : null;
          var pendingCount = pendingBtn ? parseInt((pendingBtn.textContent || '0').replace(/[^0-9]/g, ''), 10) || 0 : 0;

          return {
            name: name,
            typeTxt: typeTxt,
            subject: subject,
            teacher: teacher,
            priceNum: priceNum,
            priceLabel: priceLabel,
            activeCount: activeCount,
            pendingCount: pendingCount,
            pendingBtn: pendingBtn,
            actionCol: actTd
          };
        };

        var openClubSheet = function(rowEl) {
          var prev = document.getElementById('idrak-club-sheet-backdrop');
          if (prev && prev.parentNode) prev.parentNode.removeChild(prev);
          var d = parseClubRow(rowEl);
          var realBtns = d.actionCol ? d.actionCol.querySelectorAll('a, button') : [];

          var bd = document.createElement('div');
          bd.id = 'idrak-club-sheet-backdrop';
          bd.innerHTML = '<div id="idrak-club-sheet">'
            + '<div class="icl-sheet-handle"></div>'
            + '<div style="display:flex;align-items:center;gap:12px;">'
            + '  <div class="icl-ico" style="width:50px;height:50px;border-radius:16px;font-size:19px;"><i class="fas fa-palette"></i></div>'
            + '  <div style="flex:1;min-width:0;">'
            + '    <div style="font-size:16px;font-weight:900;color:#0F172A;line-height:1.25;">' + esc(d.name) + '</div>'
            + '    <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:5px;">'
            + '      <span class="icl-chip ' + (d.priceNum > 0 ? 'paid' : 'free') + '">' + esc(d.priceLabel) + '</span>'
            + '      <span class="icl-chip active">' + d.activeCount + ' aktiv şagird</span>'
            + (d.pendingCount > 0 ? '<span class="icl-chip pending">' + d.pendingCount + ' müraciət</span>' : '')
            + '    </div>'
            + '  </div>'
            + '  <button type="button" id="icl-sheet-close" style="width:32px;height:32px;border-radius:16px;border:none;background:#F1F5F9;color:#475569;font-size:18px;font-weight:700;">×</button>'
            + '</div>'
            + '<div class="icl-sheet-grid">'
            + '  <div class="icl-sheet-cell"><div class="icl-sheet-k">Fənn</div><div class="icl-sheet-v">' + esc(d.subject || '—') + '</div></div>'
            + '  <div class="icl-sheet-cell"><div class="icl-sheet-k">Rəhbər / Müəllim</div><div class="icl-sheet-v">' + esc(d.teacher || '—') + '</div></div>'
            + '  <div class="icl-sheet-cell"><div class="icl-sheet-k">Növ & Siniflər</div><div class="icl-sheet-v">' + esc(d.typeTxt || '—') + '</div></div>'
            + '  <div class="icl-sheet-cell"><div class="icl-sheet-k">Qiymət</div><div class="icl-sheet-v">' + esc(d.priceLabel) + '</div></div>'
            + '</div>'
            + '<div style="font-size:11px;font-weight:800;color:#64748B;text-transform:uppercase;letter-spacing:0.6px;">Əməliyyatlar</div>'
            + '<div class="icl-sheet-actions" id="icl-sheet-actions"></div>'
            + '</div>';

          document.body.appendChild(bd);
          var close = function() { if (bd && bd.parentNode) bd.parentNode.removeChild(bd); };
          bd.addEventListener('click', function(ev) {
            if (ev.target === bd || (ev.target && ev.target.id === 'icl-sheet-close')) close();
          });

          var actWrap = document.getElementById('icl-sheet-actions');
          if (actWrap) {
            for (var b = 0; b < realBtns.length; b++) {
              (function(orig) {
                var ico = orig.querySelector('i');
                var icoCls = ico ? ico.className : 'fas fa-bolt';
                var cls = orig.className || '';
                var lbl = (orig.getAttribute('data-bs-original-title') || orig.getAttribute('title') || orig.textContent || '').replace(/\\s+/g, ' ').trim();
                var tone = '';
                if (icoCls.indexOf('fa-user-clock') !== -1) { lbl = 'Müraciətlər' + (d.pendingCount > 0 ? ' (' + d.pendingCount + ')' : ''); tone = 'amber'; }
                else if (icoCls.indexOf('fa-book') !== -1) { lbl = 'Dərnək Jurnalı'; tone = 'primary'; }
                else if (icoCls.indexOf('fa-user-plus') !== -1 || icoCls.indexOf('fa-users') !== -1) { lbl = 'Şagird əlavə et'; tone = 'success'; }
                else if (icoCls.indexOf('fa-calendar') !== -1) { lbl = 'Dərs Cədvəli'; tone = 'primary'; }
                else if (icoCls.indexOf('fa-pen') !== -1 || icoCls.indexOf('fa-edit') !== -1) { lbl = 'Düzəliş et'; tone = ''; }
                else if (icoCls.indexOf('fa-trash') !== -1 || cls.indexOf('danger') !== -1) { lbl = 'Sil'; tone = 'danger'; }
                if (!lbl) lbl = 'Əməliyyat';

                var btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'icl-sheet-act ' + tone;
                btn.innerHTML = '<i class="' + esc(icoCls) + '"></i><span>' + esc(lbl) + '</span>';
                btn.addEventListener('click', function() { close(); orig.click(); });
                actWrap.appendChild(btn);
              })(realBtns[b]);
            }
          }
        };

        var renderClubCards = function() {
          var cw = document.getElementById('idrak-clubs-cards-list');
          var tbody = clubsTable.querySelector('tbody');
          if (!cw || !tbody) return;
          var rows = tbody.querySelectorAll('tr');
          cw.innerHTML = '';

          var totalClubs = 0, totalActive = 0, totalPend = 0;

          if (!rows.length || tbody.querySelector('.dataTables_empty')) {
            cw.innerHTML = '<div style="text-align:center;padding:30px 14px;background:#FFFFFF;border-radius:18px;border:1px solid rgba(15,23,42,0.06);color:#64748B;font-size:13px;font-weight:700;"><i class="fas fa-palette" style="display:block;font-size:22px;color:#94A3B8;margin-bottom:8px;"></i>Dərnək tapılmadı</div>';
          } else {
            for (var i = 0; i < rows.length; i++) {
              (function(row) {
                var tds = row.querySelectorAll('td');
                if (tds.length < 4) return;
                var d = parseClubRow(row);
                totalClubs++;
                totalActive += d.activeCount;
                totalPend += d.pendingCount;

                var card = document.createElement('div');
                card.className = 'icl-card';
                card.innerHTML = '<div class="icl-ico"><i class="fas fa-palette"></i></div>'
                  + '<div class="icl-body">'
                  + '  <div class="icl-name">' + esc(d.name) + '</div>'
                  + ((d.teacher || d.subject) ? '<div class="icl-sub">' + esc([d.subject, d.teacher].filter(Boolean).join(' • ')) + '</div>' : '')
                  + '  <div class="icl-meta">'
                  + (d.typeTxt ? '<span class="icl-chip type">' + esc(d.typeTxt) + '</span>' : '')
                  + '    <span class="icl-chip ' + (d.priceNum > 0 ? 'paid' : 'free') + '">' + esc(d.priceLabel) + '</span>'
                  + '    <span class="icl-chip active">' + d.activeCount + ' aktiv</span>'
                  + (d.pendingCount > 0 ? '<span class="icl-chip pending" data-open-req="1"><i class="fas fa-user-clock" style="font-size:9px;"></i>' + d.pendingCount + ' müraciət</span>' : '')
                  + '  </div>'
                  + '</div>'
                  + '<i class="fas fa-chevron-right icl-chev"></i>';

                card.addEventListener('click', function(ev) {
                  var rHit = ev.target && ev.target.closest ? ev.target.closest('[data-open-req="1"]') : null;
                  if (rHit && d.pendingBtn) {
                    ev.stopPropagation();
                    d.pendingBtn.click();
                    return;
                  }
                  openClubSheet(row);
                });
                cw.appendChild(card);
              })(rows[i]);
            }
          }

          var dt = getClDt();
          var dtInfo = (dt && dt.page && typeof dt.page.info === 'function') ? dt.page.info() : null;
          var kt = document.getElementById('icl-kpi-total');
          var ks = document.getElementById('icl-kpi-students');
          var kp = document.getElementById('icl-kpi-pending');
          if (kt) kt.textContent = String(dtInfo ? dtInfo.recordsDisplay : totalClubs);
          if (ks) ks.textContent = String(totalActive);
          if (kp && totalPend > 0) kp.textContent = String(totalPend);

          var pg = document.getElementById('idrak-cl-pager');
          if (pg) {
            if (!dtInfo || dtInfo.pages <= 1) {
              pg.classList.remove('is-visible');
            } else {
              pg.classList.add('is-visible');
              var pInfo = document.getElementById('icl-pg-info');
              var pPrev = document.getElementById('icl-pg-prev');
              var pNext = document.getElementById('icl-pg-next');
              if (pInfo) pInfo.textContent = (dtInfo.start + 1) + '–' + dtInfo.end + ' / ' + dtInfo.recordsDisplay;
              if (pPrev) pPrev.disabled = dtInfo.page <= 0;
              if (pNext) pNext.disabled = dtInfo.page >= dtInfo.pages - 1;
            }
          }
        };

        renderClubCards();

        if (!window.__idrakClubsMgmtObs) {
          window.__idrakClubsMgmtObs = true;
          var clTbody = clubsTable.querySelector('tbody');
          if (clTbody && typeof MutationObserver !== 'undefined') {
            new MutationObserver(function() { renderClubCards(); }).observe(clTbody, { childList: true });
          }
          if (window.jQuery) {
            window.jQuery(clubsTable).on('draw.dt', function() { renderClubCards(); });
          }
        }
      }
    } catch (e) {}
  })();
`;
