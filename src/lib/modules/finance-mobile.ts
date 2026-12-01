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
    border: 1px solid rgba(15, 23, 42, 0.08) !important;
    box-shadow: 0 6px 20px rgba(15, 23, 42, 0.05) !important;
    background: #FFFFFF !important;
    overflow: visible !important;
    position: relative !important;
    z-index: 20 !important;
  }

  .idrak-finance-filter-card.is-collapsed {
    display: none !important;
  }

  .idrak-finance-filter-card .card-header {
    display: none !important;
  }

  .idrak-finance-filter-card .card-body {
    padding: 14px 12px !important;
    overflow: visible !important;
  }

  .idrak-finance-page .idrak-finance-filter-card form.filter-form {
    display: flex !important;
    flex-wrap: wrap !important;
    margin: 0 -5px !important;
    row-gap: 10px !important;
    align-items: flex-end !important;
  }

  .idrak-finance-page .idrak-finance-filter-card form.filter-form > [class*="col-"] {
    width: 50% !important;
    flex: 0 0 50% !important;
    max-width: 50% !important;
    padding: 0 5px !important;
    margin: 0 !important;
  }

  /* Full-width for search-heavy Select2 AJAX fields & action buttons */
  .idrak-finance-page .idrak-finance-filter-card form.filter-form > .col-12,
  .idrak-finance-page .idrak-finance-filter-card form.filter-form > [class*="col-"]:has(.select2-ajax-filter),
  .idrak-finance-page .idrak-finance-filter-card form.filter-form > [class*="col-"]:has(.btn-filter-submit) {
    width: 100% !important;
    flex: 0 0 100% !important;
    max-width: 100% !important;
  }

  .idrak-finance-page .idrak-finance-filter-card form.filter-form > [class*="col-"]:has(.btn-filter-submit) {
    padding-top: 4px !important;
    margin-top: 2px !important;
    border-top: 1px solid #F1F5F9 !important;
  }

  .idrak-finance-page .idrak-finance-filter-card form.filter-form label.form-label {
    font-size: 11px !important;
    font-weight: 700 !important;
    color: #475569 !important;
    margin-bottom: 4px !important;
    letter-spacing: 0.1px !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    display: block !important;
  }

  .idrak-finance-page .idrak-finance-filter-card form.filter-form label.invisible {
    display: none !important;
  }

  /* Override inline Blade 31px cramped heights with comfortable mobile touch targets */
  .idrak-finance-page .idrak-finance-filter-card form.filter-form input.form-control,
  .idrak-finance-page .idrak-finance-filter-card form.filter-form select.form-control,
  .idrak-finance-page .idrak-finance-filter-card form.filter-form select.form-select,
  .idrak-finance-page .idrak-finance-filter-card form.filter-form .custom-checkbox-dropdown > button.dropdown-toggle {
    height: 40px !important;
    min-height: 40px !important;
    max-height: 40px !important;
    padding: 0 11px !important;
    font-size: 13px !important;
    font-weight: 600 !important;
    color: #0F172A !important;
    background-color: #F8FAFC !important;
    border: 1.5px solid #E2E8F0 !important;
    border-radius: 11px !important;
    box-shadow: none !important;
    line-height: 38px !important;
  }

  .idrak-finance-page .idrak-finance-filter-card form.filter-form input.form-control:focus,
  .idrak-finance-page .idrak-finance-filter-card form.filter-form .custom-checkbox-dropdown > button.dropdown-toggle:focus {
    background-color: #FFFFFF !important;
    border-color: #2563EB !important;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12) !important;
  }

  .idrak-finance-page .idrak-finance-filter-card form.filter-form .select2-container {
    width: 100% !important;
  }

  .idrak-finance-page .idrak-finance-filter-card form.filter-form .select2-container .select2-selection--multiple,
  .idrak-finance-page .idrak-finance-filter-card form.filter-form .select2-container .select2-selection--single {
    min-height: 40px !important;
    height: auto !important;
    max-height: 92px !important;
    overflow-y: auto !important;
    padding: 4px 8px !important;
    background-color: #F8FAFC !important;
    border: 1.5px solid #E2E8F0 !important;
    border-radius: 11px !important;
    font-size: 13px !important;
  }

  .idrak-finance-page .idrak-finance-filter-card form.filter-form .select2-container--default .select2-selection--multiple .select2-selection__rendered {
    display: flex !important;
    flex-wrap: wrap !important;
    align-items: center !important;
    gap: 4px !important;
    padding: 0 !important;
    margin: 0 !important;
    height: auto !important;
  }

  .idrak-finance-page .idrak-finance-filter-card form.filter-form .select2-container--default .select2-selection--multiple .select2-selection__choice {
    margin: 0 !important;
    padding: 2px 8px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    border-radius: 8px !important;
    background: #EFF6FF !important;
    border: 1px solid #BFDBFE !important;
    color: #1D4ED8 !important;
  }

  .idrak-finance-page .idrak-finance-filter-card form.filter-form .select2-container--default .select2-search--inline .select2-search__field {
    height: 28px !important;
    line-height: 28px !important;
    margin: 0 !important;
    font-size: 13px !important;
    width: auto !important;
    min-width: 110px !important;
  }

  .idrak-finance-page .idrak-finance-filter-card form.filter-form .custom-checkbox-dropdown .dropdown-menu {
    border-radius: 14px !important;
    border: 1px solid #E2E8F0 !important;
    box-shadow: 0 12px 32px rgba(15, 23, 42, 0.16) !important;
    padding: 10px !important;
    max-height: 280px !important;
    max-width: calc(100vw - 44px) !important;
    z-index: 100040 !important;
  }

  .idrak-finance-page .idrak-finance-filter-card form.filter-form .custom-checkbox-dropdown .dropdown-menu input.filter-search-input {
    height: 34px !important;
    min-height: 34px !important;
    max-height: 34px !important;
    line-height: 32px !important;
    border-radius: 0 9px 9px 0 !important;
    font-size: 12.5px !important;
  }

  .idrak-finance-page .idrak-finance-filter-card form.filter-form .btn-filter-submit,
  .idrak-finance-page .idrak-finance-filter-card form.filter-form .btn-filter-reset {
    height: 42px !important;
    min-height: 42px !important;
    max-height: 42px !important;
    border-radius: 12px !important;
    font-size: 13px !important;
    font-weight: 800 !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 6px !important;
    padding: 0 14px !important;
  }

  .idrak-finance-page .idrak-finance-filter-card form.filter-form .btn-filter-submit {
    background: #2563EB !important;
    border-color: #2563EB !important;
    color: #FFFFFF !important;
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.25) !important;
  }

  .idrak-finance-page .idrak-finance-filter-card form.filter-form .btn-filter-reset {
    background: #F1F5F9 !important;
    border-color: #E2E8F0 !important;
    color: #475569 !important;
  }

  .idrak-finance-filter-toggle.is-open {
    background: #EFF6FF !important;
    border-color: #93C5FD !important;
    color: #1D4ED8 !important;
  }

  .idrak-fin-filter-badge {
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    min-width: 18px !important;
    height: 18px !important;
    padding: 0 5px !important;
    border-radius: 999px !important;
    background: #2563EB !important;
    color: #FFFFFF !important;
    font-size: 10.5px !important;
    font-weight: 800 !important;
    line-height: 1 !important;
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
  .idrak-finance-page ul#paymentTabs.nav-tabs {
    background: rgba(15, 23, 42, 0.06) !important;
    border: none !important;
    border-radius: 15px !important;
    padding: 4px !important;
    display: grid !important;
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    gap: 4px !important;
    overflow: hidden !important;
    width: 100% !important;
    margin-bottom: 12px !important;
  }

  .idrak-finance-page ul#paymentTabs.nav-tabs .nav-item {
    min-width: 0 !important;
    width: 100% !important;
    margin: 0 !important;
  }

  .idrak-finance-page ul#paymentTabs.nav-tabs .nav-link {
    width: 100% !important;
    min-width: 0 !important;
    border: none !important;
    border-bottom: none !important;
    border-radius: 11px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    padding: 9px 4px !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    color: #64748B !important;
    background: transparent !important;
    text-align: center !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 4px !important;
  }

  .idrak-finance-page ul#paymentTabs.nav-tabs .nav-link.active {
    background: #FFFFFF !important;
    color: #0F172A !important;
    font-weight: 800 !important;
    border-bottom: none !important;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.1) !important;
  }

  .idrak-finance-page .nav-pills,
  #childrenContractTabs {
    background: rgba(15, 23, 42, 0.06) !important;
    border: none !important;
    border-radius: 15px !important;
    padding: 4px !important;
    display: flex !important;
    flex-wrap: nowrap !important;
    overflow-x: auto !important;
    gap: 4px !important;
    scrollbar-width: none !important;
    -webkit-overflow-scrolling: touch !important;
  }

  .idrak-finance-page .nav-pills .nav-item,
  #childrenContractTabs .nav-item {
    flex: 1 0 auto !important;
  }

  .idrak-finance-page .nav-pills .nav-link,
  #childrenContractTabs .nav-link {
    width: 100% !important;
    border: none !important;
    border-bottom: none !important;
    border-radius: 11px !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    padding: 9px 12px !important;
    white-space: nowrap !important;
    color: #64748B !important;
    background: transparent !important;
    text-align: center !important;
  }

  .idrak-finance-page .nav-pills .nav-link.active,
  #childrenContractTabs .nav-link.active {
    background: #FFFFFF !important;
    color: #0F172A !important;
    font-weight: 800 !important;
    border-bottom: none !important;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.09) !important;
  }

  /* Self-contained Chips & Bottom Sheet Styles (needed because students-mobile CSS is not loaded on /finance/*) */
  .idrak-finance-page .ist-chip,
  #idrak-student-sheet-backdrop .ist-chip {
    display: inline-flex !important;
    align-items: center !important;
    gap: 4px !important;
    padding: 3px 8px !important;
    border-radius: 8px !important;
    font-size: 11px !important;
    font-weight: 700 !important;
    background: #F1F5F9 !important;
    color: #475569 !important;
    line-height: 1.25 !important;
  }

  .idrak-finance-page .ist-chip.cls,
  #idrak-student-sheet-backdrop .ist-chip.cls {
    background: #EFF6FF !important;
    color: #1D4ED8 !important;
  }

  .idrak-finance-page .ist-chip.active,
  #idrak-student-sheet-backdrop .ist-chip.active {
    background: #ECFDF5 !important;
    color: #059669 !important;
  }

  .ifi-name-link {
    color: #1D4ED8 !important;
    text-decoration: none !important;
    cursor: pointer !important;
  }

  .ifi-card-foot {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
    margin-top: 10px !important;
    padding-top: 9px !important;
    border-top: 1px solid #F1F5F9 !important;
  }

  .ifi-foot-btn {
    flex: 1 1 0 !important;
    height: 36px !important;
    border-radius: 11px !important;
    border: 1px solid #E2E8F0 !important;
    background: #F8FAFC !important;
    color: #334155 !important;
    font-size: 12px !important;
    font-weight: 800 !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 6px !important;
    cursor: pointer !important;
    padding: 0 10px !important;
  }

  .ifi-foot-btn.primary {
    background: #EFF6FF !important;
    border-color: #BFDBFE !important;
    color: #1D4ED8 !important;
  }

  .ifi-foot-btn.success {
    background: #ECFDF5 !important;
    border-color: #A7F3D0 !important;
    color: #047857 !important;
  }

  .ifi-foot-btn.danger {
    background: #FEF2F2 !important;
    border-color: #FECACA !important;
    color: #DC2626 !important;
  }

  /* Finance Detail + Actions Bottom Sheet */
  #idrak-student-sheet-backdrop {
    position: fixed !important;
    inset: 0 !important;
    background: rgba(2, 6, 23, 0.65) !important;
    backdrop-filter: blur(6px) !important;
    -webkit-backdrop-filter: blur(6px) !important;
    z-index: 99997 !important;
    display: flex !important;
    align-items: flex-end !important;
    justify-content: center !important;
  }

  #idrak-student-sheet {
    width: 100% !important;
    max-height: 88vh !important;
    background: #F8FAFC !important;
    border-top-left-radius: 26px !important;
    border-top-right-radius: 26px !important;
    padding: 12px 16px calc(104px + env(safe-area-inset-bottom, 0px)) 16px !important;
    overflow-y: auto !important;
    -webkit-overflow-scrolling: touch !important;
    box-shadow: 0 -14px 44px rgba(15, 23, 42, 0.32) !important;
  }

  #idrak-student-sheet .ist-sheet-handle {
    width: 40px !important;
    height: 4px !important;
    border-radius: 999px !important;
    background: #CBD5E1 !important;
    margin: 0 auto 12px auto !important;
  }

  #idrak-student-sheet .ist-sheet-grid {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 8px !important;
    margin: 12px 0 14px 0 !important;
  }

  #idrak-student-sheet .ist-sheet-cell {
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    border-radius: 14px !important;
    padding: 9px 11px !important;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.03) !important;
  }

  #idrak-student-sheet .ist-sheet-k {
    font-size: 9.5px !important;
    font-weight: 800 !important;
    color: #64748B !important;
    text-transform: uppercase !important;
    letter-spacing: 0.35px !important;
  }

  #idrak-student-sheet .ist-sheet-v {
    font-size: 13px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    margin-top: 2px !important;
    word-break: break-word !important;
  }

  #idrak-student-sheet .ist-sheet-actions {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 8px !important;
    margin-top: 8px !important;
  }

  #idrak-student-sheet .ist-sheet-act-btn {
    display: flex !important;
    align-items: center !important;
    justify-content: flex-start !important;
    gap: 8px !important;
    min-height: 46px !important;
    padding: 9px 11px !important;
    border-radius: 14px !important;
    border: 1px solid #E2E8F0 !important;
    background: #FFFFFF !important;
    color: #0F172A !important;
    font-size: 12px !important;
    font-weight: 800 !important;
    text-align: left !important;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.035) !important;
    cursor: pointer !important;
    line-height: 1.25 !important;
  }

  #idrak-student-sheet .ist-sheet-act-btn:active {
    transform: scale(0.97) !important;
  }

  #idrak-student-sheet .ist-sheet-act-btn.primary {
    background: #EFF6FF !important;
    border-color: #BFDBFE !important;
    color: #1D4ED8 !important;
  }

  #idrak-student-sheet .ist-sheet-act-btn.danger {
    background: #FEF2F2 !important;
    border-color: #FECACA !important;
    color: #DC2626 !important;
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
    padding: 12px 16px calc(92px + env(safe-area-inset-bottom, 0px)) 16px !important;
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

  /* =========================================================
     OTHER FINANCE ACTION MODALS (Payment, Discount, Edit, Debt)
     ========================================================= */
  #paymentModal,
  #payment-modal,
  #approve-pending-modal,
  #applyDiscountModal,
  #editContractAmountModal,
  #terminateContractModal,
  #debtModal,
  #noteTemplateCreateModal,
  #contractExcelImportModal {
    z-index: 100070 !important;
  }

  #paymentModal .modal-dialog,
  #payment-modal .modal-dialog,
  #approve-pending-modal .modal-dialog,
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
    z-index: 100071 !important;
  }

  #paymentModal .modal-content,
  #payment-modal .modal-content,
  #approve-pending-modal .modal-content,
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
  #payment-modal .modal-body,
  #approve-pending-modal .modal-body,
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
  #payment-modal .modal-footer,
  #approve-pending-modal .modal-footer,
  #applyDiscountModal .modal-footer,
  #editContractAmountModal .modal-footer,
  #terminateContractModal .modal-footer,
  #debtModal .modal-footer,
  #contractExcelImportModal .modal-footer {
    padding: 12px 16px calc(92px + env(safe-area-inset-bottom, 0px)) 16px !important;
    display: flex !important;
    gap: 8px !important;
    background: #FFFFFF !important;
    border-top: 1px solid #E2E8F0 !important;
  }

  #paymentModal .modal-footer .btn,
  #payment-modal .modal-footer .btn,
  #approve-pending-modal .modal-footer .btn,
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

  /* Student Notes Right Drawer -> Full-width Mobile Sheet */
  #student-notes-aside {
    width: 100vw !important;
    max-width: 100vw !important;
    z-index: 100080 !important;
  }

  #notes-aside-overlay {
    z-index: 100079 !important;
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

      // Hoist finance modals to document.body so they are never clipped by transformed/scrolling containers
      var hoistIds = [
        'cerate-modal', 'manageInstallmentsModal', 'paymentModal', 'payment-modal',
        'approve-pending-modal', 'applyDiscountModal', 'editContractAmountModal',
        'terminateContractModal', 'debtModal', 'student-notes-aside', 'notes-aside-overlay'
      ];
      for (var hi = 0; hi < hoistIds.length; hi++) {
        var hEl = document.getElementById(hoistIds[hi]);
        if (hEl && hEl.parentNode && hEl.parentNode !== document.body) {
          document.body.appendChild(hEl);
        }
      }

      // Tag KPI stat rows cleanly
      var statContracts = document.getElementById('stat-total-contracts') || document.querySelector('.mini-stats-wid');
      if (statContracts && statContracts.closest) {
        var finStatsRow = statContracts.closest('.row');
        if (finStatsRow) finStatsRow.classList.add('idrak-finance-stats-row');
      }

      // Collapsible Filter Bar for EVERY filter form (all 3 tabs on student-payments + invoices)
      var filterForms = [];
      var singleFilterForm = document.getElementById('filter-form');
      if (singleFilterForm) filterForms.push(singleFilterForm);
      var allFilterForms = document.querySelectorAll('form.filter-form');
      for (var ffi = 0; ffi < allFilterForms.length; ffi++) {
        if (filterForms.indexOf(allFilterForms[ffi]) === -1) {
          filterForms.push(allFilterForms[ffi]);
        }
      }

      var countActiveFilters = function(formEl) {
        var count = 0;
        var textInputs = formEl.querySelectorAll('input[type="text"], input[type="date"], input[type="search"]');
        for (var ti = 0; ti < textInputs.length; ti++) {
          if (textInputs[ti].classList.contains('filter-search-input')) continue;
          if ((textInputs[ti].value || '').trim()) count++;
        }
        var selects = formEl.querySelectorAll('select');
        for (var si = 0; si < selects.length; si++) {
          var sel = selects[si];
          var opts = sel.selectedOptions || [];
          var hasVal = false;
          for (var oi = 0; oi < opts.length; oi++) {
            if (opts[oi].value && opts[oi].value !== 'all') { hasVal = true; break; }
          }
          if (hasVal) count++;
        }
        var cbGroups = formEl.querySelectorAll('.custom-checkbox-dropdown');
        for (var ci = 0; ci < cbGroups.length; ci++) {
          var checked = cbGroups[ci].querySelectorAll('.filter-checkbox-item:checked');
          if (checked.length > 0) count++;
        }
        return count;
      };

      for (var fIdx = 0; fIdx < filterForms.length; fIdx++) {
        (function(formEl, idx) {
          var finFilterCard = formEl.closest ? formEl.closest('.card') : null;
          if (!finFilterCard || finFilterCard.getAttribute('data-idrak-filter-bound') === '1') return;
          finFilterCard.setAttribute('data-idrak-filter-bound', '1');
          finFilterCard.classList.add('idrak-finance-filter-card', 'is-collapsed');

          var tabPane = finFilterCard.closest ? finFilterCard.closest('.tab-pane') : null;
          var paneTable = tabPane
            ? tabPane.querySelector('table.dataTable, #studentPaymentsDatatable, #parentPaymentsDatatable, #pendingPaymentsDatatable')
            : (invTable || document.querySelector('table.dataTable'));

          var searchPlaceholder = 'Şagird adı, soyadı axtar...';
          if (formEl.id === 'parent-filter-form') searchPlaceholder = 'Valideyn və ya şagird axtar...';
          else if (formEl.id === 'pending-filter-form') searchPlaceholder = 'Gözləyən ödəniş axtar...';
          else if (invTable) searchPlaceholder = 'Şagird adı, müqavilə kodu...';

          var barId = 'idrak-finance-filter-bar-' + idx;
          var fBar = document.createElement('div');
          fBar.id = barId;
          fBar.className = 'idrak-finance-filter-bar';
          fBar.innerHTML = '<div class="idrak-finance-search-wrap">'
            + '<i class="fas fa-search" style="color:#94A3B8;font-size:13px;"></i>'
            + '<input type="text" class="idrak-fin-quick-search" placeholder="' + searchPlaceholder + '" />'
            + '</div>'
            + '<button type="button" class="idrak-finance-filter-toggle">'
            + '<i class="fas fa-sliders-h"></i><span>Filtrlər</span>'
            + '<span class="idrak-fin-filter-badge" style="display:none;">0</span>'
            + '</button>';
          finFilterCard.parentNode.insertBefore(fBar, finFilterCard);

          var qFinSearch = fBar.querySelector('.idrak-fin-quick-search');
          var fFinBtn = fBar.querySelector('.idrak-finance-filter-toggle');
          var badgeEl = fBar.querySelector('.idrak-fin-filter-badge');

          var refreshFilterBadge = function() {
            if (!badgeEl) return;
            var n = countActiveFilters(formEl);
            if (n > 0) {
              badgeEl.textContent = String(n);
              badgeEl.style.setProperty('display', 'inline-flex', 'important');
            } else {
              badgeEl.style.setProperty('display', 'none', 'important');
            }
          };
          refreshFilterBadge();

          var realFinSearch = !tabPane ? document.getElementById('table-search-input') : null;
          if (qFinSearch) {
            if (realFinSearch) {
              qFinSearch.value = realFinSearch.value || '';
              qFinSearch.addEventListener('input', function() {
                realFinSearch.value = qFinSearch.value;
                realFinSearch.dispatchEvent(new Event('input', { bubbles: true }));
                realFinSearch.dispatchEvent(new Event('keyup', { bubbles: true }));
              });
            } else {
              var searchTimer = null;
              qFinSearch.addEventListener('input', function() {
                var val = (qFinSearch.value || '').trim();
                // Instant client-side card filtering for zero-latency feedback
                var cardsWrap = tabPane
                  ? tabPane.querySelector('.idrak-fin-cards-wrap')
                  : document.querySelector('.idrak-fin-cards-wrap');
                if (cardsWrap) {
                  var qLow = val.toLowerCase();
                  var cards = cardsWrap.querySelectorAll('.ifi-card');
                  for (var ci = 0; ci < cards.length; ci++) {
                    var txt = (cards[ci].textContent || '').toLowerCase();
                    cards[ci].style.display = (!qLow || txt.indexOf(qLow) !== -1) ? '' : 'none';
                  }
                }
                // Also sync with DataTable server/client search if available
                clearTimeout(searchTimer);
                searchTimer = setTimeout(function() {
                  if (paneTable && window.jQuery && window.jQuery.fn && window.jQuery.fn.DataTable && window.jQuery.fn.DataTable.isDataTable(paneTable)) {
                    try {
                      window.jQuery(paneTable).DataTable().search(val).draw();
                    } catch (se) {}
                  }
                }, 320);
              });
            }
          }

          if (fFinBtn) {
            fFinBtn.addEventListener('click', function() {
              var collapsed = finFilterCard.classList.toggle('is-collapsed');
              fFinBtn.classList.toggle('is-open', !collapsed);
            });
          }

          formEl.addEventListener('change', refreshFilterBadge);
          formEl.addEventListener('input', refreshFilterBadge);
          formEl.addEventListener('submit', function() {
            refreshFilterBadge();
            finFilterCard.classList.add('is-collapsed');
            if (fFinBtn) fFinBtn.classList.remove('is-open');
          });
          var resetBtn = formEl.querySelector('.btn-filter-reset');
          if (resetBtn) {
            resetBtn.addEventListener('click', function() {
              setTimeout(refreshFilterBadge, 150);
            });
          }
        })(filterForms[fIdx], fIdx);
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

      var openPaymentsModalByUrl = function(url, subtitle) {
        if (!url || url === '#' || url.indexOf('javascript:') === 0) return;
        var modal = document.getElementById('cerate-modal');
        var formwrap = document.getElementById('form-wrap');
        var stdFooter = document.getElementById('standart_modal');
        if (stdFooter) stdFooter.style.setProperty('display', 'none', 'important');

        if (modal && modal.parentNode && modal.parentNode !== document.body) {
          document.body.appendChild(modal);
        }

        if (formwrap) {
          formwrap.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:60vh;flex-direction:column;gap:14px;">'
            + '<i class="fas fa-spinner fa-spin" style="font-size:36px;color:#2563EB;"></i>'
            + '<div style="font-size:15px;font-weight:800;color:#0F172A;">Ödəniş tarixçəsi yüklənir...</div>'
            + (subtitle ? '<div style="font-size:12px;font-weight:600;color:#64748B;">' + escF(subtitle) + '</div>' : '')
            + '</div>';
        }
        if (modal) {
          if (window.jQuery && window.jQuery.fn && window.jQuery.fn.modal) {
            window.jQuery(modal).modal('show');
          } else if (window.bootstrap && window.bootstrap.Modal) {
            window.bootstrap.Modal.getOrCreateInstance(modal).show();
          }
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
                var html = res && (res.html || res.view || (res.data && res.data.html));
                if (html && formwrap) {
                  // Use jQuery.html() so embedded <script> blocks inside _payments_modal / _parent_payments_modal execute!
                  if (window.jQuery) {
                    window.jQuery(formwrap).html(html);
                    if (typeof window.initializeSelect2 === 'function') {
                      try { window.initializeSelect2(formwrap); } catch (e1) {}
                    }
                    if (typeof window.initializeFlatpickr === 'function') {
                      try { window.initializeFlatpickr(formwrap); } catch (e2) {}
                    }
                    window.jQuery(document).trigger('modal-form-loaded');
                  } else {
                    formwrap.innerHTML = html;
                  }
                  if (modal && window.jQuery && window.jQuery.fn && window.jQuery.fn.modal) {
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

      var openPaymentsModalForInvoice = function(invoiceId) {
        if (!invoiceId) return;
        openPaymentsModalByUrl(
          '/panel/academic/finance/student-invoices/' + invoiceId + '/payments',
          'Müqavilə #' + invoiceId + ' məlumatları hazırlanır'
        );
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

          // Render metrics for selected contract (custom or default 4-up grid)
          var metricsEl = document.getElementById('ist-sheet-metrics');
          if (metricsEl) {
            var metrics = c.customMetrics || [
              { k: 'Müqavilə Məbləği', v: c.totalAmt },
              { k: 'Ödəyəcəyi', v: c.finalAmt },
              { k: 'Ödənilib', v: c.paidAmt, color: '#059669' },
              { k: 'Qalıq / Borc', v: c.debtAmt, color: '#DC2626' }
            ];
            metricsEl.innerHTML = metrics.map(function(m) {
              return '<div class="ist-sheet-cell"><div class="ist-sheet-k">' + escF(m.k) + '</div><div class="ist-sheet-v" style="' + (m.color ? ('color:' + m.color + ';') : '') + '">' + escF(m.v) + '</div></div>';
            }).join('');
          }

          // Render action buttons ONLY for selected contract (skipping Bootstrap dropdown-toggle wrappers)
          var actTitle = document.getElementById('ist-sheet-actions-title');
          var actWrap = document.getElementById('ist-sheet-actions');
          var rawBtns = c.actionCol ? c.actionCol.querySelectorAll('a, button') : [];
          var realBtns = [];
          for (var rb = 0; rb < rawBtns.length; rb++) {
            var elB = rawBtns[rb];
            if (elB.classList.contains('dropdown-toggle') || elB.getAttribute('data-bs-toggle') === 'dropdown') {
              continue;
            }
            realBtns.push(elB);
          }

          // Sort so Ödəniş tarixçəsi (history) appears first as the primary action
          realBtns.sort(function(a, b) {
            var aHist = (a.className || '').indexOf('history-btn') !== -1 || !!a.querySelector('.fa-history') || ((a.getAttribute('href') || '').indexOf('/payments') !== -1) || ((a.getAttribute('href') || '').indexOf('/parent-history/') !== -1);
            var bHist = (b.className || '').indexOf('history-btn') !== -1 || !!b.querySelector('.fa-history') || ((b.getAttribute('href') || '').indexOf('/payments') !== -1) || ((b.getAttribute('href') || '').indexOf('/parent-history/') !== -1);
            if (aHist && !bHist) return -1;
            if (!aHist && bHist) return 1;
            return 0;
          });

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
                var href = origBtn.getAttribute('href') || '';
                // For dropdown-item manage-installments buttons in ParentPaymentsDatatable, keep descriptive child/contract label
                if (origBtn.classList.contains('dropdown-item') && origBtn.classList.contains('manage-installments-btn')) {
                  var itemTxt = cleanF(origBtn);
                  if (itemTxt) info.lbl = 'Aylıqlar: ' + itemTxt;
                }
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

                  var isHistory = info.lbl.indexOf('Ödəniş tarixçəsi') !== -1
                    || info.cls.indexOf('history-btn') !== -1
                    || info.ico.indexOf('fa-history') !== -1
                    || href.indexOf('/payments') !== -1
                    || href.indexOf('/parent-history/') !== -1;

                  if (isHistory) {
                    if (href && href !== '#' && href.indexOf('javascript:') !== 0) {
                      openPaymentsModalByUrl(href, title);
                      return;
                    }
                    var invoiceId = origBtn.getAttribute('data-id') || origBtn.getAttribute('data-contract-id');
                    if (invoiceId) {
                      openPaymentsModalForInvoice(invoiceId);
                      return;
                    }
                  }

                  setTimeout(function() {
                    // Trigger ONCE cleanly (never fire jQuery trigger + onclick + native click together!)
                    var isPlainLink = origBtn.tagName === 'A'
                      && href
                      && href !== '#'
                      && href.indexOf('javascript:') !== 0
                      && !origBtn.classList.contains('edit')
                      && !origBtn.classList.contains('open-student-notes')
                      && !origBtn.classList.contains('manage-installments-btn');

                    if (isPlainLink) {
                      origBtn.click();
                      return;
                    }
                    if (window.jQuery) {
                      window.jQuery(origBtn).trigger('click');
                    } else if (typeof origBtn.onclick === 'function') {
                      origBtn.onclick.call(origBtn);
                    } else {
                      origBtn.click();
                    }
                  }, 60);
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
        var tableId = tableEl.id || '';
        var isParentPay = tableId === 'parentPaymentsDatatable';
        var isPendingPay = tableId === 'pendingPaymentsDatatable';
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

              var actionCol = null;
              for (var ai = 0; ai < tds.length; ai++) {
                if (tds[ai].classList.contains('actions-column')) {
                  actionCol = tds[ai];
                  break;
                }
              }
              if (!actionCol) actionCol = tds[tds.length - 1];

              if (isPendingPay) {
                // PendingPaymentsDatatable columns: [checkbox?], ID, Şagird, Valideyn, Müqavilə növü, Müqavilə kodu, Məbləğ, Tarix, Status, Əməliyyatlar
                var hasCbCol = tds[0] && (tds[0].classList.contains('col-checkbox') || !!tds[0].querySelector('input[type="checkbox"]'));
                var pOff = hasCbCol ? 1 : 0;
                var colTxt = function(idx) { return tds[idx] ? cleanF(tds[idx]) : ''; };

                var pStudent = findVal(['col-student_name', 'şagird']) || colTxt(pOff + 1) || 'Şagird';
                var pParent = findVal(['col-parent_name', 'valideyn']) || colTxt(pOff + 2) || '';
                var pType = findVal(['col-contract_type', 'müqavilə növü', 'növü']) || colTxt(pOff + 3) || '';
                var pCode = findVal(['col-contract_code', 'müqavilə kodu', 'kod']) || colTxt(pOff + 4) || '';
                var pAmount = findVal(['col-amount', 'məbləğ']) || colTxt(pOff + 5) || '0.00 AZN';
                var pDate = findVal(['col-payment_date', 'tarix']) || colTxt(pOff + 6) || '-';
                var pStatus = findVal(['col-status', 'status']) || colTxt(pOff + 7) || '';

                var origApproveBtn = actionCol ? actionCol.querySelector('.btn-approve-pending') : null;
                var origRejectBtn = actionCol ? actionCol.querySelector('.btn-reject-pending') : null;

                var pCard = document.createElement('div');
                pCard.className = 'ifi-card';
                pCard.innerHTML = '<div class="ifi-top">'
                  +   '<div class="ifi-name"><span>' + escF(pStudent) + '</span></div>'
                  +   (pStatus ? '<span class="ist-chip active">' + escF(pStatus) + '</span>' : '')
                  + '</div>'
                  + '<div class="ifi-sub">'
                  +   (pParent && pParent !== '-' ? '<span class="ist-chip"><i class="fas fa-user"></i>' + escF(pParent) + '</span>' : '')
                  +   (pType && pType !== '-' ? '<span class="ist-chip">' + escF(pType) + '</span>' : '')
                  +   (pCode && pCode !== '-' ? '<span class="ist-chip cls">' + escF(pCode) + '</span>' : '')
                  + '</div>'
                  + '<div class="ifi-amounts" style="grid-template-columns:repeat(2,minmax(0,1fr))!important;">'
                  +   '<div class="ifi-amt-box"><div class="ifi-amt-k">Məbləğ</div><div class="ifi-amt-v paid">' + escF(pAmount) + '</div></div>'
                  +   '<div class="ifi-amt-box"><div class="ifi-amt-k">Tarix</div><div class="ifi-amt-v">' + escF(pDate) + '</div></div>'
                  + '</div>'
                  + ((origApproveBtn || origRejectBtn)
                    ? ('<div class="ifi-card-foot">'
                      + (origApproveBtn ? '<button type="button" class="ifi-foot-btn success js-pend-approve"><i class="fas fa-check"></i><span>Təsdiqlə</span></button>' : '')
                      + (origRejectBtn ? '<button type="button" class="ifi-foot-btn danger js-pend-reject"><i class="fas fa-times"></i><span>İmtina et</span></button>' : '')
                      + '</div>')
                    : '');

                var pApproveEl = pCard.querySelector('.js-pend-approve');
                if (pApproveEl && origApproveBtn) {
                  pApproveEl.addEventListener('click', function(ev) {
                    ev.preventDefault();
                    ev.stopPropagation();
                    if (window.jQuery) window.jQuery(origApproveBtn).trigger('click');
                    else origApproveBtn.click();
                  });
                }
                var pRejectEl = pCard.querySelector('.js-pend-reject');
                if (pRejectEl && origRejectBtn) {
                  pRejectEl.addEventListener('click', function(ev) {
                    ev.preventDefault();
                    ev.stopPropagation();
                    if (window.jQuery) window.jQuery(origRejectBtn).trigger('click');
                    else origRejectBtn.click();
                  });
                }

                pCard.addEventListener('click', function() {
                  var pBadges = (pParent && pParent !== '-' ? '<span class="ist-chip">' + escF(pParent) + '</span>' : '')
                    + (pType && pType !== '-' ? '<span class="ist-chip">' + escF(pType) + '</span>' : '')
                    + (pStatus ? '<span class="ist-chip active">' + escF(pStatus) + '</span>' : '');
                  openFinanceSheet(pStudent, pBadges, [{
                    serviceName: pType || 'Gözləyən ödəniş',
                    icon: 'fas fa-clock',
                    code: pCode,
                    totalAmt: pAmount,
                    finalAmt: pAmount,
                    paidAmt: pAmount,
                    debtAmt: '0.00 AZN',
                    status: pStatus,
                    approval: '',
                    actionCol: actionCol,
                    customMetrics: [
                      { k: 'Məbləğ', v: pAmount, color: '#059669' },
                      { k: 'Tarix', v: pDate },
                      { k: 'Müqavilə kodu', v: pCode || '-' },
                      { k: 'Status', v: pStatus || '-' }
                    ]
                  }]);
                });
                cw.appendChild(pCard);
                return;
              }

              var nameTd = findTd(['col-user__name', 'col-name', 'ad']);
              var first = '';
              var serviceBadgesHtml = '';
              var primaryServiceName = isParentPay ? 'Valideyn ödənişləri' : 'Təhsil haqqı';
              var primaryServiceIcon = isParentPay ? 'fas fa-users' : 'fas fa-graduation-cap';
              var directHistoryUrl = '';
              if (nameTd) {
                var nameLink = nameTd.querySelector('a.student-history-btn, a.edit');
                if (nameLink) {
                  first = cleanF(nameLink);
                  var nlHref = nameLink.getAttribute('href') || '';
                  if (nlHref && nlHref !== '#' && nlHref.indexOf('javascript:') !== 0) {
                    directHistoryUrl = nlHref;
                  }
                } else {
                  var cloneTd = nameTd.cloneNode(true);
                  var holder = cloneTd.querySelector('.sub-contracts-data-holder');
                  if (holder && holder.parentNode) holder.parentNode.removeChild(holder);
                  var tBtn = cloneTd.querySelector('.toggle-sub-contracts-btn');
                  if (tBtn && tBtn.parentNode) tBtn.parentNode.removeChild(tBtn);
                  first = cleanF(cloneTd);
                }
                // Extract ONLY the <span class="badge"> icons (never copy the <a> student name link!)
                var badgeNodes = nameTd.querySelectorAll('span.badge');
                if (badgeNodes && badgeNodes.length) {
                  var bHtmlParts = [];
                  for (var bi = 0; bi < badgeNodes.length; bi++) {
                    bHtmlParts.push(badgeNodes[bi].outerHTML);
                  }
                  serviceBadgesHtml = bHtmlParts.join('');
                  var firstBadge = badgeNodes[0];
                  var bTitle = firstBadge.getAttribute('title') || firstBadge.getAttribute('data-bs-original-title') || '';
                  if (bTitle) {
                    primaryServiceName = bTitle.split('—')[0].split('-')[0].trim() || primaryServiceName;
                  }
                  var bIco = firstBadge.querySelector('i');
                  if (bIco && bIco.className) primaryServiceIcon = bIco.className;
                }
              }

              // Also check actionCol for a history button href (covers ParentPaymentsDatatable & StudentPaymentsDatatable!)
              if (!directHistoryUrl && actionCol) {
                var histAnchor = actionCol.querySelector('a.edit, a.history-btn, a[href*="/payments"], a[href*="/parent-history/"]');
                if (histAnchor) {
                  var haHref = histAnchor.getAttribute('href') || '';
                  if (haHref && haHref !== '#' && haHref.indexOf('javascript:') !== 0) {
                    directHistoryUrl = haHref;
                  }
                }
              }

              var code = findVal(['col-code', 'kod']) || '';
              var ctype = findVal(['contract_type', 'növü']) || (isParentPay ? '' : primaryServiceName);
              var surname = findVal(['col-user__surname', 'col-surname', 'soyad']) || '';
              var fatherName = findVal(['col-user__father_name', 'col-father_name', 'ata adı']) || '';
              var childrenCount = isParentPay ? findVal(['col-children_count', 'uşaq sayı', 'uşaq']) : '';
              var cls = isParentPay
                ? (childrenCount ? (childrenCount + ' uşaq') : '')
                : (findVal(['col-class', 'sinif']) || '-');
              var totalAmt = findVal(['col-total_amount', 'col-contract_amount', 'müqavilə məbləği', 'məbləğ']) || '0.00 AZN';
              var finalAmt = findVal(['col-final_amount', 'col-to_be_paid', 'ödəyəcəyi']) || totalAmt;
              var paidAmt = findVal(['col-payments_sum_amount', 'col-paid_amount', 'ödənilən', 'ödənilib', 'paid']) || '0.00 AZN';
              var debtAmt = findVal(['col-remaining_debt', 'col-total_debt', 'qalıq borc', 'qalıq', 'borc', 'debt']) || '0.00 AZN';
              var status = findVal(['col-status', 'status']) || '';
              var approval = findVal(['col-director_approval_status', 'təsdiq statusu', 'təsdiq']) || '';
              var fullName = [first, surname].filter(Boolean).join(' ') || code || 'Müqavilə';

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

              var openRowSheet = function() {
                var badges = (fatherName ? '<span class="ist-chip">' + escF(fatherName) + '</span>' : '')
                  + (cls && cls !== '-' ? '<span class="ist-chip cls">' + escF(cls) + '</span>' : '')
                  + (contractsList.length === 1 && ctype ? '<span class="ist-chip">' + escF(ctype) + '</span>' : '')
                  + (contractsList.length === 1 && status ? '<span class="ist-chip active">' + escF(status) + '</span>' : '');
                openFinanceSheet(fullName, badges, contractsList);
              };

              var extraCount = contractsList.length - 1;
              var card = document.createElement('div');
              card.className = 'ifi-card';
              card.innerHTML = '<div class="ifi-top">'
                +   '<div class="ifi-name" style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">'
                +     '<span class="' + (directHistoryUrl ? 'ifi-name-link js-open-history' : '') + '">' + escF(fullName) + '</span>'
                +     (serviceBadgesHtml ? '<span style="display:inline-flex;gap:4px;align-items:center;">' + serviceBadgesHtml + '</span>' : '')
                +     (extraCount > 0 ? '<span class="ifi-more-pill">+' + extraCount + ' xidmət</span>' : '')
                +   '</div>'
                +   (cls && cls !== '-' ? '<span class="ist-chip cls">' + escF(cls) + '</span>' : '')
                + '</div>'
                + '<div class="ifi-sub">'
                +   (fatherName ? '<span class="ist-chip">' + escF(fatherName) + '</span>' : '')
                +   (ctype ? '<span class="ist-chip">' + escF(ctype) + '</span>' : '')
                +   (status ? '<span class="ist-chip active">' + escF(status) + '</span>' : '')
                +   (approval ? '<span class="ist-chip">' + escF(approval) + '</span>' : '')
                + '</div>'
                + '<div class="ifi-amounts">'
                +   '<div class="ifi-amt-box"><div class="ifi-amt-k">Ödəyəcəyi</div><div class="ifi-amt-v">' + escF(finalAmt) + '</div></div>'
                +   '<div class="ifi-amt-box"><div class="ifi-amt-k">Ödənilib</div><div class="ifi-amt-v paid">' + escF(paidAmt) + '</div></div>'
                +   '<div class="ifi-amt-box"><div class="ifi-amt-k">Qalıq</div><div class="ifi-amt-v debt">' + escF(debtAmt) + '</div></div>'
                + '</div>'
                + (mode === 'payments'
                  ? ('<div class="ifi-card-foot">'
                    + (directHistoryUrl ? '<button type="button" class="ifi-foot-btn primary js-open-history"><i class="fas fa-history"></i><span>Ödəniş tarixçəsi</span></button>' : '')
                    + '<button type="button" class="ifi-foot-btn js-open-actions"><i class="fas fa-ellipsis-h"></i><span>Əməliyyatlar</span></button>'
                    + '</div>')
                  : '');

              var histTriggers = card.querySelectorAll('.js-open-history');
              for (var ht = 0; ht < histTriggers.length; ht++) {
                histTriggers[ht].addEventListener('click', function(ev) {
                  ev.preventDefault();
                  ev.stopPropagation();
                  if (directHistoryUrl) {
                    openPaymentsModalByUrl(directHistoryUrl, fullName);
                  } else {
                    openRowSheet();
                  }
                });
              }
              var actTrigger = card.querySelector('.js-open-actions');
              if (actTrigger) {
                actTrigger.addEventListener('click', function(ev) {
                  ev.preventDefault();
                  ev.stopPropagation();
                  openRowSheet();
                });
              }

              card.addEventListener('click', function() {
                openRowSheet();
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
        return render;
      };

      if (invTable && !window.__idrakInvoicesBound) {
        window.__idrakInvoicesBound = true;
        bindDatatableCards(invTable, 'idrak-invoices-cards-list', 'invoices');

        if (window.jQuery) {
          window.jQuery(document).off('click.idrakHistoryBtn').on('click.idrakHistoryBtn', '.history-btn', function(e) {
            e.preventDefault();
            e.stopPropagation();
            var href = window.jQuery(this).attr('href');
            if (href && href !== '#' && href.indexOf('javascript:') !== 0) {
              openPaymentsModalByUrl(href, '');
              return;
            }
            var id = window.jQuery(this).attr('data-id') || window.jQuery(this).attr('data-contract-id');
            if (id) {
              openPaymentsModalForInvoice(id);
            }
          });
        }
      }
      if (payTables.length > 0 && !window.__idrakPaymentsBound) {
        window.__idrakPaymentsBound = true;
        // Shorten #paymentTabs button labels cleanly so 3-column mobile segmented bar never collides
        var tabLabelMap = {
          'student-tab': '<i class="fas fa-user-graduate"></i><span>Şagirdlər</span>',
          'parent-tab': '<i class="fas fa-users"></i><span>Valideynlər</span>',
          'pending-tab': '<i class="fas fa-clock"></i><span>Gözləyən</span>'
        };
        for (var tId in tabLabelMap) {
          var tBtnEl = document.getElementById(tId);
          if (tBtnEl) tBtnEl.innerHTML = tabLabelMap[tId];
        }

        var renderers = [];
        for (var pt = 0; pt < payTables.length; pt++) {
          var rFn = bindDatatableCards(payTables[pt], 'idrak-pay-cards-' + payTables[pt].id, 'payments');
          if (typeof rFn === 'function') renderers.push(rFn);
        }

        // Re-render cards cleanly whenever user switches between Student / Parent / Pending tabs
        var paymentTabsEl = document.getElementById('paymentTabs');
        if (paymentTabsEl) {
          var reRenderAll = function() {
            setTimeout(function() {
              for (var ri = 0; ri < renderers.length; ri++) {
                try { renderers[ri](); } catch (re) {}
              }
            }, 180);
          };
          paymentTabsEl.addEventListener('shown.bs.tab', reRenderAll);
          paymentTabsEl.addEventListener('click', reRenderAll);
        }
      }
    }
  } catch (fe) {}
`;
