export const PARENTS_MOBILE_CSS = `
  /* =========================================================
     2026-2027 FLAGSHIP MOBILE PARENTS MODULE
     Covers: /panel/academic/parents (List, Filters, Modals,
     Children Modal, Notes Aside) & /panel/academic/parents/:id/profile
     Works cleanly for ALL roles (Admin, Admissions/Türkan, Finance, etc.)
     ========================================================= */
  html.idrak-parents-route .page-content,
  html.idrak-parents-route .main-content,
  body.idrak-parents-page-active,
  body.idrak-parents-page-active .main-content,
  body.idrak-parents-page-active .page-content,
  .idrak-parents-page {
    padding-top: 0 !important;
    margin-top: 0 !important;
    padding-left: 0 !important;
    padding-right: 0 !important;
    background: #F4F7FC !important;
  }

  html.idrak-parents-route .container-fluid,
  body.idrak-parents-page-active .container-fluid,
  .idrak-parents-page > .container-fluid {
    padding: 0 12px 92px 12px !important;
    margin-top: 0 !important;
  }

  /* Hide raw desktop header bar, desktop KPI row & desktop table chrome */
  .idrak-parents-page .idrak-pr-orig-header,
  .idrak-parents-page .idrak-parents-stats-row,
  .idrak-parents-page .parents-table-card-body table.parents-table,
  .idrak-parents-page .parents-table-card-body .dataTables_scrollHead,
  .idrak-parents-page .parents-table-card-body .dataTables_scrollBody table,
  .idrak-parents-page .parents-table-card-body .dataTables_length,
  .idrak-parents-page .parents-table-card-body .dataTables_filter,
  .idrak-parents-page .card-header #table-search-input,
  .idrak-parents-page .card-header .input-group,
  .idrak-parents-page .idrak-pr-table-card > .card-header,
  .idrak-parents-page .container-fluid > .row.align-items-center.mb-3,
  html.idrak-parents-route .container-fluid > .row.align-items-center.mb-3,
  .idrak-parents-page .datatable-header-tools,
  .idrak-parents-page .datatable-footer-tools,
  .idrak-parents-page .dt-buttons,
  .idrak-parents-page .dt-buttons.btn-group,
  .idrak-parents-page .dataTables_info,
  .idrak-parents-page .dataTables_paginate,
  .idrak-parents-page .dataTables_processing {
    display: none !important;
    height: 0 !important;
    margin: 0 !important;
    padding: 0 !important;
  }

  /* Inside the table body ONLY the mobile list + pager may show */
  .idrak-parents-page .parents-table-card-body > *:not(#idrak-parents-cards-list):not(#idrak-pr-pager) {
    display: none !important;
  }

  .idrak-parents-page .idrak-pr-table-card {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    margin: 0 !important;
  }

  .idrak-parents-page .idrak-pr-table-card > .card-body {
    padding: 0 !important;
    background: transparent !important;
  }

  /* Seamless Deep Midnight Navy Curved Header (non-.card!) */
  #idrak-parents-dark-header {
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

  .ipr-dh-top {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
  }

  .ipr-dh-year-pill {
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
    max-width: 50% !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .ipr-dh-actions {
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
    flex-shrink: 0 !important;
  }

  .ipr-dh-btn {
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
    transition: transform 0.12s ease, background 0.15s ease !important;
  }

  .ipr-dh-btn.ipr-dh-icon {
    width: 32px !important;
    padding: 0 !important;
  }

  .ipr-dh-btn.ipr-dh-primary {
    background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%) !important;
    border-color: rgba(96, 165, 250, 0.55) !important;
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.35) !important;
  }

  .ipr-dh-btn:active {
    transform: scale(0.95) !important;
  }

  .ipr-dh-btn.is-active {
    background: #2563EB !important;
    border-color: #3B82F6 !important;
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.35) !important;
  }

  .ipr-dh-btn.spinning i {
    animation: idrakPrSpin 0.8s linear infinite !important;
  }

  @keyframes idrakPrSpin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  /* 1-Row 4-Column Compact Dark-Glass KPI Strip */
  .ipr-dh-kpis {
    display: grid !important;
    grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
    gap: 6px !important;
  }

  .ipr-dh-kpi {
    background: rgba(255, 255, 255, 0.08) !important;
    border: 1px solid rgba(255, 255, 255, 0.12) !important;
    border-radius: 13px !important;
    padding: 7px 7px !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: flex-start !important;
    gap: 2px !important;
  }

  .ipr-dh-kpi-lbl {
    font-size: 8.5px !important;
    font-weight: 700 !important;
    color: rgba(203, 213, 225, 0.88) !important;
    text-transform: uppercase !important;
    letter-spacing: 0.25px !important;
    display: flex !important;
    align-items: center !important;
    gap: 4px !important;
    white-space: nowrap !important;
  }

  .ipr-dh-kpi-val {
    font-size: 16px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    line-height: 1.15 !important;
    letter-spacing: -0.3px !important;
  }

  /* Dark-Glass Live Search Input */
  .ipr-dh-search {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
    background: rgba(255, 255, 255, 0.11) !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    border-radius: 13px !important;
    padding: 0 11px !important;
    height: 40px !important;
  }

  .ipr-dh-search i {
    color: rgba(203, 213, 225, 0.85) !important;
    font-size: 13px !important;
    flex-shrink: 0 !important;
  }

  .ipr-dh-search input {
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

  .ipr-dh-search input::placeholder {
    color: rgba(203, 213, 225, 0.65) !important;
  }

  .ipr-dh-search-clear {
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

  .ipr-dh-search-clear.is-visible {
    display: inline-flex !important;
  }

  /* Collapsible Mobile Filter Drawer (#filter-form card) */
  .idrak-parents-filter-card.is-collapsed {
    display: none !important;
  }

  .idrak-parents-filter-card {
    background: #FFFFFF !important;
    border-radius: 20px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06) !important;
    margin-bottom: 12px !important;
    overflow: hidden !important;
  }

  .idrak-parents-filter-card > .card-header {
    display: none !important;
  }

  .idrak-parents-filter-card .collapse {
    display: block !important;
  }

  .idrak-parents-filter-card .card-body {
    padding: 13px !important;
  }

  .idrak-parents-filter-card .row {
    --bs-gutter-x: 8px !important;
    --bs-gutter-y: 8px !important;
  }

  .idrak-parents-filter-card .row > [class*="col-"] {
    width: 50% !important;
    flex: 0 0 50% !important;
    max-width: 50% !important;
  }

  .idrak-parents-filter-card .row > .col-12,
  .idrak-parents-filter-card .row > [class*="col-"]:has(#btn-search) {
    width: 100% !important;
    flex: 0 0 100% !important;
    max-width: 100% !important;
    margin-top: 4px !important;
  }

  .idrak-parents-filter-card label.form-label {
    font-size: 10.5px !important;
    font-weight: 800 !important;
    text-transform: uppercase !important;
    letter-spacing: 0.3px !important;
    color: #475569 !important;
    margin-bottom: 4px !important;
  }

  .idrak-parents-filter-card .form-control,
  .idrak-parents-filter-card .form-select,
  .idrak-parents-filter-card .select2-container,
  .idrak-parents-filter-card .select2-selection--single {
    width: 100% !important;
    min-height: 40px !important;
    height: 40px !important;
    border-radius: 12px !important;
    font-size: 13px !important;
    border-color: #E2E8F0 !important;
  }

  .idrak-parents-filter-card .select2-selection--single {
    display: flex !important;
    align-items: center !important;
    padding: 0 10px !important;
  }

  .idrak-parents-filter-card .select2-selection__rendered {
    line-height: 38px !important;
    padding-left: 0 !important;
    color: #0F172A !important;
    font-weight: 600 !important;
  }

  .idrak-parents-filter-card #btn-search,
  .idrak-parents-filter-card #btn-reset {
    height: 40px !important;
    border-radius: 12px !important;
    font-size: 13px !important;
    font-weight: 800 !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 6px !important;
    flex: 1 !important;
  }

  .idrak-parents-filter-card #btn-search {
    background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%) !important;
    border: none !important;
    color: #FFFFFF !important;
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.28) !important;
  }

  .idrak-parents-filter-card #btn-reset {
    background: #F1F5F9 !important;
    border: 1px solid #E2E8F0 !important;
    color: #334155 !important;
  }

  /* 2026 Flagship Mobile Parent Cards List */
  #idrak-parents-cards-list {
    display: flex !important;
    flex-direction: column !important;
    gap: 9px !important;
    padding: 0 !important;
  }

  .ipr-card {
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
    transition: transform 0.12s ease, box-shadow 0.15s ease !important;
  }

  .ipr-card::before {
    content: '' !important;
    position: absolute !important;
    left: 0 !important;
    top: 0 !important;
    bottom: 0 !important;
    width: 3.5px !important;
    background: linear-gradient(180deg, #2563EB 0%, #4F46E5 100%) !important;
    border-radius: 18px 0 0 18px !important;
  }

  .ipr-card:active {
    transform: scale(0.985) !important;
    background: #F8FAFC !important;
  }

  .ipr-avatar {
    width: 44px !important;
    height: 44px !important;
    border-radius: 14px !important;
    background: linear-gradient(145deg, #081028 0%, #1E3A8A 58%, #2563EB 100%) !important;
    color: #FFFFFF !important;
    font-size: 14px !important;
    font-weight: 900 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    flex-shrink: 0 !important;
    box-shadow: 0 4px 10px rgba(37, 99, 235, 0.22) !important;
  }

  .ipr-body {
    flex: 1 !important;
    min-width: 0 !important;
  }

  .ipr-name {
    font-size: 14px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    line-height: 1.25 !important;
  }

  .ipr-sub {
    font-size: 11.5px !important;
    font-weight: 600 !important;
    color: #64748B !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    margin-top: 1px !important;
  }

  .ipr-meta {
    display: flex !important;
    align-items: center !important;
    flex-wrap: wrap !important;
    gap: 5px !important;
    margin-top: 6px !important;
  }

  .ipr-chip {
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

  .ipr-chip.kids {
    background: #EFF6FF !important;
    color: #1D4ED8 !important;
    font-weight: 800 !important;
  }

  .ipr-chip.phone {
    background: #ECFDF5 !important;
    color: #059669 !important;
  }

  .ipr-chip.fin {
    background: #FEF3C7 !important;
    color: #92400E !important;
    font-weight: 800 !important;
    border: 1px solid rgba(217, 119, 6, 0.25) !important;
  }

  .ipr-chip.code {
    background: #EEF2FF !important;
    color: #4338CA !important;
  }

  .ipr-chev {
    color: #94A3B8 !important;
    font-size: 12px !important;
    flex-shrink: 0 !important;
  }

  /* Mobile-native pager (rendered only when > 1 page) */
  #idrak-pr-pager {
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

  #idrak-pr-pager.is-visible {
    display: flex !important;
  }

  .ipr-pg-btn {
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

  .ipr-pg-btn:disabled {
    opacity: 0.42 !important;
    pointer-events: none !important;
  }

  .ipr-pg-info {
    font-size: 11.5px !important;
    font-weight: 700 !important;
    color: #475569 !important;
    text-align: center !important;
  }

  /* 2026 Flagship Parent Detail + Actions Bottom Sheet */
  #idrak-parent-sheet-backdrop {
    position: fixed !important;
    inset: 0 !important;
    background: rgba(8, 16, 40, 0.52) !important;
    backdrop-filter: blur(4px) !important;
    -webkit-backdrop-filter: blur(4px) !important;
    z-index: 1080 !important;
    display: flex !important;
    align-items: flex-end !important;
    justify-content: center !important;
  }

  #idrak-parent-sheet {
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
    animation: idrakPrSheetUp 0.22s cubic-bezier(0.22, 1, 0.36, 1) !important;
  }

  @keyframes idrakPrSheetUp {
    from { transform: translateY(36px); opacity: 0.6; }
    to { transform: translateY(0); opacity: 1; }
  }

  .ipr-sheet-handle {
    width: 40px !important;
    height: 4px !important;
    border-radius: 99px !important;
    background: #CBD5E1 !important;
    margin: 0 auto 2px auto !important;
  }

  .ipr-sheet-grid {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 8px !important;
  }

  .ipr-sheet-cell {
    background: #F8FAFC !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 13px !important;
    padding: 9px 11px !important;
  }

  .ipr-sheet-k {
    font-size: 10px !important;
    font-weight: 800 !important;
    color: #64748B !important;
    text-transform: uppercase !important;
    letter-spacing: 0.3px !important;
  }

  .ipr-sheet-v {
    font-size: 13px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    margin-top: 2px !important;
    word-break: break-word !important;
  }

  .ipr-sheet-actions {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 8px !important;
  }

  .ipr-sheet-act-btn {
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

  .ipr-sheet-act-btn.primary {
    background: #EFF6FF !important;
    border-color: #BFDBFE !important;
    color: #1D4ED8 !important;
  }

  .ipr-sheet-act-btn.success {
    background: #ECFDF5 !important;
    border-color: #A7F3D0 !important;
    color: #047857 !important;
  }

  .ipr-sheet-act-btn.danger {
    background: #FEF2F2 !important;
    border-color: #FECACA !important;
    color: #DC2626 !important;
  }

  /* Native Mobile Bottom-Sheet Children, Transfer, Merge & Form Modals */
  #children-modal .modal-dialog,
  #merge-parent-modal .modal-dialog,
  #transfer-child-modal .modal-dialog,
  .idrak-parents-page ~ .modal .modal-dialog {
    margin: 0 !important;
    max-width: 100vw !important;
    width: 100vw !important;
    position: fixed !important;
    bottom: 0 !important;
    left: 0 !important;
    right: 0 !important;
    transform: none !important;
  }

  #children-modal .modal-content,
  #merge-parent-modal .modal-content,
  #transfer-child-modal .modal-content,
  .idrak-parents-page ~ .modal .modal-content {
    border-radius: 26px 26px 0 0 !important;
    background: #F4F7FC !important;
    max-height: 90vh !important;
    overflow: hidden !important;
    border: none !important;
  }

  #children-modal .modal-header,
  #merge-parent-modal .modal-header,
  #transfer-child-modal .modal-header,
  .idrak-parents-page ~ .modal .modal-header {
    background: linear-gradient(180deg, #081028 0%, #10204A 100%) !important;
    color: #FFFFFF !important;
    padding: 15px 16px !important;
    border-bottom: none !important;
    border-radius: 26px 26px 0 0 !important;
  }

  #children-modal .modal-header .modal-title,
  #merge-parent-modal .modal-header .modal-title,
  #transfer-child-modal .modal-header .modal-title,
  .idrak-parents-page ~ .modal .modal-header .modal-title {
    color: #FFFFFF !important;
    font-size: 15.5px !important;
    font-weight: 800 !important;
  }

  #children-modal .modal-header .btn-close,
  #merge-parent-modal .modal-header .btn-close,
  #transfer-child-modal .modal-header .btn-close,
  .idrak-parents-page ~ .modal .modal-header .btn-close {
    filter: invert(1) grayscale(100%) brightness(200%) !important;
  }

  #children-modal .modal-body,
  #merge-parent-modal .modal-body,
  #transfer-child-modal .modal-body,
  .idrak-parents-page ~ .modal .modal-body {
    padding: 13px 13px 26px 13px !important;
    max-height: 78vh !important;
    overflow-y: auto !important;
    background: #F4F7FC !important;
  }

  #children-modal #add-child-form .row > [class*="col-"] {
    width: 100% !important;
    max-width: 100% !important;
    flex: 0 0 100% !important;
  }

  #children-modal .card {
    border-radius: 18px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 4px 14px rgba(15, 23, 42, 0.04) !important;
    margin-bottom: 12px !important;
  }

  #children-modal #add-child-form button[type="submit"] {
    min-height: 44px !important;
    border-radius: 13px !important;
    background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%) !important;
    border: none !important;
    font-weight: 800 !important;
    margin-top: 4px !important;
  }

  #children-modal .table-responsive {
    display: none !important;
  }

  #idrak-children-cards-list {
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
  }

  .ich-card {
    background: #FFFFFF !important;
    border-radius: 18px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 4px 14px rgba(15, 23, 42, 0.04) !important;
    padding: 13px !important;
  }

  .ich-top {
    display: flex !important;
    align-items: center !important;
    gap: 11px !important;
    text-decoration: none !important;
  }

  .ich-avatar {
    width: 42px !important;
    height: 42px !important;
    border-radius: 14px !important;
    background: linear-gradient(145deg, #081028 0%, #1E3A8A 58%, #2563EB 100%) !important;
    color: #FFFFFF !important;
    font-size: 13.5px !important;
    font-weight: 900 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    flex-shrink: 0 !important;
  }

  .ich-info {
    flex: 1 !important;
    min-width: 0 !important;
  }

  .ich-name {
    font-size: 14px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.25 !important;
  }

  .ich-badges {
    display: flex !important;
    align-items: center !important;
    flex-wrap: wrap !important;
    gap: 5px !important;
    margin-top: 4px !important;
  }

  .ich-actions {
    display: flex !important;
    gap: 7px !important;
    margin-top: 10px !important;
    padding-top: 10px !important;
    border-top: 1px solid #F1F5F9 !important;
  }

  .ich-act-btn {
    flex: 1 !important;
    min-height: 36px !important;
    border-radius: 11px !important;
    border: 1px solid #E2E8F0 !important;
    background: #F8FAFC !important;
    color: #0F172A !important;
    font-size: 11.5px !important;
    font-weight: 800 !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 5px !important;
    cursor: pointer !important;
  }

  .ich-act-btn.primary {
    background: #EFF6FF !important;
    border-color: #BFDBFE !important;
    color: #1D4ED8 !important;
  }

  .ich-act-btn.danger {
    background: #FEF2F2 !important;
    border-color: #FECACA !important;
    color: #DC2626 !important;
  }

  /* =========================================================
     2026 PARENT PROFILE PAGE (/panel/academic/parents/:id/profile)
     ========================================================= */
  .idrak-parent-profile-page {
    padding: 0 !important;
    margin: 0 !important;
    background: #F4F7FC !important;
  }

  .idrak-parent-profile-page > .container-fluid {
    padding: 0 12px 92px 12px !important;
    margin: 0 !important;
  }

  .idrak-parent-profile-page > .container-fluid > .row:first-child,
  .idrak-parent-profile-page .col-xl-4 > .card:first-child {
    display: none !important;
  }

  #idrak-pp-dark-hero {
    margin: 0 0 14px 0 !important;
    padding: 14px 16px 20px 16px !important;
    width: 100% !important;
    box-sizing: border-box !important;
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

  .ipp-hero-avatar {
    width: 78px !important;
    height: 78px !important;
    border-radius: 24px !important;
    background: linear-gradient(135deg, #2563EB 0%, #4F46E5 100%) !important;
    border: 3px solid rgba(255, 255, 255, 0.22) !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 26px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    overflow: hidden !important;
    position: relative !important;
    cursor: pointer !important;
    box-shadow: 0 8px 22px rgba(0, 0, 0, 0.28) !important;
  }

  .ipp-hero-avatar img {
    width: 100% !important;
    height: 100% !important;
    object-fit: cover !important;
  }

  .ipp-hero-name {
    font-size: 18px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    margin-top: 10px !important;
    letter-spacing: -0.2px !important;
  }

  .ipp-hero-badges {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    flex-wrap: wrap !important;
    gap: 6px !important;
    margin-top: 6px !important;
  }

  .ipp-hero-pill {
    font-size: 11px !important;
    font-weight: 700 !important;
    padding: 3px 10px !important;
    border-radius: 999px !important;
    background: rgba(255, 255, 255, 0.12) !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    color: #E2E8F0 !important;
  }

  .ipp-hero-cta {
    margin-top: 12px !important;
    height: 36px !important;
    padding: 0 18px !important;
    border-radius: 12px !important;
    border: 1px solid rgba(96, 165, 250, 0.55) !important;
    background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%) !important;
    color: #FFFFFF !important;
    font-size: 12.5px !important;
    font-weight: 800 !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    cursor: pointer !important;
    box-shadow: 0 4px 14px rgba(37, 99, 235, 0.35) !important;
  }

  .idrak-parent-profile-page .card {
    border-radius: 18px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 4px 14px rgba(15, 23, 42, 0.04) !important;
    margin-bottom: 12px !important;
    overflow: hidden !important;
  }

  .idrak-parent-profile-page .card-header {
    background: #FFFFFF !important;
    border-bottom: 1px solid #F1F5F9 !important;
    padding: 12px 14px !important;
  }

  .idrak-parent-profile-page .card-body {
    padding: 12px 14px !important;
  }

  .idrak-parent-profile-page table.table th {
    font-size: 11.5px !important;
    font-weight: 700 !important;
    color: #64748B !important;
    padding: 6px 4px !important;
  }

  .idrak-parent-profile-page table.table td {
    font-size: 12.5px !important;
    font-weight: 700 !important;
    color: #0F172A !important;
    padding: 6px 4px !important;
    word-break: break-word !important;
  }
`;

