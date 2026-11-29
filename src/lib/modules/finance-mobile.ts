export const FINANCE_MOBILE_CSS = `
  /* =========================================================
     2027 FINTECH MOBILE FINANCE & CONTRACTS MODULE
     Symmetric, spacious, card-based mobile design
     ========================================================= */
  .idrak-finance-page {
    padding-top: 0 !important;
    background: #F4F7FC !important;
  }

  .idrak-finance-page > .container-fluid {
    padding-left: 12px !important;
    padding-right: 12px !important;
    max-width: 100% !important;
  }

  /* Unified Deep Midnight Navy Curved Header for Admin / Finance / HR Contracts & Payments */
  .idrak-finance-page > .container-fluid > .row.align-items-center.mb-3 {
    background: linear-gradient(180deg, #081028 0%, #0C1838 62%, #10204A 100%) !important;
    background-color: #081028 !important;
    border-radius: 0 0 26px 26px !important;
    border: none !important;
    box-shadow: 0 12px 28px rgba(8, 16, 40, 0.22) !important;
    padding: 6px 14px 18px 14px !important;
    margin: 0 -12px 14px -12px !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
    color: #FFFFFF !important;
  }

  .idrak-finance-page > .container-fluid > .row.align-items-center.mb-3 > div {
    padding: 0 !important;
    width: 100% !important;
  }

  .idrak-finance-page .page-title-box {
    display: none !important;
  }

  .idrak-finance-page > .container-fluid > .row.align-items-center.mb-3 > div:last-child {
    display: flex !important;
    flex-wrap: wrap !important;
    gap: 6px !important;
    width: 100% !important;
  }

  .idrak-finance-page > .container-fluid > .row.align-items-center.mb-3 > div:last-child .btn,
  .idrak-finance-page > .container-fluid > .row.align-items-center.mb-3 > div:last-child .dropdown {
    flex: 1 1 calc(50% - 6px) !important;
    min-height: 38px !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    border-radius: 12px !important;
    font-size: 12px !important;
    font-weight: 800 !important;
    margin: 0 !important;
  }

  .idrak-finance-page > .container-fluid > .row.align-items-center.mb-3 > div:last-child .dropdown .btn {
    width: 100% !important;
    min-height: 38px !important;
    border-radius: 12px !important;
  }

  /* 2x2 Fintech KPI Summary Grid - Perfectly Symmetric */
  .idrak-finance-stats-row {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 10px !important;
    margin: 0 0 12px 0 !important;
  }

  .idrak-finance-stats-row > [class*="col-"] {
    width: 100% !important;
    max-width: 100% !important;
    padding: 0 !important;
    margin: 0 !important;
  }

  .idrak-finance-stats-row .card {
    margin: 0 !important;
    border-radius: 18px !important;
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 3px 12px rgba(15, 23, 42, 0.035) !important;
    height: 100% !important;
  }

  .idrak-finance-stats-row .card-body {
    padding: 12px 14px !important;
    display: flex !important;
    flex-direction: column !important;
    justify-content: space-between !important;
  }

  .idrak-finance-stats-row .avatar-xs,
  .idrak-finance-stats-row .mini-stat-icon,
  .idrak-finance-stats-row .progress {
    display: none !important;
  }

  /* Subtitle text under KPI number can be hidden for compact clean look */
  .idrak-finance-stats-row .card-body > div.font-size-12.text-muted {
    display: none !important;
  }

  /* Keep KPI Title visible and crisp */
  .idrak-finance-stats-row span.tracking-wider,
  .idrak-finance-stats-row span.text-uppercase,
  .idrak-finance-stats-row .card-body > div:first-child span {
    font-size: 11px !important;
    font-weight: 700 !important;
    color: #64748B !important;
    text-transform: uppercase !important;
    letter-spacing: 0.4px !important;
  }

  .idrak-finance-stats-row h2,
  .idrak-finance-stats-row h5 {
    font-size: 17px !important;
    font-weight: 900 !important;
    margin: 4px 0 0 0 !important;
    letter-spacing: -0.3px !important;
  }

  /* Search & Filter Bar */
  .idrak-finance-filter-bar {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
    margin-bottom: 12px !important;
  }

  .idrak-finance-search-wrap {
    flex: 1 !important;
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
    background: #FFFFFF !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 14px !important;
    padding: 0 12px !important;
    height: 42px !important;
    box-shadow: 0 2px 6px rgba(15, 23, 42, 0.03) !important;
  }

  .idrak-finance-search-wrap input {
    flex: 1 !important;
    border: none !important;
    outline: none !important;
    font-size: 16px !important;
    font-weight: 600 !important;
    color: #0F172A !important;
    background: transparent !important;
  }

  .idrak-finance-filter-toggle {
    height: 42px !important;
    padding: 0 14px !important;
    border-radius: 14px !important;
    background: #FFFFFF !important;
    border: 1px solid #E2E8F0 !important;
    color: #3B82F6 !important;
    font-size: 12.5px !important;
    font-weight: 700 !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    box-shadow: 0 2px 6px rgba(15, 23, 42, 0.03) !important;
    cursor: pointer !important;
    white-space: nowrap !important;
  }

  /* Collapsible Filter Card */
  .idrak-finance-filter-card {
    border-radius: 18px !important;
    margin-bottom: 12px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 4px 16px rgba(15, 23, 42, 0.04) !important;
    background: #FFFFFF !important;
    overflow: hidden !important;
  }

  .idrak-finance-filter-card.is-collapsed {
    display: none !important;
  }

  .idrak-finance-filter-card .card-header {
    display: none !important;
  }

  .idrak-finance-filter-card .card-body {
    padding: 14px !important;
  }

  .idrak-finance-filter-card .row > [class*="col-"] {
    width: 50% !important;
    flex: 0 0 50% !important;
    max-width: 50% !important;
    padding: 4px !important;
  }

  .idrak-finance-filter-card .row > .col-12 {
    width: 100% !important;
    flex: 0 0 100% !important;
    max-width: 100% !important;
    padding: 8px 4px 0 4px !important;
  }

  /* Hide raw DataTables in Invoices & Payments on mobile */
  .idrak-finance-page table#studentInvoices,
  .idrak-finance-page table#studentPaymentsDatatable,
  .idrak-finance-page table#parentPaymentsDatatable,
  .idrak-finance-page table#pendingPaymentsDatatable {
    display: none !important;
  }

  .idrak-finance-page .card-header #table-search-input,
  .idrak-finance-page .card-header .input-group {
    display: none !important;
  }

  /* Segmented Tabs for Student Payments modes & Parent Contracts children */
  .idrak-finance-page .nav-pills,
  #childrenContractTabs {
    background: rgba(15, 23, 42, 0.05) !important;
    border-radius: 14px !important;
    padding: 4px !important;
    display: flex !important;
    flex-wrap: nowrap !important;
    overflow-x: auto !important;
    gap: 4px !important;
  }

  .idrak-finance-page .nav-pills .nav-item,
  #childrenContractTabs .nav-item {
    flex: 1 0 auto !important;
  }

  .idrak-finance-page .nav-pills .nav-link,
  #childrenContractTabs .nav-link {
    border-radius: 11px !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    padding: 8px 10px !important;
    white-space: nowrap !important;
    color: #64748B !important;
  }

  .idrak-finance-page .nav-pills .nav-link.active,
  #childrenContractTabs .nav-link.active {
    background: #FFFFFF !important;
    color: #0F172A !important;
    font-weight: 800 !important;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.08) !important;
  }

  /* Mobile Fintech Cards List */
  .idrak-fin-cards-wrap {
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
    padding: 4px 0 12px 0 !important;
  }

  .ifi-card {
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    border-radius: 18px !important;
    box-shadow: 0 3px 12px rgba(15, 23, 42, 0.035) !important;
    padding: 13px 14px !important;
    cursor: pointer !important;
    transition: transform 0.12s ease !important;
  }

  .ifi-card:active {
    transform: scale(0.985) !important;
  }

  .ifi-top {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
  }

  .ifi-name {
    font-size: 14.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .ifi-sub {
    display: flex !important;
    align-items: center !important;
    flex-wrap: wrap !important;
    gap: 5px !important;
    margin-top: 5px !important;
  }

  .ifi-amounts {
    display: grid !important;
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    gap: 6px !important;
    margin-top: 10px !important;
    padding-top: 9px !important;
    border-top: 1px solid #F1F5F9 !important;
  }

  .ifi-amt-box {
    background: #F8FAFC !important;
    border-radius: 11px !important;
    padding: 6px 8px !important;
    text-align: center !important;
  }

  .ifi-amt-k {
    font-size: 9.5px !important;
    font-weight: 700 !important;
    color: #64748B !important;
    text-transform: uppercase !important;
  }

  .ifi-amt-v {
    font-size: 12.5px !important;
    font-weight: 900 !important;
    color: #0F172A !important;
    margin-top: 1px !important;
  }

  .ifi-amt-v.paid { color: #059669 !important; }
  .ifi-amt-v.debt { color: #DC2626 !important; }

  /* Multi-contract selector inside Bottom Sheet */
  .ifi-contract-selector {
    display: flex !important;
    flex-direction: column !important;
    gap: 8px !important;
    margin: 12px 0 10px 0 !important;
  }

  .ifi-contract-opt {
    background: #F8FAFC !important;
    border: 1.5px solid #E2E8F0 !important;
    border-radius: 14px !important;
    padding: 10px 12px !important;
    cursor: pointer !important;
    transition: all 0.15s ease !important;
  }

  .ifi-contract-opt.is-selected {
    background: #EFF6FF !important;
    border-color: #2563EB !important;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12) !important;
  }

  .ifi-contract-opt-top {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
    margin-bottom: 6px !important;
  }

  .ifi-contract-opt-title {
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    font-size: 13px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
  }

  .ifi-contract-opt-nums {
    display: grid !important;
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    gap: 6px !important;
  }

  .ifi-contract-opt-num {
    background: #FFFFFF !important;
    border-radius: 8px !important;
    padding: 4px 6px !important;
    text-align: center !important;
    border: 1px solid rgba(15, 23, 42, 0.05) !important;
  }

  .ifi-contract-opt-num-k {
    font-size: 9px !important;
    font-weight: 700 !important;
    color: #64748B !important;
    text-transform: uppercase !important;
  }

  .ifi-contract-opt-num-v {
    font-size: 11.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
  }

  .ifi-contract-opt-num-v.paid { color: #059669 !important; }
  .ifi-contract-opt-num-v.debt { color: #DC2626 !important; }

  .ifi-more-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 3px !important;
    font-size: 10px !important;
    font-weight: 800 !important;
    color: #2563EB !important;
    background: #EFF6FF !important;
    border: 1px solid #BFDBFE !important;
    border-radius: 999px !important;
    padding: 1px 7px !important;
    white-space: nowrap !important;
  }

  .idrak-finance-page .dataTables_info {
    font-size: 11px !important;
    text-align: center !important;
    padding: 8px 10px 4px 10px !important;
    color: #64748B !important;
  }

  .idrak-finance-page .dataTables_paginate {
    padding: 4px 10px 12px 10px !important;
  }

  .idrak-finance-page .dataTables_paginate ul.pagination {
    justify-content: center !important;
    flex-wrap: wrap !important;
    gap: 4px !important;
    margin: 0 !important;
  }

  .idrak-finance-page .dataTables_paginate .page-link {
    border-radius: 10px !important;
    font-size: 12px !important;
    padding: 5px 10px !important;
  }

  /* =========================================================
     MODAL OVERHAUL: #manageInstallmentsModal (Aylıqları Tənzimlə)
     Full-featured 2027 Fintech Installment Management Sheet
     ========================================================= */
  #manageInstallmentsModal {
    z-index: 100060 !important;
  }

  #manageInstallmentsModal .modal-dialog {
    margin: 0 !important;
    max-width: 100vw !important;
    width: 100vw !important;
    height: 94vh !important;
    max-height: 94vh !important;
    position: fixed !important;
    bottom: 0 !important;
    left: 0 !important;
    right: 0 !important;
    z-index: 100061 !important;
    display: flex !important;
    flex-direction: column !important;
    justify-content: flex-end !important;
  }

  #manageInstallmentsModal .modal-content {
    border-radius: 26px 26px 0 0 !important;
    height: 94vh !important;
    max-height: 94vh !important;
    display: flex !important;
    flex-direction: column !important;
    background: #F8FAFC !important;
    border: none !important;
    box-shadow: 0 -10px 40px rgba(15, 23, 42, 0.2) !important;
    overflow: hidden !important;
  }

  #manageInstallmentsModal .modal-header {
    flex: 0 0 auto !important;
    padding: 14px 16px !important;
    background: #FFFFFF !important;
    border-bottom: 1px solid #E2E8F0 !important;
    position: relative !important;
  }

  #manageInstallmentsModal .modal-header::before {
    content: '' !important;
    display: block !important;
    width: 38px !important;
    height: 4px !important;
    background: #CBD5E1 !important;
    border-radius: 2px !important;
    position: absolute !important;
    top: 6px !important;
    left: 50% !important;
    transform: translateX(-50%) !important;
  }

  #manageInstallmentsModal .modal-body {
    flex: 1 1 auto !important;
    overflow-y: auto !important;
    overflow-x: hidden !important;
    padding: 12px !important;
    -webkit-overflow-scrolling: touch !important;
  }

  #manageInstallmentsModal .modal-footer {
    flex: 0 0 auto !important;
    padding: 12px 16px !important;
    background: #FFFFFF !important;
    border-top: 1px solid #E2E8F0 !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
  }

  #manageInstallmentsModal .modal-footer > div:first-child {
    width: 100% !important;
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    background: #F1F5F9 !important;
    border-radius: 12px !important;
    padding: 8px 12px !important;
  }

  #manageInstallmentsModal .modal-footer > div:last-child {
    width: 100% !important;
    display: flex !important;
    gap: 8px !important;
  }

  #manageInstallmentsModal .modal-footer > div:last-child .btn {
    flex: 1 1 50% !important;
    height: 42px !important;
    border-radius: 12px !important;
    font-size: 13px !important;
    font-weight: 800 !important;
  }

  /* Installments KPI Summary Panel */
  #manageInstallmentsModal .p-2.mb-3.bg-light.border.rounded-3 {
    background: #FFFFFF !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 16px !important;
    padding: 10px !important;
    margin-bottom: 12px !important;
  }

  #manageInstallmentsModal .p-2.mb-3.bg-light.border.rounded-3 .row.g-2 {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 8px !important;
  }

  #manageInstallmentsModal .p-2.mb-3.bg-light.border.rounded-3 .row.g-2 > [class*="col-"] {
    width: 100% !important;
    max-width: 100% !important;
    padding: 0 !important;
  }

  #manageInstallmentsModal .inst-kpi-box {
    background: #F8FAFC !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 12px !important;
    padding: 8px 10px !important;
    height: 100% !important;
    display: flex !important;
    flex-direction: column !important;
    justify-content: space-between !important;
  }

  /* Installments Toolbar */
  #manageInstallmentsModal #inst-modal-content > .d-flex.align-items-center.justify-content-between.flex-wrap {
    display: flex !important;
    flex-direction: column !important;
    gap: 8px !important;
    padding-bottom: 10px !important;
    margin-bottom: 10px !important;
    border-bottom: 1px solid #E2E8F0 !important;
  }

  #manageInstallmentsModal #inst-modal-content > .d-flex > div {
    width: 100% !important;
    display: flex !important;
    flex-wrap: wrap !important;
    gap: 6px !important;
  }

  #manageInstallmentsModal #inst-modal-content > .d-flex .btn {
    flex: 1 1 auto !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    padding: 7px 10px !important;
    border-radius: 10px !important;
  }

  /* INSTALLMENT TABLE -> MOBILE CARD GRID */
  #manageInstallmentsModal .table-responsive {
    max-height: none !important;
    overflow: visible !important;
    border: none !important;
  }

  #manageInstallmentsModal table#inst-table {
    min-width: 0 !important;
    width: 100% !important;
    border: none !important;
    display: block !important;
    margin: 0 !important;
  }

  #manageInstallmentsModal table#inst-table colgroup,
  #manageInstallmentsModal table#inst-table thead {
    display: none !important;
  }

  #manageInstallmentsModal table#inst-table tbody {
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
    width: 100% !important;
  }

  #manageInstallmentsModal table#inst-table tbody tr {
    display: grid !important;
    grid-template-columns: 32px 1fr auto auto !important;
    grid-template-rows: auto auto auto !important;
    grid-gap: 8px !important;
    align-items: center !important;
    background: #FFFFFF !important;
    border: 1.5px solid #E2E8F0 !important;
    border-radius: 16px !important;
    padding: 12px 14px !important;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04) !important;
    width: 100% !important;
    box-sizing: border-box !important;
  }

  #manageInstallmentsModal table#inst-table tbody tr.table-success {
    background: #F0FDF4 !important;
    border-color: #86EFAC !important;
  }

  #manageInstallmentsModal table#inst-table tbody tr.table-warning {
    background: #FFFBEB !important;
    border-color: #FDE047 !important;
  }

  #manageInstallmentsModal table#inst-table tbody tr td {
    border: none !important;
    padding: 0 !important;
    width: 100% !important;
    min-width: 0 !important;
    max-width: 100% !important;
  }

  /* Cell 1: Number Badge */
  #manageInstallmentsModal table#inst-table tbody tr td:nth-child(1) {
    grid-column: 1 / 2 !important;
    grid-row: 1 / 2 !important;
    width: 28px !important;
    height: 28px !important;
    background: #F1F5F9 !important;
    border-radius: 8px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 12px !important;
    font-weight: 800 !important;
    color: #475569 !important;
  }

  /* Cell 2: Month name input */
  #manageInstallmentsModal table#inst-table tbody tr td:nth-child(2) {
    grid-column: 2 / 3 !important;
    grid-row: 1 / 2 !important;
  }

  #manageInstallmentsModal table#inst-table input.inst-row-month {
    min-width: 0 !important;
    width: 100% !important;
    height: 36px !important;
    font-size: 13px !important;
    font-weight: 700 !important;
    border-radius: 9px !important;
    border: 1px solid #CBD5E1 !important;
    padding: 4px 8px !important;
  }

  /* Cell 6: Status Badge */
  #manageInstallmentsModal table#inst-table tbody tr td:nth-child(6) {
    grid-column: 3 / 4 !important;
    grid-row: 1 / 2 !important;
    text-align: right !important;
  }

  /* Cell 7: Delete Button */
  #manageInstallmentsModal table#inst-table tbody tr td:nth-child(7) {
    grid-column: 4 / 5 !important;
    grid-row: 1 / 2 !important;
    text-align: right !important;
  }

  #manageInstallmentsModal table#inst-table .inst-delete-row-btn {
    width: 32px !important;
    height: 32px !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    border-radius: 9px !important;
    padding: 0 !important;
  }

  /* Cell 3: Son Tarix */
  #manageInstallmentsModal table#inst-table tbody tr td:nth-child(3) {
    grid-column: 1 / 3 !important;
    grid-row: 2 / 3 !important;
  }

  #manageInstallmentsModal table#inst-table input.inst-row-date {
    min-width: 0 !important;
    width: 100% !important;
    height: 36px !important;
    font-size: 12px !important;
    border-radius: 9px !important;
    border: 1px solid #CBD5E1 !important;
    padding: 4px 8px !important;
  }

  /* Cell 4: Aylıq Məbləğ */
  #manageInstallmentsModal table#inst-table tbody tr td:nth-child(4) {
    grid-column: 3 / 5 !important;
    grid-row: 2 / 3 !important;
  }

  #manageInstallmentsModal table#inst-table input.inst-row-amount {
    height: 36px !important;
    font-size: 13px !important;
    font-weight: 800 !important;
    border-radius: 9px 0 0 9px !important;
  }

  #manageInstallmentsModal table#inst-table td:nth-child(4) .input-group-text {
    height: 36px !important;
    border-radius: 0 9px 9px 0 !important;
  }

  /* Cell 5: Ödənilib */
  #manageInstallmentsModal table#inst-table tbody tr td:nth-child(5) {
    grid-column: 1 / 5 !important;
    grid-row: 3 / 4 !important;
    background: #F8FAFC !important;
    border-radius: 10px !important;
    padding: 6px 10px !important;
    display: flex !important;
    justify-content: space-between !important;
    align-items: center !important;
    border: 1px dashed #E2E8F0 !important;
  }

  #manageInstallmentsModal table#inst-table tbody tr td:nth-child(5)::before {
    content: 'Faktiki ödənilib:' !important;
    font-size: 11px !important;
    font-weight: 600 !important;
    color: #64748B !important;
  }

  /* =========================================================
     MODAL OVERHAUL: #cerate-modal (Payment History / Form Drawer)
     ========================================================= */
  #cerate-modal {
    z-index: 100050 !important;
  }

  #cerate-modal .modal-dialog {
    margin: 0 !important;
    width: 100vw !important;
    max-width: 100vw !important;
    height: 100vh !important;
    height: 100dvh !important;
    max-height: 100vh !important;
    max-height: 100dvh !important;
    box-shadow: none !important;
  }

  #cerate-modal .modal-content {
    border-radius: 0 !important;
    height: 100vh !important;
    height: 100dvh !important;
    max-height: 100vh !important;
    max-height: 100dvh !important;
    display: flex !important;
    flex-direction: column !important;
    background: #F8FAFC !important;
  }

  #cerate-modal .modal-header {
    flex: 0 0 auto !important;
    padding: 14px 16px !important;
    background: #FFFFFF !important;
    border-bottom: 1px solid #E2E8F0 !important;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04) !important;
    z-index: 10 !important;
  }

  #cerate-modal .modal-header .modal-title {
    font-size: 16px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
  }

  #cerate-modal .modal-header .btn-close {
    width: 32px !important;
    height: 32px !important;
    background-color: #F1F5F9 !important;
    border-radius: 16px !important;
    opacity: 0.8 !important;
    background-size: 12px !important;
  }

  #cerate-modal #form-wrap {
    flex: 1 1 auto !important;
    height: calc(100vh - 65px) !important;
    max-height: calc(100vh - 65px) !important;
    overflow-y: auto !important;
    overflow-x: hidden !important;
    padding: 12px 14px 120px 14px !important;
    -webkit-overflow-scrolling: touch !important;
  }

  #cerate-modal .student-info-card {
    border-radius: 18px !important;
    padding: 14px 16px !important;
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 3px 12px rgba(15, 23, 42, 0.035) !important;
    margin-bottom: 12px !important;
  }

  #cerate-modal .student-info-card .row.g-2 {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 10px !important;
  }

  #cerate-modal .student-info-card .row.g-2 > div {
    width: 100% !important;
    max-width: 100% !important;
    padding: 0 !important;
  }

  #cerate-modal .student-info-card .row.g-2 > div:last-child {
    grid-column: 1 / 3 !important;
  }

  #cerate-modal .student-info-label {
    font-size: 10.5px !important;
    font-weight: 700 !important;
    color: #64748B !important;
    text-transform: uppercase !important;
    letter-spacing: 0.5px !important;
    margin-bottom: 2px !important;
  }

  #cerate-modal .student-info-value {
    font-size: 13.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
  }

  /* Contract Tabs Pill Bar */
  #cerate-modal ul#contractTypeTabs,
  #cerate-modal ul.nav-pills {
    display: flex !important;
    flex-wrap: nowrap !important;
    overflow-x: auto !important;
    gap: 6px !important;
    padding: 4px !important;
    background: #E2E8F0 !important;
    border-radius: 14px !important;
    -webkit-overflow-scrolling: touch !important;
    scrollbar-width: none !important;
    margin-bottom: 12px !important;
  }

  #cerate-modal ul#contractTypeTabs::-webkit-scrollbar,
  #cerate-modal ul.nav-pills::-webkit-scrollbar {
    display: none !important;
  }

  #cerate-modal ul#contractTypeTabs .nav-item,
  #cerate-modal ul.nav-pills .nav-item {
    flex: 0 0 auto !important;
  }

  #cerate-modal ul#contractTypeTabs .nav-link,
  #cerate-modal ul.nav-pills .nav-link {
    border-radius: 10px !important;
    padding: 8px 14px !important;
    font-size: 12.5px !important;
    font-weight: 700 !important;
    color: #475569 !important;
    white-space: nowrap !important;
    transition: all 0.2s ease !important;
  }

  #cerate-modal ul#contractTypeTabs .nav-link.active,
  #cerate-modal ul.nav-pills .nav-link.active {
    background: #FFFFFF !important;
    color: #2563EB !important;
    font-weight: 800 !important;
    box-shadow: 0 2px 6px rgba(15, 23, 42, 0.08) !important;
  }

  /* KPI Summary Stat Cards in Modal - 2x2 Grid */
  #cerate-modal .row.g-2.mb-3:has(.kpi-stat-card) {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 8px !important;
  }

  #cerate-modal .row.g-2.mb-3:has(.kpi-stat-card) > div {
    width: 100% !important;
    max-width: 100% !important;
    padding: 0 !important;
  }

  #cerate-modal .kpi-stat-card {
    border-radius: 14px !important;
    padding: 10px 12px !important;
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.03) !important;
  }

  #cerate-modal .schedule-table-wrap,
  #cerate-modal .history-table-wrap {
    border-radius: 16px !important;
    overflow-x: auto !important;
    background: #FFFFFF !important;
    border: 1px solid #E2E8F0 !important;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.03) !important;
    margin-bottom: 12px !important;
    -webkit-overflow-scrolling: touch !important;
  }
  }

  /* =========================================================
     OTHER FINANCE ACTION MODALS (Payment, Discount, Edit, Debt)
     ========================================================= */
  #paymentModal .modal-dialog,
  #applyDiscountModal .modal-dialog,
  #editContractAmountModal .modal-dialog,
  #terminateContractModal .modal-dialog,
  #debtModal .modal-dialog,
  #noteTemplateCreateModal .modal-dialog,
  #contractExcelImportModal .modal-dialog {
    margin: 0 !important;
    max-width: 100vw !important;
    width: 100vw !important;
    position: fixed !important;
    bottom: 0 !important;
    left: 0 !important;
    right: 0 !important;
    z-index: 100070 !important;
  }

  #paymentModal .modal-content,
  #applyDiscountModal .modal-content,
  #editContractAmountModal .modal-content,
  #terminateContractModal .modal-content,
  #debtModal .modal-content,
  #noteTemplateCreateModal .modal-content,
  #contractExcelImportModal .modal-content {
    border-radius: 26px 26px 0 0 !important;
    max-height: 90vh !important;
    overflow: hidden !important;
    box-shadow: 0 -10px 40px rgba(15, 23, 42, 0.2) !important;
  }

  #paymentModal .modal-body,
  #applyDiscountModal .modal-body,
  #editContractAmountModal .modal-body,
  #terminateContractModal .modal-body,
  #debtModal .modal-body,
  #contractExcelImportModal .modal-body {
    overflow-y: auto !important;
    max-height: calc(90vh - 130px) !important;
    padding: 14px 16px !important;
    -webkit-overflow-scrolling: touch !important;
  }

  #paymentModal .modal-footer,
  #applyDiscountModal .modal-footer,
  #editContractAmountModal .modal-footer,
  #terminateContractModal .modal-footer,
  #debtModal .modal-footer,
  #contractExcelImportModal .modal-footer {
    padding: 12px 16px !important;
    display: flex !important;
    gap: 8px !important;
    background: #FFFFFF !important;
    border-top: 1px solid #E2E8F0 !important;
  }

  #paymentModal .modal-footer .btn,
  #applyDiscountModal .modal-footer .btn,
  #editContractAmountModal .modal-footer .btn,
  #terminateContractModal .modal-footer .btn,
  #debtModal .modal-footer .btn,
  #contractExcelImportModal .modal-footer .btn {
    flex: 1 1 50% !important;
    height: 42px !important;
    border-radius: 12px !important;
    font-size: 13px !important;
    font-weight: 800 !important;
  }
`;