export const PARENTS_MOBILE_JS = `
  try {
    // 0. Silence DataTables warnings immediately
    if (window.jQuery && window.jQuery.fn && window.jQuery.fn.dataTable && window.jQuery.fn.dataTable.ext) {
      window.jQuery.fn.dataTable.ext.errMode = 'none';
    }
  } catch (ee) {}

  try {
    var prTable = document.querySelector('table.parents-table') || document.querySelector('.parents-table-card-body table');
    if (prTable) {
      var prPage = document.querySelector('.page-content');
      if (prPage) prPage.classList.add('idrak-parents-page');
      if (document.body) document.body.classList.add('idrak-parents-page-active');
      if (document.documentElement) document.documentElement.classList.add('idrak-parents-route');
      var prContainer = prPage ? prPage.querySelector('.container-fluid') : null;

      var escP = function(s) {
        return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
      };

      // Safe DataTable API accessor (never reinitialises or throws tn/3)
      var prDtApi = null;
      var getPrDt = function() {
        if (prDtApi) return prDtApi;
        try {
          if (window.jQuery && window.jQuery.fn && window.jQuery.fn.DataTable) {
            if (window.jQuery.fn.dataTable && window.jQuery.fn.dataTable.ext) {
              window.jQuery.fn.dataTable.ext.errMode = 'none';
            }
            if (window.jQuery.fn.dataTable.isDataTable(prTable)) {
              prDtApi = window.jQuery(prTable).DataTable({ retrieve: true });
            }
          }
        } catch (e) { prDtApi = null; }
        return prDtApi;
      };

      // Tag original desktop header, stats row, filter card, and table card
      var origPrHdr = prContainer ? prContainer.querySelector('.row.align-items-center.mb-3') : null;
      if (origPrHdr) origPrHdr.classList.add('idrak-pr-orig-header');

      var totalPrEl = document.getElementById('stat-total-parents');
      var totalChEl = document.getElementById('stat-total-children');
      var malePrEl = document.getElementById('stat-male-students');
      var femalePrEl = document.getElementById('stat-female-students');
      if (totalPrEl && totalPrEl.closest) {
        var prStatsRow = totalPrEl.closest('.row');
        if (prStatsRow) prStatsRow.classList.add('idrak-parents-stats-row');
      }

      var prWrap = document.querySelector('.parents-table-card-body');
      var prTableCard = prWrap && prWrap.closest ? prWrap.closest('.card') : null;
      if (prTableCard) prTableCard.classList.add('idrak-pr-table-card');

      var prFilterForm = document.getElementById('filter-form');
      var prFilterCard = prFilterForm && prFilterForm.closest ? prFilterForm.closest('.card') : null;
      if (prFilterCard) {
        prFilterCard.classList.add('idrak-parents-filter-card', 'is-collapsed');
      }

      // Build 2026 Seamless Dark Navy Curved Header (flush inside .page-content!)
      if ((prPage || prContainer) && !document.getElementById('idrak-parents-dark-header')) {
        var yearSel = prFilterForm ? prFilterForm.querySelector('select[name="academic_year_id"]') : null;
        var yearTxt = 'Cari tədris ili';
        if (yearSel && yearSel.options && yearSel.selectedIndex >= 0) {
          yearTxt = (yearSel.options[yearSel.selectedIndex].text || '').trim() || yearTxt;
        }
        var realCreateBtn = document.getElementById('open-create-modal');

        var darkHdr = document.createElement('div');
        darkHdr.id = 'idrak-parents-dark-header';
        darkHdr.innerHTML = ''
          + '<div class="ipr-dh-top">'
          + '  <div class="ipr-dh-year-pill"><i class="fas fa-calendar-alt" style="color:#60A5FA;font-size:10px;"></i><span>' + escP(yearTxt) + '</span></div>'
          + '  <div class="ipr-dh-actions">'
          + (realCreateBtn ? '<button type="button" class="ipr-dh-btn ipr-dh-primary" id="idrak-pr-create-btn"><i class="fas fa-plus"></i><span>Yeni</span></button>' : '')
          + '<button type="button" class="ipr-dh-btn ipr-dh-icon" id="idrak-pr-refresh" title="Yenilə"><i class="fas fa-sync-alt"></i></button>'
          + (prFilterCard ? '<button type="button" class="ipr-dh-btn" id="idrak-pr-filter-btn"><i class="fas fa-sliders-h"></i><span>Filtr</span></button>' : '')
          + '  </div>'
          + '</div>'
          + '<div class="ipr-dh-kpis">'
          + '  <div class="ipr-dh-kpi">'
          + '    <span class="ipr-dh-kpi-lbl"><i class="fas fa-user-friends" style="color:#60A5FA;"></i>Valideyn</span>'
          + '    <span class="ipr-dh-kpi-val" id="ipr-kpi-parents">' + escP(totalPrEl ? totalPrEl.textContent.trim() : '0') + '</span>'
          + '  </div>'
          + '  <div class="ipr-dh-kpi">'
          + '    <span class="ipr-dh-kpi-lbl"><i class="fas fa-user-graduate" style="color:#34D399;"></i>Şagird</span>'
          + '    <span class="ipr-dh-kpi-val" id="ipr-kpi-children">' + escP(totalChEl ? totalChEl.textContent.trim() : '0') + '</span>'
          + '  </div>'
          + '  <div class="ipr-dh-kpi">'
          + '    <span class="ipr-dh-kpi-lbl"><i class="fas fa-male" style="color:#38BDF8;"></i>Oğlan</span>'
          + '    <span class="ipr-dh-kpi-val" id="ipr-kpi-male">' + escP(malePrEl ? malePrEl.textContent.trim() : '0') + '</span>'
          + '  </div>'
          + '  <div class="ipr-dh-kpi">'
          + '    <span class="ipr-dh-kpi-lbl"><i class="fas fa-female" style="color:#FB7185;"></i>Qız</span>'
          + '    <span class="ipr-dh-kpi-val" id="ipr-kpi-female">' + escP(femalePrEl ? femalePrEl.textContent.trim() : '0') + '</span>'
          + '  </div>'
          + '</div>'
          + '<div class="ipr-dh-search">'
          + '  <i class="fas fa-search"></i>'
          + '  <input type="text" id="idrak-pr-quick-search" placeholder="Ad, soyad, telefon, kod və ya FİN axtar..." />'
          + '  <button type="button" class="ipr-dh-search-clear" id="idrak-pr-search-clear">✕</button>'
          + '</div>';

        if (prPage) {
          prPage.insertBefore(darkHdr, prPage.firstChild);
        } else if (prContainer) {
          prContainer.insertBefore(darkHdr, prContainer.firstChild);
        }

        // Wire Yeni Valideyn button -> click real #open-create-modal
        var newBtn = document.getElementById('idrak-pr-create-btn');
        if (newBtn && realCreateBtn) {
          newBtn.addEventListener('click', function() { realCreateBtn.click(); });
        }

        // Wire Filtr toggle
        var fPrBtn = document.getElementById('idrak-pr-filter-btn');
        if (fPrBtn && prFilterCard) {
          fPrBtn.addEventListener('click', function() {
            var isNowOpen = !prFilterCard.classList.toggle('is-collapsed');
            fPrBtn.classList.toggle('is-active', isNowOpen);
          });
        }

        // Wire Yenilə (safe DataTable ajax reload)
        var refPrBtn = document.getElementById('idrak-pr-refresh');
        if (refPrBtn) {
          refPrBtn.addEventListener('click', function() {
            var dt = getPrDt();
            if (dt && dt.ajax && typeof dt.ajax.reload === 'function') {
              refPrBtn.classList.add('spinning');
              dt.ajax.reload(function() {
                refPrBtn.classList.remove('spinning');
                setTimeout(renderParentCards, 60);
              }, false);
            } else {
              window.location.reload();
            }
          });
        }

        // Wire live search -> #table-search-input (or safe DataTables search)
        var realPrSearch = document.getElementById('table-search-input');
        var qPrSearch = document.getElementById('idrak-pr-quick-search');
        var clearPrSearchBtn = document.getElementById('idrak-pr-search-clear');
        var applyPrSearch = function(val) {
          if (clearPrSearchBtn) clearPrSearchBtn.classList.toggle('is-visible', !!val);
          if (realPrSearch) {
            realPrSearch.value = val;
            realPrSearch.dispatchEvent(new Event('input', { bubbles: true }));
            realPrSearch.dispatchEvent(new Event('keyup', { bubbles: true }));
          } else {
            var dt = getPrDt();
            if (dt && typeof dt.search === 'function') {
              try { dt.search(val).draw(); } catch (e) {}
            }
          }
        };
        if (qPrSearch) {
          if (realPrSearch && realPrSearch.value) {
            qPrSearch.value = realPrSearch.value;
            if (clearPrSearchBtn) clearPrSearchBtn.classList.add('is-visible');
          }
          qPrSearch.addEventListener('input', function() { applyPrSearch(qPrSearch.value); });
        }
        if (clearPrSearchBtn && qPrSearch) {
          clearPrSearchBtn.addEventListener('click', function() {
            qPrSearch.value = '';
            applyPrSearch('');
          });
        }
      }

      var syncPrKpis = function() {
        var kp = document.getElementById('ipr-kpi-parents');
        var kc = document.getElementById('ipr-kpi-children');
        var km = document.getElementById('ipr-kpi-male');
        var kf = document.getElementById('ipr-kpi-female');
        if (kp && totalPrEl) kp.textContent = (totalPrEl.textContent || '0').trim();
        if (kc && totalChEl) kc.textContent = (totalChEl.textContent || '0').trim();
        if (km && malePrEl) km.textContent = (malePrEl.textContent || '0').trim();
        if (kf && femalePrEl) kf.textContent = (femalePrEl.textContent || '0').trim();
      };

      // Exact class-token column mapper (works across all roles & column visibility settings)
      var getPrColMap = function() {
        var map = { order: -1, name: -1, surname: -1, father: -1, phone: -1, fin: -1, serType: -1, serNum: -1, code: -1, children: -1, actions: -1 };
        var headTable = document.querySelector('.parents-table-card-body .dataTables_scrollHead table') || prTable;
        var ths = headTable ? headTable.querySelectorAll('thead th') : [];
        var hasCls = function(el, cls) { return !!(el && el.classList && el.classList.contains(cls)); };
        var setIf = function(k, i) { if (map[k] < 0) map[k] = i; };
        for (var hi = 0; hi < ths.length; hi++) {
          var th = ths[hi];
          if (hasCls(th, 'actions-column')) { setIf('actions', hi); continue; }
          if (hasCls(th, 'col-order') || hasCls(th, 'col-order_number')) { setIf('order', hi); continue; }
          if (hasCls(th, 'col-name')) { setIf('name', hi); continue; }
          if (hasCls(th, 'col-surname')) { setIf('surname', hi); continue; }
          if (hasCls(th, 'col-father_name')) { setIf('father', hi); continue; }
          if (hasCls(th, 'col-phone')) { setIf('phone', hi); continue; }
          if (hasCls(th, 'col-fin')) { setIf('fin', hi); continue; }
          if (hasCls(th, 'col-profile__serial_type')) { setIf('serType', hi); continue; }
          if (hasCls(th, 'col-profile__serial_number')) { setIf('serNum', hi); continue; }
          if (hasCls(th, 'col-code')) { setIf('code', hi); continue; }
          if (hasCls(th, 'col-children_count')) { setIf('children', hi); continue; }
        }
        return map;
      };

      var getPrCell = function(row, tds, colMap, key, cls) {
        if (cls) {
          var el = row.querySelector('td.' + cls);
          if (el) return el;
        }
        if (colMap[key] >= 0 && tds[colMap[key]]) return tds[colMap[key]];
        return null;
      };

      var parseParentRow = function(row, colMap) {
        var tds = row.querySelectorAll('td');
        var cleanTxt = function(el) { return el ? (el.textContent || '').replace(/\\s+/g, ' ').trim() : ''; };
        var tdOrder = getPrCell(row, tds, colMap, 'order', 'col-order');
        var tdName = getPrCell(row, tds, colMap, 'name', 'col-name');
        var tdSurname = getPrCell(row, tds, colMap, 'surname', 'col-surname');
        var tdFather = getPrCell(row, tds, colMap, 'father', 'col-father_name');
        var tdPhone = getPrCell(row, tds, colMap, 'phone', 'col-phone');
        var tdFin = getPrCell(row, tds, colMap, 'fin', 'col-fin');
        var tdSerType = getPrCell(row, tds, colMap, 'serType', 'col-profile__serial_type');
        var tdSerNum = getPrCell(row, tds, colMap, 'serNum', 'col-profile__serial_number');
        var tdCode = getPrCell(row, tds, colMap, 'code', 'col-code');
        var tdChildren = getPrCell(row, tds, colMap, 'children', 'col-children_count');
        var tdAct = getPrCell(row, tds, colMap, 'actions', 'actions-column') || tds[tds.length - 1];

        var orderNum = cleanTxt(tdOrder);
        var first = cleanTxt(tdName);
        var last = cleanTxt(tdSurname);
        var father = cleanTxt(tdFather);
        if (father === '-' || father === '—') father = '';
        var fullName = [first, last].filter(Boolean).join(' ') || 'Valideyn';
        var fullWithFather = [first, last, father].filter(Boolean).join(' ');
        var phone = cleanTxt(tdPhone);
        if (phone === '-' || phone === '—') phone = '';
        var fin = cleanTxt(tdFin);
        if (fin === '-' || fin === '—') fin = '';
        var serial = [cleanTxt(tdSerType), cleanTxt(tdSerNum)].filter(function(x) { return x && x !== '-' && x !== '—'; }).join(' ');
        var code = cleanTxt(tdCode);
        if (code === '-' || code === '—') code = '';
        var childrenBtn = tdChildren ? tdChildren.querySelector('.open-children-modal') : null;
        var childrenCount = cleanTxt(tdChildren).replace(/[^0-9]/g, '') || '0';
        var initials = ((first[0] || 'V') + (last[0] || '')).toUpperCase();

        return {
          orderNum: orderNum,
          fullName: fullName,
          father: father,
          fullWithFather: fullWithFather,
          phone: phone,
          fin: fin,
          serial: serial,
          code: code,
          childrenCount: childrenCount,
          childrenBtn: childrenBtn,
          actionCol: tdAct,
          initials: initials
        };
      };

      var prCardsWrap = document.getElementById('idrak-parents-cards-list');
      if (prWrap && !prCardsWrap) {
        prCardsWrap = document.createElement('div');
        prCardsWrap.id = 'idrak-parents-cards-list';
        prWrap.insertBefore(prCardsWrap, prWrap.firstChild);
      }

      var prPager = document.getElementById('idrak-pr-pager');
      if (prWrap && !prPager) {
        prPager = document.createElement('div');
        prPager.id = 'idrak-pr-pager';
        prPager.innerHTML = '<button type="button" class="ipr-pg-btn" id="ipr-pg-prev"><i class="fas fa-chevron-left"></i>Əvvəlki</button>'
          + '<div class="ipr-pg-info" id="ipr-pg-info"></div>'
          + '<button type="button" class="ipr-pg-btn" id="ipr-pg-next">Növbəti<i class="fas fa-chevron-right"></i></button>';
        prWrap.appendChild(prPager);
        var pgPrev = document.getElementById('ipr-pg-prev');
        var pgNext = document.getElementById('ipr-pg-next');
        if (pgPrev) pgPrev.addEventListener('click', function() {
          var dt = getPrDt();
          if (dt) { dt.page('previous').draw('page'); window.scrollTo({ top: 0, behavior: 'smooth' }); }
        });
        if (pgNext) pgNext.addEventListener('click', function() {
          var dt = getPrDt();
          if (dt) { dt.page('next').draw('page'); window.scrollTo({ top: 0, behavior: 'smooth' }); }
        });
      }

      var syncPrPager = function() {
        var pg = document.getElementById('idrak-pr-pager');
        if (!pg) return;
        var dt = getPrDt();
        if (!dt || !dt.page || typeof dt.page.info !== 'function') {
          pg.classList.remove('is-visible');
          return;
        }
        var info = dt.page.info();
        if (!info || info.pages <= 1) {
          pg.classList.remove('is-visible');
          return;
        }
        pg.classList.add('is-visible');
        var infoEl = document.getElementById('ipr-pg-info');
        var pBtn = document.getElementById('ipr-pg-prev');
        var nBtn = document.getElementById('ipr-pg-next');
        if (infoEl) infoEl.textContent = (info.start + 1) + '–' + info.end + ' / ' + info.recordsDisplay;
        if (pBtn) pBtn.disabled = info.page <= 0;
        if (nBtn) nBtn.disabled = info.page >= info.pages - 1;
      };

      var openParentSheet = function(rowEl, colMap) {
        var existing = document.getElementById('idrak-parent-sheet-backdrop');
        if (existing && existing.parentNode) existing.parentNode.removeChild(existing);

        var d = parseParentRow(rowEl, colMap);
        var realBtns = d.actionCol ? d.actionCol.querySelectorAll('a, button') : [];
        var cleanDial = d.phone ? d.phone.replace(/[^+0-9]/g, '') : '';

        var bd = document.createElement('div');
        bd.id = 'idrak-parent-sheet-backdrop';
        bd.innerHTML = '<div id="idrak-parent-sheet">'
          + '<div class="ipr-sheet-handle"></div>'
          + '<div style="display:flex;align-items:center;gap:12px;">'
          +   '<div class="ipr-avatar" style="width:52px;height:52px;border-radius:16px;font-size:17px;">' + escP(d.initials) + '</div>'
          +   '<div style="flex:1;min-width:0;">'
          +     '<div style="font-size:16px;font-weight:900;color:#0F172A;line-height:1.25;">' + escP(d.fullWithFather) + '</div>'
          +     '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:5px;">'
          +       '<span class="ipr-chip kids"><i class="fas fa-users"></i>' + escP(d.childrenCount) + ' övlad</span>'
          +       (d.phone ? '<span class="ipr-chip phone"><i class="fas fa-phone-alt" style="font-size:9px;"></i>' + escP(d.phone) + '</span>' : '')
          +       (d.fin ? '<span class="ipr-chip fin">FİN: ' + escP(d.fin) + '</span>' : '')
          +     '</div>'
          +   '</div>'
          +   '<button type="button" id="ipr-sheet-close" style="width:32px;height:32px;border-radius:16px;border:none;background:#F1F5F9;color:#475569;font-size:18px;font-weight:700;flex-shrink:0;">×</button>'
          + '</div>'
          + '<div class="ipr-sheet-grid">'
          +   '<div class="ipr-sheet-cell"><div class="ipr-sheet-k">Valideyn Kodu</div><div class="ipr-sheet-v">' + escP(d.code || '—') + '</div></div>'
          +   '<div class="ipr-sheet-cell"><div class="ipr-sheet-k">FİN Kod</div><div class="ipr-sheet-v">' + escP(d.fin || '—') + '</div></div>'
          +   '<div class="ipr-sheet-cell"><div class="ipr-sheet-k">Telefon</div><div class="ipr-sheet-v">' + escP(d.phone || '—') + '</div></div>'
          +   '<div class="ipr-sheet-cell"><div class="ipr-sheet-k">Şəxsiyyət Vəsiqəsi</div><div class="ipr-sheet-v">' + escP(d.serial || '—') + '</div></div>'
          + '</div>'
          + '<div style="font-size:11px;font-weight:800;color:#64748B;text-transform:uppercase;letter-spacing:0.6px;">Əməliyyatlar</div>'
          + '<div class="ipr-sheet-actions" id="ipr-sheet-actions"></div>'
          + '</div>';

        document.body.appendChild(bd);

        var closeSheet = function() {
          if (bd && bd.parentNode) bd.parentNode.removeChild(bd);
        };
        bd.addEventListener('click', function(ev) {
          if (ev.target === bd || (ev.target && ev.target.id === 'ipr-sheet-close')) closeSheet();
        });

        var actWrap = document.getElementById('ipr-sheet-actions');
        if (actWrap) {
          if (d.childrenBtn) {
            var chBtn = document.createElement('button');
            chBtn.type = 'button';
            chBtn.className = 'ipr-sheet-act-btn primary';
            chBtn.innerHTML = '<i class="fas fa-users"></i><span>Övladlar (' + escP(d.childrenCount) + ')</span>';
            chBtn.addEventListener('click', function() {
              closeSheet();
              d.childrenBtn.click();
            });
            actWrap.appendChild(chBtn);
          }

          if (cleanDial.length >= 7) {
            var callLink = document.createElement('a');
            callLink.href = 'tel:' + cleanDial;
            callLink.className = 'ipr-sheet-act-btn success';
            callLink.innerHTML = '<i class="fas fa-phone-alt"></i><span>Zəng et</span>';
            actWrap.appendChild(callLink);
          }

          for (var b = 0; b < realBtns.length; b++) {
            (function(origBtn) {
              var lbl = (
                origBtn.getAttribute('data-title') ||
                origBtn.getAttribute('data-bs-original-title') ||
                origBtn.getAttribute('aria-label') ||
                origBtn.getAttribute('title') ||
                origBtn.textContent ||
                ''
              ).replace(/\\s+/g, ' ').trim();
              var icoEl = origBtn.querySelector('i');
              var icoCls = icoEl ? icoEl.className : 'fas fa-bolt';
              var btnCls = origBtn.className || '';
              var href = origBtn.getAttribute('href') || '';
              if (!lbl) {
                if (btnCls.indexOf('btn-parent-profile') !== -1 || icoCls.indexOf('fa-id-card') !== -1) lbl = 'Profilə bax';
                else if (btnCls.indexOf('merge-parent-btn') !== -1 || icoCls.indexOf('fa-compress-arrows-alt') !== -1) lbl = 'Birləşdir';
                else if (icoCls.indexOf('fa-key') !== -1 || href.indexOf('login') !== -1) lbl = 'Giriş məlumatları';
                else if (icoCls.indexOf('fa-edit') !== -1 || icoCls.indexOf('fa-pen') !== -1) lbl = 'Düzəliş et';
                else if (icoCls.indexOf('fa-trash') !== -1) lbl = 'Sil';
                else lbl = 'Əməliyyat';
              }
              if (lbl.length > 24 && lbl.indexOf('Birləşdir') !== -1) lbl = 'Valideyni Birləşdir';
              var isDanger = btnCls.indexOf('danger') !== -1 || icoCls.indexOf('fa-trash') !== -1;
              var isPrimary = btnCls.indexOf('primary') !== -1 || btnCls.indexOf('info') !== -1 || icoCls.indexOf('fa-edit') !== -1 || icoCls.indexOf('fa-pen') !== -1 || icoCls.indexOf('fa-id-card') !== -1;

              var btn = document.createElement('button');
              btn.type = 'button';
              btn.className = 'ipr-sheet-act-btn' + (isDanger ? ' danger' : (isPrimary ? ' primary' : ''));
              btn.innerHTML = '<i class="' + escP(icoCls) + '"></i><span>' + escP(lbl) + '</span>';
              btn.addEventListener('click', function() {
                closeSheet();
                origBtn.click();
              });
              actWrap.appendChild(btn);
            })(realBtns[b]);
          }
        }
      };

      var renderParentCards = function() {
        var cw = document.getElementById('idrak-parents-cards-list');
        var tbody = prTable.querySelector('tbody');
        if (!cw || !tbody) return;
        syncPrKpis();
        syncPrPager();

        var colMap = getPrColMap();
        var rows = tbody.querySelectorAll('tr');
        cw.innerHTML = '';

        if (!rows.length || tbody.querySelector('.dataTables_empty')) {
          cw.innerHTML = '<div style="text-align:center;padding:30px 14px;background:#FFFFFF;border-radius:18px;border:1px solid rgba(15,23,42,0.06);color:#64748B;font-size:13px;font-weight:700;"><i class="fas fa-user-friends" style="display:block;font-size:22px;color:#94A3B8;margin-bottom:8px;"></i>Valideyn tapılmadı</div>';
          return;
        }

        for (var i = 0; i < rows.length; i++) {
          (function(row) {
            var tds = row.querySelectorAll('td');
            if (tds.length < 4) return;
            var d = parseParentRow(row, colMap);
            var card = document.createElement('div');
            card.className = 'ipr-card';
            card.innerHTML = '<div class="ipr-avatar">' + escP(d.initials) + '</div>'
              + '<div class="ipr-body">'
              +   '<div class="ipr-name">' + escP(d.fullName) + '</div>'
              +   (d.father ? '<div class="ipr-sub">' + escP(d.father) + '</div>' : '')
              +   '<div class="ipr-meta">'
              +     '<span class="ipr-chip kids" data-open-kids="1"><i class="fas fa-users" style="font-size:9.5px;"></i>' + escP(d.childrenCount) + ' övlad</span>'
              +     (d.phone ? '<span class="ipr-chip phone">' + escP(d.phone) + '</span>' : '')
              +     (d.code ? '<span class="ipr-chip code">#' + escP(d.code) + '</span>' : '')
              +     (d.fin ? '<span class="ipr-chip fin">FİN: ' + escP(d.fin) + '</span>' : '')
              +   '</div>'
              + '</div>'
              + '<i class="fas fa-chevron-right ipr-chev"></i>';

            card.addEventListener('click', function(ev) {
              var t = ev.target && ev.target.closest ? ev.target.closest('[data-open-kids="1"]') : null;
              if (t && d.childrenBtn) {
                ev.stopPropagation();
                d.childrenBtn.click();
                return;
              }
              openParentSheet(row, colMap);
            });
            cw.appendChild(card);
          })(rows[i]);
        }
      };

      renderParentCards();

      if (!window.__idrakParentsObserver) {
        window.__idrakParentsObserver = true;
        var prTbody = prTable.querySelector('tbody');
        if (prTbody && typeof MutationObserver !== 'undefined') {
          var pObs = new MutationObserver(function() { renderParentCards(); });
          pObs.observe(prTbody, { childList: true, subtree: true });
        }
        if (window.jQuery) {
          window.jQuery(prTable).on('draw.dt', function() { renderParentCards(); });
        }
      }

      // Transform AJAX-loaded #children-modal-body table into crisp mobile child cards
      var transformChildrenModal = function() {
        var cBody = document.getElementById('children-modal-body');
        if (!cBody) return;
        var tbl = cBody.querySelector('table');
        if (!tbl || document.getElementById('idrak-children-cards-list')) return;
        var rows = tbl.querySelectorAll('tbody tr');
        var list = document.createElement('div');
        list.id = 'idrak-children-cards-list';

        for (var i = 0; i < rows.length; i++) {
          (function(tr) {
            var tds = tr.querySelectorAll('td');
            if (tds.length < 4) return;
            var link = tds[1] ? tds[1].querySelector('a') : null;
            var childName = (link ? link.textContent : tds[1].textContent || '').replace(/\\s+/g, ' ').trim();
            var profileHref = link ? (link.href || link.getAttribute('href') || '#') : '#';
            var parts = childName.split(/\\s+/).filter(Boolean);
            var init = parts.length >= 2 ? (parts[0][0] + parts[1][0]).toUpperCase() : (parts[0] ? parts[0].slice(0, 2).toUpperCase() : 'Ş');
            var clsTxt = tds[2] ? (tds[2].textContent || '').replace(/\\s+/g, ' ').trim() : '';
            var stTxt = tds[3] ? (tds[3].textContent || '').replace(/\\s+/g, ' ').trim() : '';

            var origNotes = tr.querySelector('.open-student-notes');
            var origTransfer = tr.querySelector('.btn-open-transfer-child');
            var origDetach = tr.querySelector('.btn-detach-child');

            var card = document.createElement('div');
            card.className = 'ich-card';
            card.innerHTML = '<a href="' + escP(profileHref) + '" class="ich-top">'
              +   '<div class="ich-avatar">' + escP(init) + '</div>'
              +   '<div class="ich-info">'
              +     '<div class="ich-name">' + escP(childName) + '</div>'
              +     '<div class="ich-badges">'
              +       (clsTxt ? '<span class="ipr-chip kids">' + escP(clsTxt) + '</span>' : '')
              +       (stTxt && stTxt !== '—' ? '<span class="ipr-chip phone">' + escP(stTxt) + '</span>' : '')
              +     '</div>'
              +   '</div>'
              +   '<i class="fas fa-chevron-right ipr-chev"></i>'
              + '</a>'
              + '<div class="ich-actions"></div>';

            var actBar = card.querySelector('.ich-actions');
            var addAct = function(orig, lbl, ico, cls) {
              if (!orig || !actBar) return;
              var b = document.createElement('button');
              b.type = 'button';
              b.className = 'ich-act-btn ' + cls;
              b.innerHTML = '<i class="' + ico + '"></i><span>' + lbl + '</span>';
              b.addEventListener('click', function() { orig.click(); });
              actBar.appendChild(b);
            };
            addAct(origNotes, 'Qeydlər', 'fas fa-sticky-note', '');
            addAct(origTransfer, 'Keçir', 'fas fa-exchange-alt', 'primary');
            addAct(origDetach, 'Çıxar', 'fas fa-trash-alt', 'danger');
            if (actBar && actBar.children.length === 0) actBar.style.display = 'none';
            list.appendChild(card);
          })(rows[i]);
        }
        var tblWrap = tbl.closest('.table-responsive') || tbl;
        tblWrap.parentNode.insertBefore(list, tblWrap);
      };

      var chBodyEl = document.getElementById('children-modal-body');
      if (chBodyEl && typeof MutationObserver !== 'undefined' && !window.__idrakChildrenModalObs) {
        window.__idrakChildrenModalObs = true;
        var chObs = new MutationObserver(function() { transformChildrenModal(); });
        chObs.observe(chBodyEl, { childList: true, subtree: true });
      }
    }

    // 2026 PARENT PROFILE PAGE (/panel/academic/parents/:id/profile)
    if (window.location.pathname.indexOf('/academic/parents/') !== -1 && window.location.pathname.indexOf('/profile') !== -1) {
      var ppPage = document.querySelector('.page-content');
      if (ppPage && !document.getElementById('idrak-pp-dark-hero')) {
        ppPage.classList.add('idrak-parent-profile-page');
        var origCard = ppPage.querySelector('.col-xl-4 > .card:first-child');
        var nameEl = origCard ? origCard.querySelector('h5') : null;
        var codeEl = origCard ? origCard.querySelector('p.text-muted') : null;
        var imgEl = origCard ? origCard.querySelector('img.profile-avatar-img') : null;
        var fileInp = origCard ? origCard.querySelector('input.profile-image-file-input') : null;
        var editBtn = origCard ? origCard.querySelector('.edit') : ppPage.querySelector('.page-title-right .edit');

        var pName = nameEl ? (nameEl.textContent || '').trim() : 'Valideyn Profili';
        var pCode = codeEl ? (codeEl.textContent || '').trim() : '';
        var parts = pName.split(/\\s+/).filter(Boolean);
        var pInit = parts.length >= 2 ? (parts[0][0] + parts[1][0]).toUpperCase() : (parts[0] ? parts[0].slice(0, 2).toUpperCase() : 'V');
        var hasPhoto = imgEl && imgEl.src && imgEl.src.indexOf('data:image/svg') === -1;

        var escPP = function(s) {
          return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
        };

        var hero = document.createElement('div');
        hero.id = 'idrak-pp-dark-hero';
        hero.innerHTML = ''
          + '<div class="ipp-hero-avatar" id="ipp-hero-avatar">'
          + (hasPhoto ? '<img src="' + escPP(imgEl.src) + '" alt="avatar" />' : escPP(pInit))
          + '</div>'
          + '<div class="ipp-hero-name">' + escPP(pName) + '</div>'
          + '<div class="ipp-hero-badges">'
          + (pCode ? '<span class="ipp-hero-pill">' + escPP(pCode) + '</span>' : '')
          + '  <span class="ipp-hero-pill"><i class="fas fa-user-friends" style="color:#60A5FA;margin-right:4px;"></i>Valideyn</span>'
          + '</div>'
          + (editBtn ? '<button type="button" class="ipp-hero-cta" id="ipp-hero-edit-btn"><i class="fas fa-pen"></i><span>Məlumatı düzəliş et</span></button>' : '');

        ppPage.insertBefore(hero, ppPage.firstChild);

        var av = document.getElementById('ipp-hero-avatar');
        if (av && fileInp) {
          av.addEventListener('click', function() { fileInp.click(); });
        }
        var eb = document.getElementById('ipp-hero-edit-btn');
        if (eb && editBtn) {
          eb.addEventListener('click', function() { editBtn.click(); });
        }
      }
    }
  } catch (pe2) {}
`;