export const FINANCE_MOBILE_JS = `
  try {
    var invTable = document.getElementById('studentInvoices');
    var payTables = document.querySelectorAll('#studentPaymentsDatatable, #parentPaymentsDatatable, #pendingPaymentsDatatable');
    var parentContractsTabs = document.getElementById('childrenContractTabs');

    if (invTable || payTables.length > 0 || parentContractsTabs) {
      var finPage = document.querySelector('.page-content');
      if (finPage) finPage.classList.add('idrak-finance-page');

      // Tag KPI stat rows cleanly
      var statContracts = document.getElementById('stat-total-contracts') || document.querySelector('.mini-stats-wid');
      if (statContracts && statContracts.closest) {
        var finStatsRow = statContracts.closest('.row');
        if (finStatsRow) finStatsRow.classList.add('idrak-finance-stats-row');
      }

      // Collapsible Filter Bar
      var finFilterForm = document.getElementById('filter-form') || document.querySelector('form.filter-form');
      var finFilterCard = finFilterForm && finFilterForm.closest ? finFilterForm.closest('.card') : null;
      if (finFilterCard && !document.getElementById('idrak-finance-filter-bar')) {
        finFilterCard.classList.add('idrak-finance-filter-card', 'is-collapsed');
        var fBar = document.createElement('div');
        fBar.id = 'idrak-finance-filter-bar';
        fBar.className = 'idrak-finance-filter-bar';
        fBar.innerHTML = '<div class="idrak-finance-search-wrap">'
          + '<i class="fas fa-search" style="color:#94A3B8;font-size:13px;"></i>'
          + '<input type="text" id="idrak-fin-quick-search" placeholder="Şagird adı, müqavilə kodu..." />'
          + '</div>'
          + '<button type="button" class="idrak-finance-filter-toggle" id="idrak-fin-filter-btn">'
          + '<i class="fas fa-sliders-h"></i> Filtrlər'
          + '</button>';
        finFilterCard.parentNode.insertBefore(fBar, finFilterCard);

        var realFinSearch = document.getElementById('table-search-input');
        var qFinSearch = document.getElementById('idrak-fin-quick-search');
        if (qFinSearch && realFinSearch) {
          qFinSearch.value = realFinSearch.value || '';
          qFinSearch.addEventListener('input', function() {
            realFinSearch.value = qFinSearch.value;
            realFinSearch.dispatchEvent(new Event('input', { bubbles: true }));
            realFinSearch.dispatchEvent(new Event('keyup', { bubbles: true }));
          });
        }
        var fFinBtn = document.getElementById('idrak-fin-filter-btn');
        if (fFinBtn) {
          fFinBtn.addEventListener('click', function() {
            finFilterCard.classList.toggle('is-collapsed');
          });
        }
      }

      var escF = function(s) {
        return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
      };
      var cleanF = function(el) { return el ? (el.textContent || '').replace(/\\s+/g, ' ').trim() : ''; };

      var resolveFinanceActionLabel = function(origBtn) {
        var lbl = (
          origBtn.getAttribute('data-title') ||
          origBtn.getAttribute('data-bs-original-title') ||
          origBtn.getAttribute('aria-label') ||
          origBtn.getAttribute('title') ||
          origBtn.textContent ||
          ''
        ).replace(/\\s+/g, ' ').trim();
        var cls = origBtn.className || '';
        var ico = origBtn.querySelector('i') ? origBtn.querySelector('i').className : 'fas fa-bolt';
        var href = origBtn.getAttribute('href') || '';
        if (!lbl) {
          if (cls.indexOf('history-btn') !== -1 || ico.indexOf('fa-history') !== -1) lbl = 'Ödəniş tarixçəsi';
          else if (cls.indexOf('director-approve-btn') !== -1 || ico.indexOf('fa-check') !== -1) lbl = 'Təsdiqlə';
          else if (cls.indexOf('director-reject-btn') !== -1 || ico.indexOf('fa-times') !== -1) lbl = 'İmtina et';
          else if (ico.indexOf('fa-print') !== -1 || href.indexOf('print') !== -1) lbl = 'Müqaviləni çap et';
          else if (cls.indexOf('apply-discount-btn') !== -1 || ico.indexOf('fa-percent') !== -1) lbl = 'Güzəşt tətbiq et';
          else if (cls.indexOf('edit-contract-amount-btn') !== -1) lbl = 'Məbləğə düzəliş';
          else if (cls.indexOf('manage-installments-btn') !== -1 || ico.indexOf('fa-calendar') !== -1) lbl = 'Aylıqları tənzimlə';
          else if (cls.indexOf('terminate-contract-btn') !== -1 || ico.indexOf('fa-ban') !== -1) lbl = 'Xitam ver / Ləğv et';
          else if (cls.indexOf('open-student-notes') !== -1 || ico.indexOf('fa-sticky-note') !== -1) lbl = 'Qeydlər';
          else if (ico.indexOf('fa-pen') !== -1 || ico.indexOf('fa-edit') !== -1) lbl = 'Düzəliş et';
          else if (ico.indexOf('fa-trash') !== -1) lbl = 'Sil';
          else lbl = 'Əməliyyat';
        }
        return { lbl: lbl, ico: ico, cls: cls };
      };

      var openPaymentsModalForInvoice = function(invoiceId) {
        if (!invoiceId) return;
        var url = '/panel/academic/finance/student-invoices/' + invoiceId + '/payments';
        var modal = document.getElementById('cerate-modal');
        var formwrap = document.getElementById('form-wrap');
        var stdFooter = document.getElementById('standart_modal');
        if (stdFooter) stdFooter.style.setProperty('display', 'none', 'important');

        if (formwrap) {
          formwrap.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:60vh;flex-direction:column;gap:14px;">'
            + '<i class="fas fa-spinner fa-spin" style="font-size:36px;color:#2563EB;"></i>'
            + '<div style="font-size:15px;font-weight:800;color:#0F172A;">Ödəniş tarixçəsi yüklənir...</div>'
            + '<div style="font-size:12px;font-weight:600;color:#64748B;">Müqavilə #' + escF(invoiceId) + ' məlumatları hazırlanır</div>'
            + '</div>';
        }
        if (modal && window.jQuery) {
          window.jQuery(modal).modal('show');
        }

        var xhr = new XMLHttpRequest();
        xhr.open('GET', url, true);
        xhr.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
        xhr.setRequestHeader('Accept', 'application/json');
        xhr.onreadystatechange = function() {
          if (xhr.readyState === 4) {
            if (xhr.status >= 200 && xhr.status < 300) {
              try {
                var res = JSON.parse(xhr.responseText);
                if (res && res.status === 'success' && res.html) {
                  if (formwrap) {
                    formwrap.innerHTML = res.html;
                    if (window.jQuery) {
                      if (typeof window.initializeSelect2 === 'function') window.initializeSelect2(formwrap);
                      if (typeof window.initializeFlatpickr === 'function') window.initializeFlatpickr(formwrap);
                      window.jQuery(document).trigger('modal-form-loaded');
                    }
                  }
                  if (modal && window.jQuery) {
                    window.jQuery(modal).modal('show');
                  }
                  return;
                }
              } catch (e) {
                console.error(e);
              }
            }
            if (formwrap) {
              formwrap.innerHTML = '<div style="padding:24px;text-align:center;color:#DC2626;font-size:14px;font-weight:700;">'
                + 'Ödəniş tarixçəsini yükləmək mümkün olmadı.<br><button type="button" class="btn btn-sm btn-primary mt-3" data-bs-dismiss="modal">Bağla</button>'
                + '</div>';
            }
          }
        };
        xhr.send();
      };

      var openFinanceSheet = function(title, badgesHtml, contractsList) {
        var existing = document.getElementById('idrak-student-sheet-backdrop');
        if (existing && existing.parentNode) existing.parentNode.removeChild(existing);

        if (!contractsList || !contractsList.length) return;
        var selectedIdx = 0;

        var bd = document.createElement('div');
        bd.id = 'idrak-student-sheet-backdrop';
        bd.innerHTML = '<div id="idrak-student-sheet">'
          + '<div class="ist-sheet-handle"></div>'
          + '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">'
          +   '<div style="flex:1;min-width:0;">'
          +     '<div style="font-size:16.5px;font-weight:900;color:#0F172A;line-height:1.25;">' + escF(title) + '</div>'
          +     '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">' + badgesHtml + '</div>'
          +   '</div>'
          +   '<button type="button" id="ist-sheet-close" style="width:32px;height:32px;border-radius:16px;border:none;background:#F1F5F9;color:#475569;font-size:18px;font-weight:700;">×</button>'
          + '</div>'
          + (contractsList.length > 1 ? '<div style="font-size:10.5px;font-weight:800;color:#64748B;text-transform:uppercase;letter-spacing:0.5px;margin-top:12px;">Xidmət seçin (' + contractsList.length + ' müqavilə)</div><div class="ifi-contract-selector" id="ifi-contract-selector"></div>' : '')
          + '<div class="ist-sheet-grid" id="ist-sheet-metrics"></div>'
          + '<div id="ist-sheet-actions-title" style="font-size:11px;font-weight:800;color:#64748B;text-transform:uppercase;letter-spacing:0.6px;margin-top:4px;">Əməliyyatlar</div>'
          + '<div class="ist-sheet-actions" id="ist-sheet-actions"></div>'
          + '</div>';
        document.body.appendChild(bd);

        var closeSheet = function() {
          if (bd && bd.parentNode) bd.parentNode.removeChild(bd);
        };
        bd.addEventListener('click', function(ev) {
          if (ev.target === bd || (ev.target && ev.target.id === 'ist-sheet-close')) closeSheet();
        });

        var renderSelectedContract = function(idx) {
          selectedIdx = idx;
          var c = contractsList[idx] || contractsList[0];

          // Update selector highlight
          var selWrap = document.getElementById('ifi-contract-selector');
          if (selWrap) {
            selWrap.innerHTML = '';
            for (var ci = 0; ci < contractsList.length; ci++) {
              (function(ciIdx, item) {
                var opt = document.createElement('div');
                opt.className = 'ifi-contract-opt' + (ciIdx === selectedIdx ? ' is-selected' : '');
                var statusLabel = [item.status, item.approval].filter(Boolean).join(' · ');
                opt.innerHTML = '<div class="ifi-contract-opt-top">'
                  + '<div class="ifi-contract-opt-title">'
                  +   (item.icon ? '<i class="' + escF(item.icon) + '" style="color:#2563EB;"></i>' : '')
                  +   '<span>' + escF(item.serviceName || 'Müqavilə') + '</span>'
                  +   (ciIdx === selectedIdx ? '<i class="fas fa-check-circle" style="color:#2563EB;font-size:12px;"></i>' : '')
                  + '</div>'
                  + (statusLabel ? '<span class="ist-chip active" style="font-size:10px;">' + escF(statusLabel) + '</span>' : '')
                  + '</div>'
                  + '<div class="ifi-contract-opt-nums">'
                  +   '<div class="ifi-contract-opt-num"><div class="ifi-contract-opt-num-k">Yekun</div><div class="ifi-contract-opt-num-v">' + escF(item.finalAmt) + '</div></div>'
                  +   '<div class="ifi-contract-opt-num"><div class="ifi-contract-opt-num-k">Ödənilib</div><div class="ifi-contract-opt-num-v paid">' + escF(item.paidAmt) + '</div></div>'
                  +   '<div class="ifi-contract-opt-num"><div class="ifi-contract-opt-num-k">Borc</div><div class="ifi-contract-opt-num-v debt">' + escF(item.debtAmt) + '</div></div>'
                  + '</div>';
                opt.addEventListener('click', function() {
                  renderSelectedContract(ciIdx);
                });
                selWrap.appendChild(opt);
              })(ci, contractsList[ci]);
            }
          }

          // Render 4 detailed metrics for selected contract
          var metricsEl = document.getElementById('ist-sheet-metrics');
          if (metricsEl) {
            var metrics = [
              { k: 'Müqavilə Məbləği', v: c.totalAmt },
              { k: 'Ödəyəcəyi', v: c.finalAmt },
              { k: 'Ödənilib', v: c.paidAmt, color: '#059669' },
              { k: 'Qalıq / Borc', v: c.debtAmt, color: '#DC2626' }
            ];
            metricsEl.innerHTML = metrics.map(function(m) {
              return '<div class="ist-sheet-cell"><div class="ist-sheet-k">' + escF(m.k) + '</div><div class="ist-sheet-v" style="' + (m.color ? ('color:' + m.color + ';') : '') + '">' + escF(m.v) + '</div></div>';
            }).join('');
          }

          // Render action buttons ONLY for selected contract
          var actTitle = document.getElementById('ist-sheet-actions-title');
          var actWrap = document.getElementById('ist-sheet-actions');
          var realBtns = c.actionCol ? c.actionCol.querySelectorAll('a, button') : [];
          if (actTitle) {
            actTitle.style.display = realBtns.length > 0 ? 'block' : 'none';
            actTitle.textContent = contractsList.length > 1
              ? ('Əməliyyatlar — ' + (c.serviceName || 'Müqavilə'))
              : 'Əməliyyatlar';
          }
          if (actWrap) {
            actWrap.innerHTML = '';
            for (var b = 0; b < realBtns.length; b++) {
              (function(origBtn) {
                var info = resolveFinanceActionLabel(origBtn);
                var isDanger = info.cls.indexOf('danger') !== -1 || info.ico.indexOf('fa-trash') !== -1 || info.ico.indexOf('fa-ban') !== -1 || info.ico.indexOf('fa-times') !== -1;
                var isPrimary = info.cls.indexOf('primary') !== -1 || info.cls.indexOf('info') !== -1 || info.cls.indexOf('success') !== -1 || info.ico.indexOf('fa-history') !== -1;
                var btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'ist-sheet-act-btn' + (isDanger ? ' danger' : (isPrimary ? ' primary' : ''));
                btn.innerHTML = '<i class="' + escF(info.ico) + '"></i><span>' + escF(info.lbl) + '</span>';
                btn.addEventListener('click', function(ev) {
                  ev.preventDefault();
                  ev.stopPropagation();
                  closeSheet();

                  var isHistory = info.lbl.indexOf('Ödəniş tarixçəsi') !== -1 || info.cls.indexOf('history-btn') !== -1 || info.ico.indexOf('fa-history') !== -1;
                  if (isHistory) {
                    var invoiceId = origBtn.getAttribute('data-id') || origBtn.getAttribute('data-contract-id');
                    if (invoiceId) {
                      openPaymentsModalForInvoice(invoiceId);
                      return;
                    }
                  }

                  setTimeout(function() {
                    if (window.jQuery) {
                      window.jQuery(origBtn).trigger('click');
                    }
                    if (typeof origBtn.onclick === 'function') {
                      origBtn.onclick.call(origBtn);
                    }
                    origBtn.click();
                  }, 50);
                });
                actWrap.appendChild(btn);
              })(realBtns[b]);
            }
          }
        };

        renderSelectedContract(0);
      };

      var bindDatatableCards = function(tableEl, wrapId, mode) {
        if (!tableEl) return;
        var parentBox = tableEl.closest('.table-responsive') || tableEl.parentNode;
        var cardsBox = document.getElementById(wrapId);
        if (!cardsBox && parentBox && parentBox.parentNode) {
          cardsBox = document.createElement('div');
          cardsBox.id = wrapId;
          cardsBox.className = 'idrak-fin-cards-wrap';
          parentBox.parentNode.insertBefore(cardsBox, parentBox);
        }

        var mapHeaders = function() {
          var ths = tableEl.querySelectorAll('thead > tr > th');
          if (!ths.length) ths = tableEl.querySelectorAll('thead th');
          var cols = [];
          for (var h = 0; h < ths.length; h++) {
            cols.push({
              txt: cleanF(ths[h]).toLowerCase(),
              cls: (ths[h].className || '').toLowerCase()
            });
          }
          return cols;
        };

        var getDirectCells = function(trEl) {
          var list = [];
          if (!trEl || !trEl.children) return list;
          for (var c = 0; c < trEl.children.length; c++) {
            if (trEl.children[c].tagName === 'TD') list.push(trEl.children[c]);
          }
          return list;
        };

        var render = function() {
          var cw = document.getElementById(wrapId);
          var tbody = tableEl.querySelector('tbody');
          if (!cw || !tbody) return;
          // Only direct child rows of main tbody (never nested sub-contract table rows!)
          var rows = [];
          for (var rc = 0; rc < tbody.children.length; rc++) {
            var ch = tbody.children[rc];
            if (ch.tagName === 'TR' && !ch.classList.contains('child') && !ch.classList.contains('sub-contracts-child-tr')) {
              rows.push(ch);
            }
          }
          cw.innerHTML = '';
          if (!rows.length || tbody.querySelector('.dataTables_empty')) {
            cw.innerHTML = '<div style="text-align:center;padding:24px 12px;color:#64748B;font-size:13px;font-weight:600;">Məlumat tapılmadı</div>';
            return;
          }

          var headers = mapHeaders();
          for (var r = 0; r < rows.length; r++) {
            (function(row) {
              var tds = getDirectCells(row);
              if (tds.length < 4) return;

              var findTd = function(matchers) {
                for (var idx = 0; idx < headers.length && idx < tds.length; idx++) {
                  for (var m = 0; m < matchers.length; m++) {
                    if (headers[idx].cls.indexOf(matchers[m]) !== -1 || headers[idx].txt === matchers[m] || (matchers[m].length > 3 && headers[idx].txt.indexOf(matchers[m]) !== -1)) {
                      return tds[idx];
                    }
                  }
                }
                return null;
              };
              var findVal = function(matchers) {
                var td = findTd(matchers);
                return td ? cleanF(td) : '';
              };

              var nameTd = findTd(['col-user__name', 'ad']);
              var first = '';
              var serviceBadgesHtml = '';
              var primaryServiceName = 'Təhsil haqqı';
              var primaryServiceIcon = 'fas fa-graduation-cap';
              if (nameTd) {
                var nameLink = nameTd.querySelector('a.student-history-btn, a.edit');
                if (nameLink) {
                  first = cleanF(nameLink);
                } else {
                  var cloneTd = nameTd.cloneNode(true);
                  var holder = cloneTd.querySelector('.sub-contracts-data-holder');
                  if (holder && holder.parentNode) holder.parentNode.removeChild(holder);
                  var tBtn = cloneTd.querySelector('.toggle-sub-contracts-btn');
                  if (tBtn && tBtn.parentNode) tBtn.parentNode.removeChild(tBtn);
                  first = cleanF(cloneTd);
                }
                var sWrap = nameTd.querySelector('.d-inline-flex');
                if (sWrap) {
                  serviceBadgesHtml = sWrap.innerHTML;
                  var firstBadge = sWrap.querySelector('span.badge');
                  if (firstBadge) {
                    var bTitle = firstBadge.getAttribute('title') || firstBadge.getAttribute('data-bs-original-title') || '';
                    if (bTitle) {
                      primaryServiceName = bTitle.split('—')[0].split('-')[0].trim() || primaryServiceName;
                    }
                    var bIco = firstBadge.querySelector('i');
                    if (bIco && bIco.className) primaryServiceIcon = bIco.className;
                  }
                }
              }

              var code = findVal(['col-code', 'kod']) || '';
              var ctype = findVal(['contract_type', 'növü']) || primaryServiceName;
              var surname = findVal(['col-user__surname', 'soyad']) || '';
              var fatherName = findVal(['col-user__father_name', 'ata adı']) || '';
              var cls = findVal(['col-class', 'sinif']) || '-';
              var totalAmt = findVal(['col-total_amount', 'müqavilə məbləği', 'məbləğ']) || '0.00 AZN';
              var finalAmt = findVal(['col-final_amount', 'ödəyəcəyi', 'güzəşt']) || totalAmt;
              var paidAmt = findVal(['col-payments_sum_amount', 'ödənilən', 'ödənilib', 'paid']) || '0.00 AZN';
              var debtAmt = findVal(['col-remaining_debt', 'qalıq borc', 'qalıq', 'borc', 'debt']) || '0.00 AZN';
              var status = findVal(['col-status', 'status']) || '';
              var approval = findVal(['col-director_approval_status', 'təsdiq statusu', 'təsdiq']) || '';
              var fullName = [first, surname].filter(Boolean).join(' ') || code || 'Müqavilə';
              var actionCol = null;
              for (var ai = 0; ai < tds.length; ai++) {
                if (tds[ai].classList.contains('actions-column')) {
                  actionCol = tds[ai];
                  break;
                }
              }
              if (!actionCol) actionCol = tds[tds.length - 1];

              // Build list of ALL contracts for this student (Primary + Secondary from hidden sub-table)
              var contractsList = [{
                serviceName: ctype || primaryServiceName,
                icon: primaryServiceIcon,
                code: code,
                totalAmt: totalAmt,
                finalAmt: finalAmt,
                paidAmt: paidAmt,
                debtAmt: debtAmt,
                status: status,
                approval: approval,
                actionCol: actionCol
              }];

              if (nameTd) {
                var subRows = nameTd.querySelectorAll('.sub-contracts-data-holder tbody > tr');
                for (var sr = 0; sr < subRows.length; sr++) {
                  var sTds = getDirectCells(subRows[sr]);
                  if (sTds.length >= 9) {
                    var sIcoEl = sTds[0].querySelector('i');
                    contractsList.push({
                      serviceName: cleanF(sTds[0]) || 'Əlavə xidmət',
                      icon: sIcoEl ? sIcoEl.className : 'fas fa-file-contract',
                      code: cleanF(sTds[1]),
                      totalAmt: cleanF(sTds[2]) || '0.00 AZN',
                      finalAmt: cleanF(sTds[3]) || '0.00 AZN',
                      paidAmt: cleanF(sTds[4]) || '0.00 AZN',
                      debtAmt: cleanF(sTds[5]) || '0.00 AZN',
                      status: cleanF(sTds[6]),
                      approval: cleanF(sTds[7]),
                      actionCol: sTds[8]
                    });
                  }
                }
              }

              var extraCount = contractsList.length - 1;
              var card = document.createElement('div');
              card.className = 'ifi-card';
              card.innerHTML = '<div class="ifi-top">'
                +   '<div class="ifi-name" style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">'
                +     '<span>' + escF(fullName) + '</span>'
                +     (serviceBadgesHtml ? '<span style="display:inline-flex;gap:4px;align-items:center;">' + serviceBadgesHtml + '</span>' : '')
                +     (extraCount > 0 ? '<span class="ifi-more-pill">+' + extraCount + ' xidmət</span>' : '')
                +   '</div>'
                +   (cls && cls !== '-' ? '<span class="ist-chip cls">' + escF(cls) + '</span>' : '')
                + '</div>'
                + '<div class="ifi-sub">'
                +   (ctype ? '<span class="ist-chip">' + escF(ctype) + '</span>' : '')
                +   (status ? '<span class="ist-chip active">' + escF(status) + '</span>' : '')
                +   (approval ? '<span class="ist-chip">' + escF(approval) + '</span>' : '')
                + '</div>'
                + '<div class="ifi-amounts">'
                +   '<div class="ifi-amt-box"><div class="ifi-amt-k">Ödəyəcəyi</div><div class="ifi-amt-v">' + escF(finalAmt) + '</div></div>'
                +   '<div class="ifi-amt-box"><div class="ifi-amt-k">Ödənilib</div><div class="ifi-amt-v paid">' + escF(paidAmt) + '</div></div>'
                +   '<div class="ifi-amt-box"><div class="ifi-amt-k">Qalıq</div><div class="ifi-amt-v debt">' + escF(debtAmt) + '</div></div>'
                + '</div>';

              card.addEventListener('click', function() {
                var badges = (fatherName ? '<span class="ist-chip">' + escF(fatherName) + '</span>' : '')
                  + (cls && cls !== '-' ? '<span class="ist-chip cls">' + escF(cls) + '</span>' : '')
                  + (contractsList.length === 1 && ctype ? '<span class="ist-chip">' + escF(ctype) + '</span>' : '')
                  + (contractsList.length === 1 && status ? '<span class="ist-chip active">' + escF(status) + '</span>' : '');
                openFinanceSheet(fullName, badges, contractsList);
              });
              cw.appendChild(card);
            })(rows[r]);
          }
        };

        render();
        var tb = tableEl.querySelector('tbody');
        if (tb && typeof MutationObserver !== 'undefined') {
          var fObs = new MutationObserver(function() { render(); });
          fObs.observe(tb, { childList: true, subtree: true });
        }
        if (window.jQuery) {
          window.jQuery(tableEl).on('draw.dt', function() { render(); });
        }
      };

      if (invTable && !window.__idrakInvoicesBound) {
        window.__idrakInvoicesBound = true;
        bindDatatableCards(invTable, 'idrak-invoices-cards-list', 'invoices');

        if (window.jQuery) {
          window.jQuery(document).off('click.idrakHistoryBtn').on('click.idrakHistoryBtn', '.history-btn', function(e) {
            e.preventDefault();
            e.stopPropagation();
            var id = window.jQuery(this).attr('data-id') || window.jQuery(this).attr('data-contract-id');
            if (id) {
              openPaymentsModalForInvoice(id);
            }
          });
        }
      }
      if (payTables.length > 0 && !window.__idrakPaymentsBound) {
        window.__idrakPaymentsBound = true;
        for (var pt = 0; pt < payTables.length; pt++) {
          bindDatatableCards(payTables[pt], 'idrak-pay-cards-' + payTables[pt].id, 'payments');
        }
      }
    }
  } catch (fe) {}
`;
