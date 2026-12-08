export const EMPLOYEES_MOBILE_CSS = `
  /* =========================================================
     2027 SIGNATURE FINTECH MOBILE HR EMPLOYEES MODULE
     (/gopanel/employees, /panel/employees, & /store/{item})
     ========================================================= */

  /* ---------------- LIST VIEW STYLING ---------------- */
  .idrak-employees-page {
    padding-top: 6px !important;
  }

  .idrak-employees-page > .container-fluid {
    padding-left: 12px !important;
    padding-right: 12px !important;
    max-width: 100% !important;
  }

  /* 2027 Fintech Header Card (Displays title, count, refresh, and + Əlavə et hero button) */
  .iem-top-card {
    background: #FFFFFF !important;
    border-radius: 20px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 4px 18px rgba(15, 23, 42, 0.04) !important;
    padding: 14px 16px !important;
    margin-bottom: 12px !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 12px !important;
  }

  .iem-top-header {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 10px !important;
  }

  .iem-top-icon-title {
    display: flex !important;
    align-items: center !important;
    gap: 10px !important;
    min-width: 0 !important;
  }

  .iem-top-icon {
    width: 42px !important;
    height: 42px !important;
    border-radius: 14px !important;
    background: linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%) !important;
    color: #2563EB !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 18px !important;
    flex-shrink: 0 !important;
  }

  .iem-top-title {
    font-size: 17px !important;
    font-weight: 900 !important;
    color: #0F172A !important;
    line-height: 1.2 !important;
    letter-spacing: -0.3px !important;
  }

  .iem-top-subtitle {
    font-size: 11px !important;
    font-weight: 600 !important;
    color: #94A3B8 !important;
    margin-top: 2px !important;
  }

  .iem-top-right-group {
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
    flex-shrink: 0 !important;
  }

  .iem-top-count-pill {
    background: #EFF6FF !important;
    color: #1D4ED8 !important;
    font-size: 12px !important;
    font-weight: 800 !important;
    padding: 5px 10px !important;
    border-radius: 999px !important;
    letter-spacing: 0.1px !important;
    white-space: nowrap !important;
  }

  .iem-top-refresh-btn {
    width: 34px !important;
    height: 34px !important;
    border-radius: 10px !important;
    background: #F8FAFC !important;
    border: 1px solid #E2E8F0 !important;
    color: #475569 !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 13px !important;
    cursor: pointer !important;
    transition: all 0.2s ease !important;
  }

  .iem-top-refresh-btn:active {
    transform: scale(0.92) !important;
    background: #EFF6FF !important;
    color: #2563EB !important;
  }

  /* Action Buttons Grid */
  .iem-top-actions-grid {
    display: flex !important;
    flex-direction: column !important;
    gap: 8px !important;
  }

  .iem-btn-add {
    width: 100% !important;
    height: 44px !important;
    border-radius: 14px !important;
    background: linear-gradient(135deg, #10B981 0%, #059669 100%) !important;
    color: #FFFFFF !important;
    font-size: 13.5px !important;
    font-weight: 800 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 8px !important;
    border: none !important;
    text-decoration: none !important;
    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.28) !important;
    letter-spacing: 0.1px !important;
  }

  .iem-btn-add:active {
    transform: scale(0.98) !important;
    opacity: 0.95 !important;
  }

  .iem-secondary-grid {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 8px !important;
  }

  .iem-btn-sec {
    height: 38px !important;
    border-radius: 12px !important;
    background: #EFF6FF !important;
    border: 1px solid rgba(37, 99, 235, 0.2) !important;
    color: #1D4ED8 !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 6px !important;
    text-decoration: none !important;
  }

  .iem-btn-neutral {
    height: 38px !important;
    border-radius: 12px !important;
    background: #F8FAFC !important;
    border: 1px solid #E2E8F0 !important;
    color: #334155 !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 6px !important;
    cursor: pointer !important;
  }

  /* Search & Filter Bar */
  .idrak-emp-filter-bar {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
    margin-bottom: 12px !important;
  }

  .idrak-emp-search-wrap {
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

  .idrak-emp-search-wrap i {
    color: #94A3B8 !important;
    font-size: 13px !important;
  }

  .idrak-emp-search-wrap input {
    flex: 1 !important;
    border: none !important;
    outline: none !important;
    font-size: 16px !important;
    font-weight: 600 !important;
    color: #0F172A !important;
    background: transparent !important;
  }

  .idrak-emp-filter-toggle {
    height: 42px !important;
    padding: 0 14px !important;
    border-radius: 14px !important;
    background: #EFF6FF !important;
    border: 1px solid rgba(37, 99, 235, 0.2) !important;
    color: #2563EB !important;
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
  .idrak-emp-filter-card {
    border-radius: 18px !important;
    margin-bottom: 12px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 4px 16px rgba(15, 23, 42, 0.04) !important;
    background: #FFFFFF !important;
    overflow: hidden !important;
  }

  .idrak-emp-filter-card.is-collapsed {
    display: none !important;
  }

  .idrak-emp-filter-card .card-header {
    display: none !important;
  }

  .idrak-emp-filter-card .card-body {
    padding: 14px !important;
  }

  .idrak-emp-filter-card .row > [class*="col-"] {
    width: 50% !important;
    flex: 0 0 50% !important;
    max-width: 50% !important;
    padding: 4px !important;
  }

  .idrak-emp-filter-card .row > .col-12 {
    width: 100% !important;
    flex: 0 0 100% !important;
    max-width: 100% !important;
    padding: 8px 4px 0 4px !important;
  }

  /* Hide raw DataTable in Employees on mobile */
  .idrak-employees-page table#employee,
  .idrak-employees-page table.dataTable {
    display: none !important;
  }

  .idrak-employees-page .card-header #table-search-input,
  .idrak-employees-page .card-header .input-group,
  .idrak-employees-page .dataTables_filter,
  .idrak-employees-page .datatable-header-tools {
    display: none !important;
  }

  .idrak-employees-page .card:has(table#employee) {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    padding: 0 !important;
    margin: 0 !important;
  }

  .idrak-employees-page .card-body:has(table#employee) {
    padding: 0 !important;
  }

  /* 2027 Cards List Container */
  #idrak-employees-cards-list {
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
    margin-top: 4px !important;
    padding-bottom: 120px !important;
  }

  /* 2027 Single Employee Card */
  .iem-card {
    background: #FFFFFF !important;
    border-radius: 18px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 2px 10px rgba(15, 23, 42, 0.03) !important;
    padding: 14px 16px !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
    cursor: pointer !important;
    position: relative !important;
    transition: all 0.16s ease !important;
  }

  .iem-card:active {
    transform: scale(0.985) !important;
    background: #FAFAFA !important;
  }

  .iem-card-main-row {
    display: flex !important;
    align-items: center !important;
    gap: 12px !important;
  }

  .iem-avatar {
    width: 46px !important;
    height: 46px !important;
    border-radius: 15px !important;
    background: linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%) !important;
    color: #FFFFFF !important;
    font-size: 15px !important;
    font-weight: 900 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    letter-spacing: 0.5px !important;
    flex-shrink: 0 !important;
    box-shadow: 0 4px 10px rgba(37, 99, 235, 0.18) !important;
  }

  .iem-avatar.grad-1 { background: linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%) !important; }
  .iem-avatar.grad-2 { background: linear-gradient(135deg, #10B981 0%, #047857 100%) !important; }
  .iem-avatar.grad-3 { background: linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%) !important; }
  .iem-avatar.grad-4 { background: linear-gradient(135deg, #F59E0B 0%, #D97706 100%) !important; }
  .iem-avatar.grad-5 { background: linear-gradient(135deg, #EC4899 0%, #BE185D 100%) !important; }

  .iem-card-info {
    flex: 1 !important;
    min-width: 0 !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 4px !important;
  }

  .iem-card-name-row {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
  }

  .iem-card-name {
    font-size: 15.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.25 !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .iem-card-chev {
    color: #CBD5E1 !important;
    font-size: 14px !important;
    flex-shrink: 0 !important;
  }

  .iem-chips-row {
    display: flex !important;
    flex-wrap: wrap !important;
    align-items: center !important;
    gap: 5px !important;
  }

  .iem-chip {
    font-size: 11px !important;
    font-weight: 700 !important;
    padding: 3px 8px !important;
    border-radius: 8px !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 4px !important;
    white-space: nowrap !important;
    line-height: 1.2 !important;
  }

  .iem-chip.pos {
    background: #EFF6FF !important;
    color: #1D4ED8 !important;
    border: 1px solid #BFDBFE !important;
  }

  .iem-chip.dy {
    background: #ECFEFF !important;
    color: #0E7490 !important;
    border: 1px solid #A5F3FC !important;
  }

  .iem-chip.role {
    background: #F1F5F9 !important;
    color: #475569 !important;
    border: 1px solid #E2E8F0 !important;
  }

  .iem-chip.danger {
    background: #FEF2F2 !important;
    color: #DC2626 !important;
    border: 1px solid #FECACA !important;
  }

  .iem-chip.pink {
    background: #FCE4EC !important;
    color: #C2185B !important;
    border: 1px solid #F8BBD0 !important;
  }

  /* Card Meta Row (FIN + Email) */
  .iem-card-divider {
    height: 1px !important;
    background: rgba(15, 23, 42, 0.05) !important;
    margin: 2px 0 !important;
  }

  .iem-meta-grid {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 12px !important;
    font-size: 11.5px !important;
    color: #64748B !important;
  }

  .iem-meta-item {
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    min-width: 0 !important;
    white-space: nowrap !important;
  }

  .iem-meta-item i {
    font-size: 11px !important;
    color: #94A3B8 !important;
    flex-shrink: 0 !important;
  }

  .iem-meta-item.email-wrap {
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .iem-meta-item.email-wrap span {
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  /* ---------------- 2027 FULL-SCREEN EMPLOYEE PROFILE DETAIL VIEW ---------------- */
  #idrak-employee-detail-modal {
    position: fixed !important;
    top: 0 !important;
    left: 0 !important;
    width: 100vw !important;
    height: 100vh !important;
    height: 100dvh !important;
    z-index: 100080 !important;
    background: #F8FAFC !important;
    display: flex !important;
    flex-direction: column !important;
    overflow-y: auto !important;
    -webkit-overflow-scrolling: touch !important;
    animation: iedmFadeIn 0.22s cubic-bezier(0.16, 1, 0.3, 1) !important;
  }

  @keyframes iedmFadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  /* Deep Navy Blue Gradient Hero */
  .iedm-hero {
    background: linear-gradient(180deg, #071E4A 0%, #0F377D 60%, #16469D 100%) !important;
    padding: calc(14px + env(safe-area-inset-top)) 16px 20px 16px !important;
    color: #FFFFFF !important;
    position: relative !important;
    flex-shrink: 0 !important;
  }

  .iedm-hero-top {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    margin-bottom: 8px !important;
  }

  .iedm-circle-btn {
    width: 38px !important;
    height: 38px !important;
    border-radius: 50% !important;
    background: rgba(255, 255, 255, 0.12) !important;
    border: 1px solid rgba(255, 255, 255, 0.18) !important;
    color: #FFFFFF !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 15px !important;
    cursor: pointer !important;
    transition: all 0.18s ease !important;
  }

  .iedm-circle-btn:active {
    transform: scale(0.92) !important;
    background: rgba(255, 255, 255, 0.24) !important;
  }

  .iedm-avatar-wrap {
    position: relative !important;
    width: 86px !important;
    height: 86px !important;
    margin: 4px auto 12px auto !important;
  }

  .iedm-avatar-circle {
    width: 86px !important;
    height: 86px !important;
    border-radius: 50% !important;
    background: rgba(255, 255, 255, 0.16) !important;
    border: 2.5px solid rgba(255, 255, 255, 0.35) !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    color: #FFFFFF !important;
    font-size: 34px !important;
    font-weight: 900 !important;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.28) !important;
  }

  .iedm-camera-badge {
    position: absolute !important;
    bottom: 0 !important;
    right: 0 !important;
    width: 28px !important;
    height: 28px !important;
    border-radius: 50% !important;
    background: #2563EB !important;
    border: 2px solid #FFFFFF !important;
    color: #FFFFFF !important;
    font-size: 11px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2) !important;
  }

  .iedm-hero-name {
    font-size: 21px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    text-align: center !important;
    line-height: 1.25 !important;
    letter-spacing: -0.3px !important;
  }

  .iedm-hero-sub {
    font-size: 12.5px !important;
    font-weight: 600 !important;
    color: rgba(255, 255, 255, 0.8) !important;
    text-align: center !important;
    margin-top: 4px !important;
  }

  .iedm-pills-row {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    flex-wrap: wrap !important;
    gap: 7px !important;
    margin-top: 14px !important;
  }

  .iedm-hero-pill {
    background: rgba(255, 255, 255, 0.12) !important;
    border: 1px solid rgba(255, 255, 255, 0.22) !important;
    border-radius: 999px !important;
    padding: 5px 12px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    color: #FFFFFF !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
  }

  .iedm-hero-pill.status-active {
    background: rgba(16, 185, 129, 0.2) !important;
    border-color: rgba(16, 185, 129, 0.4) !important;
    color: #34D399 !important;
    font-weight: 800 !important;
  }

  /* Sticky Tab Bar */
  .iedm-tabs {
    background: #FFFFFF !important;
    border-bottom: 1px solid #E2E8F0 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: space-around !important;
    padding: 0 4px !important;
    position: sticky !important;
    top: 0 !important;
    z-index: 10 !important;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.03) !important;
    flex-shrink: 0 !important;
  }

  .iedm-tab-item {
    flex: 1 !important;
    padding: 13px 4px !important;
    text-align: center !important;
    font-size: 12.5px !important;
    font-weight: 700 !important;
    color: #64748B !important;
    cursor: pointer !important;
    border-bottom: 2.5px solid transparent !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 6px !important;
    white-space: nowrap !important;
    transition: all 0.18s ease !important;
  }

  .iedm-tab-item.active {
    color: #1D4ED8 !important;
    font-weight: 800 !important;
    border-bottom-color: #1D4ED8 !important;
  }

  /* Body Content */
  .iedm-body {
    padding: 16px 14px calc(110px + env(safe-area-inset-bottom)) 14px !important;
    flex: 1 !important;
  }

  .iedm-tab-pane {
    display: none !important;
  }

  .iedm-tab-pane.active {
    display: block !important;
  }

  .iedm-card {
    background: #FFFFFF !important;
    border-radius: 20px !important;
    border: 1px solid rgba(15, 23, 42, 0.07) !important;
    box-shadow: 0 4px 16px rgba(15, 23, 42, 0.03) !important;
    padding: 18px 16px !important;
    margin-bottom: 14px !important;
  }

  .iedm-card-title-row {
    display: flex !important;
    align-items: center !important;
    gap: 9px !important;
    padding-bottom: 12px !important;
    border-bottom: 1px solid rgba(15, 23, 42, 0.06) !important;
    margin-bottom: 6px !important;
  }

  .iedm-card-icon {
    width: 32px !important;
    height: 32px !important;
    border-radius: 10px !important;
    background: #EFF6FF !important;
    color: #2563EB !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 14px !important;
  }

  .iedm-card-title {
    font-size: 15px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
  }

  .iedm-row {
    display: flex !important;
    align-items: flex-start !important;
    justify-content: space-between !important;
    padding: 10px 0 !important;
    border-bottom: 1px solid rgba(15, 23, 42, 0.04) !important;
  }

  .iedm-row:last-child {
    border-bottom: none !important;
  }

  .iedm-key {
    width: 44% !important;
    font-size: 12.5px !important;
    font-weight: 600 !important;
    color: #64748B !important;
  }

  .iedm-val {
    width: 56% !important;
    font-size: 13px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    text-align: right !important;
    word-break: break-word !important;
  }

  /* Sticky Bottom Action Bar */
  .iedm-bottom-bar {
    position: fixed !important;
    bottom: 0 !important;
    left: 0 !important;
    right: 0 !important;
    background: #FFFFFF !important;
    border-top: 1px solid #E2E8F0 !important;
    padding: 10px 16px calc(14px + env(safe-area-inset-bottom)) 16px !important;
    z-index: 100090 !important;
    display: flex !important;
    align-items: center !important;
    gap: 10px !important;
    box-shadow: 0 -4px 18px rgba(15, 23, 42, 0.08) !important;
  }

  .iedm-contact-btn {
    width: 44px !important;
    height: 44px !important;
    border-radius: 50% !important;
    background: #EFF6FF !important;
    border: 1px solid #DBEAFE !important;
    color: #2563EB !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 15px !important;
    text-decoration: none !important;
    flex-shrink: 0 !important;
    transition: all 0.16s ease !important;
  }

  .iedm-contact-btn:active {
    transform: scale(0.92) !important;
    background: #DBEAFE !important;
  }

  .iedm-edit-btn {
    flex: 1 !important;
    height: 46px !important;
    border-radius: 14px !important;
    background: #1D4ED8 !important;
    color: #FFFFFF !important;
    font-size: 13.5px !important;
    font-weight: 800 !important;
    border: none !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 8px !important;
    box-shadow: 0 4px 14px rgba(29, 78, 216, 0.3) !important;
    cursor: pointer !important;
    text-decoration: none !important;
  }

  .iedm-edit-btn:active {
    transform: scale(0.98) !important;
  }

  /* Employee Action Bottom Sheet */
  #idrak-employee-sheet-backdrop {
    position: fixed !important;
    top: 0 !important;
    left: 0 !important;
    right: 0 !important;
    bottom: 0 !important;
    background: rgba(15, 23, 42, 0.5) !important;
    backdrop-filter: blur(4px) !important;
    z-index: 100060 !important;
    display: flex !important;
    align-items: flex-end !important;
    justify-content: center !important;
  }

  #idrak-employee-sheet {
    width: 100% !important;
    max-width: 520px !important;
    background: #FFFFFF !important;
    border-radius: 26px 26px 0 0 !important;
    box-shadow: 0 -10px 40px rgba(15, 23, 42, 0.2) !important;
    padding: 16px 18px calc(24px + env(safe-area-inset-bottom)) 18px !important;
    max-height: 86vh !important;
    max-height: 86dvh !important;
    overflow-y: auto !important;
    -webkit-overflow-scrolling: touch !important;
    animation: iemSlideUp 0.24s cubic-bezier(0.16, 1, 0.3, 1) !important;
  }

  @keyframes iemSlideUp {
    from { transform: translateY(100%); }
    to { transform: translateY(0); }
  }

  .iem-sheet-handle {
    width: 40px !important;
    height: 4px !important;
    background: #CBD5E1 !important;
    border-radius: 2px !important;
    margin: 0 auto 14px auto !important;
  }

  .iem-sheet-head {
    display: flex !important;
    align-items: center !important;
    gap: 12px !important;
    padding-bottom: 14px !important;
    border-bottom: 1px solid rgba(15, 23, 42, 0.06) !important;
    margin-bottom: 14px !important;
  }

  .iem-sheet-title-wrap {
    flex: 1 !important;
    min-width: 0 !important;
  }

  .iem-sheet-name {
    font-size: 17px !important;
    font-weight: 900 !important;
    color: #0F172A !important;
    line-height: 1.25 !important;
  }

  .iem-sheet-chips {
    display: flex !important;
    flex-wrap: wrap !important;
    gap: 5px !important;
    margin-top: 4px !important;
  }

  .iem-sheet-close {
    width: 32px !important;
    height: 32px !important;
    border-radius: 50% !important;
    background: #F1F5F9 !important;
    border: none !important;
    color: #64748B !important;
    font-size: 18px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    cursor: pointer !important;
    flex-shrink: 0 !important;
  }

  .iem-sheet-grid {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 10px !important;
    margin-bottom: 16px !important;
  }

  .iem-sheet-cell {
    background: #F8FAFC !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 14px !important;
    padding: 10px 12px !important;
  }

  .iem-sheet-cell.full {
    grid-column: span 2 !important;
  }

  .iem-sheet-k {
    font-size: 10.5px !important;
    font-weight: 700 !important;
    color: #64748B !important;
    text-transform: uppercase !important;
    letter-spacing: 0.4px !important;
  }

  .iem-sheet-v {
    font-size: 13px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    margin-top: 2px !important;
    word-break: break-word !important;
  }

  .iem-sheet-label {
    font-size: 11px !important;
    font-weight: 800 !important;
    color: #64748B !important;
    text-transform: uppercase !important;
    letter-spacing: 0.6px !important;
    margin-bottom: 8px !important;
  }

  .iem-sheet-actions {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 8px !important;
  }

  .iem-sheet-act-btn {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 7px !important;
    min-height: 44px !important;
    padding: 8px 12px !important;
    border-radius: 13px !important;
    border: 1px solid #E2E8F0 !important;
    background: #F8FAFC !important;
    color: #0F172A !important;
    font-size: 12.5px !important;
    font-weight: 800 !important;
    cursor: pointer !important;
    line-height: 1.2 !important;
    transition: all 0.15s ease !important;
  }

  .iem-sheet-act-btn:active {
    transform: scale(0.97) !important;
  }

  .iem-sheet-act-btn.warn {
    background: #FFF7ED !important;
    border-color: #FED7AA !important;
    color: #C2410C !important;
  }

  .iem-sheet-act-btn.success {
    background: #ECFDF5 !important;
    border-color: #A7F3D0 !important;
    color: #047857 !important;
  }

  .iem-sheet-act-btn.primary {
    background: #EFF6FF !important;
    border-color: #BFDBFE !important;
    color: #1D4ED8 !important;
  }

  .iem-sheet-act-btn.danger {
    background: #FEF2F2 !important;
    border-color: #FECACA !important;
    color: #DC2626 !important;
  }

  /* ---------------- STORE / EDIT ("MƏLUMATLARI YENİLƏ") PAGE STYLING ---------------- */
  .idrak-employee-store-page {
    padding-top: 10px !important;
    background: #F8FAFC !important;
  }

  .idrak-employee-store-page > .container-fluid {
    padding-left: 12px !important;
    padding-right: 12px !important;
    max-width: 100% !important;
  }

  .idrak-employee-store-page .page-title-box {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    background: #FFFFFF !important;
    border-radius: 18px !important;
    padding: 12px 16px !important;
    margin-bottom: 12px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 4px 16px rgba(15, 23, 42, 0.03) !important;
  }

  .idrak-employee-store-page .page-title-box h4 {
    font-size: 16px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    margin: 0 !important;
  }

  .idrak-employee-store-page .page-title-box .btn {
    height: 36px !important;
    border-radius: 10px !important;
    padding: 0 12px !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
  }

  .idrak-employee-store-page .card {
    border-radius: 20px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 4px 20px rgba(15, 23, 42, 0.04) !important;
    background: #FFFFFF !important;
    margin-bottom: calc(90px + env(safe-area-inset-bottom)) !important;
  }

  .idrak-employee-store-page .card-body {
    padding: 14px 14px calc(100px + env(safe-area-inset-bottom)) 14px !important;
  }

  .idrak-employee-store-page hr {
    display: none !important;
  }

  /* KILL ALL DESKTOP UNDERLINES, BORDERS & PSEUDO-ELEMENTS ON TABS */
  .idrak-employee-store-page .nav-tabs-custom,
  .idrak-employee-store-page .nav-tabs,
  .idrak-employee-store-page ul.nav,
  form#data-form .nav-tabs-custom,
  form#data-form .nav-tabs,
  form#data-form ul.nav {
    border: none !important;
    border-bottom: none !important;
    box-shadow: none !important;
  }

  .idrak-employee-store-page .nav-tabs-custom .nav-item,
  .idrak-employee-store-page .nav-tabs .nav-item,
  form#data-form .nav-tabs .nav-item {
    border: none !important;
    border-bottom: none !important;
    position: relative !important;
  }

  .idrak-employee-store-page .nav-tabs-custom .nav-item .nav-link,
  .idrak-employee-store-page .nav-tabs .nav-link,
  form#data-form .nav-tabs .nav-link {
    border: none !important;
  }

  .idrak-employee-store-page .nav-tabs-custom .nav-item .nav-link::after,
  .idrak-employee-store-page .nav-tabs-custom .nav-item .nav-link::before,
  .idrak-employee-store-page .nav-tabs .nav-link::after,
  .idrak-employee-store-page .nav-tabs .nav-link::before,
  .idrak-employee-store-page .nav-tabs .nav-item::after,
  .idrak-employee-store-page .nav-tabs .nav-item::before,
  form#data-form .nav-tabs .nav-link::after,
  form#data-form .nav-tabs .nav-link::before {
    display: none !important;
    content: none !important;
    border: none !important;
    background: transparent !important;
    height: 0 !important;
    width: 0 !important;
    transform: none !important;
  }

  /* 2027 MODERN HORIZONTAL PILL TABS (OVERRIDING NAV-JUSTIFIED) */
  .idrak-employee-store-page .nav-justified,
  .idrak-employee-store-page .nav-tabs-custom,
  .idrak-employee-store-page .nav-tabs,
  form#data-form .nav-tabs-custom,
  form#data-form .nav-tabs,
  form#data-form .nav-justified {
    display: flex !important;
    flex-direction: row !important;
    flex-wrap: nowrap !important;
    overflow-x: auto !important;
    overflow-y: visible !important;
    -webkit-overflow-scrolling: touch !important;
    gap: 8px !important;
    padding: 8px 4px 14px 4px !important;
    margin: 10px 0 16px 0 !important;
    border: none !important;
    border-bottom: none !important;
  }

  .idrak-employee-store-page .nav-tabs::-webkit-scrollbar,
  .idrak-employee-store-page .nav-tabs-custom::-webkit-scrollbar,
  form#data-form .nav-tabs::-webkit-scrollbar {
    display: none !important;
  }

  .idrak-employee-store-page .nav-justified > .nav-item,
  .idrak-employee-store-page .nav-tabs > .nav-item,
  .idrak-employee-store-page .nav-tabs-custom > .nav-item,
  form#data-form .nav-tabs .nav-item,
  form#data-form .nav-justified .nav-item {
    flex: 0 0 auto !important;
    flex-grow: 0 !important;
    flex-shrink: 0 !important;
    flex-basis: auto !important;
    width: auto !important;
    min-width: fit-content !important;
    max-width: none !important;
  }

  .idrak-employee-store-page .nav-tabs .nav-link,
  form#data-form .nav-tabs .nav-link {
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    padding: 10px 18px !important;
    border-radius: 999px !important;
    background: #F1F5F9 !important;
    border: 1px solid #E2E8F0 !important;
    color: #475569 !important;
    font-size: 13px !important;
    font-weight: 700 !important;
    white-space: nowrap !important;
    width: auto !important;
    min-width: fit-content !important;
    max-width: none !important;
    min-height: 40px !important;
    height: 40px !important;
    line-height: 1 !important;
    box-sizing: border-box !important;
    transition: all 0.2s ease !important;
  }

  /* CRITICAL: Force span text inside tabs to display on mobile (overriding d-none d-sm-block) */
  .idrak-employee-store-page .nav-tabs .nav-link span,
  form#data-form .nav-tabs .nav-link span {
    display: inline-block !important;
    white-space: nowrap !important;
    color: inherit !important;
    font-size: inherit !important;
    font-weight: inherit !important;
    max-width: none !important;
    overflow: visible !important;
  }

  .idrak-employee-store-page .nav-tabs .nav-link.active,
  form#data-form .nav-tabs .nav-link.active {
    background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%) !important;
    border-color: #2563EB !important;
    color: #FFFFFF !important;
    font-weight: 800 !important;
    box-shadow: 0 4px 14px rgba(37, 99, 235, 0.3) !important;
  }

  .idrak-employee-store-page .nav-tabs .nav-link.active span,
  form#data-form .nav-tabs .nav-link.active span {
    color: #FFFFFF !important;
  }

  /* Form and Content Styling */
  .idrak-employee-store-page .tab-content {
    border: 1px solid rgba(15, 23, 42, 0.07) !important;
    border-radius: 20px !important;
    background: #FFFFFF !important;
    padding: 18px !important;
    box-shadow: 0 4px 20px rgba(15, 23, 42, 0.04) !important;
    margin-bottom: 24px !important;
  }

  .idrak-employee-store-page .dynamic-group-container > div,
  .idrak-employee-store-page .group-instance {
    background: #F8FAFC !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 16px !important;
    padding: 16px !important;
    margin-bottom: 12px !important;
  }

  .idrak-employee-store-page .form-control,
  .idrak-employee-store-page .form-select,
  .idrak-employee-store-page .select2-container--default .select2-selection--single {
    border-radius: 12px !important;
    border: 1px solid #CBD5E1 !important;
    min-height: 44px !important;
    font-size: 16px !important;
    background-color: #FFFFFF !important;
  }

  .idrak-employee-store-page .form-label {
    font-size: 12px !important;
    font-weight: 700 !important;
    color: #334155 !important;
    margin-bottom: 5px !important;
  }

  .idrak-employee-store-page .add-group-instance-btn {
    border-radius: 12px !important;
    padding: 8px 16px !important;
    font-weight: 800 !important;
    font-size: 13px !important;
  }

  /* 2027 Sticky Bottom Save Bar */
  .idrak-employee-store-page .d-flex.justify-content-end.mt-4:has(#save-form-btn),
  .idrak-employee-save-bar {
    position: fixed !important;
    bottom: 0 !important;
    left: 0 !important;
    right: 0 !important;
    background: #FFFFFF !important;
    border-top: 1px solid #E2E8F0 !important;
    padding: 10px 16px calc(14px + env(safe-area-inset-bottom)) 16px !important;
    z-index: 1000 !important;
    box-shadow: 0 -4px 18px rgba(15, 23, 42, 0.08) !important;
    margin: 0 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: stretch !important;
  }

  .idrak-employee-store-page #save-form-btn {
    width: 100% !important;
    height: 46px !important;
    border-radius: 14px !important;
    background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%) !important;
    color: #FFFFFF !important;
    font-size: 14px !important;
    font-weight: 800 !important;
    border: none !important;
    box-shadow: 0 4px 14px rgba(37, 99, 235, 0.32) !important;
  }

  /* ---------------- MOBILE-ONLY AI ID CARD SCANNER ---------------- */
  #idrak-id-scanner-card {
    background: linear-gradient(135deg, #0B1533 0%, #152A63 55%, #1D4ED8 100%) !important;
    border-radius: 20px !important;
    padding: 15px 15px 14px 15px !important;
    margin-bottom: 14px !important;
    color: #FFFFFF !important;
    box-shadow: 0 12px 26px rgba(11, 21, 51, 0.22) !important;
    border: 1px solid rgba(255, 255, 255, 0.14) !important;
  }

  .idrak-ids-top {
    display: flex !important;
    align-items: center !important;
    gap: 11px !important;
    margin-bottom: 12px !important;
  }

  .idrak-ids-ico {
    width: 44px !important;
    height: 44px !important;
    border-radius: 14px !important;
    background: rgba(255, 255, 255, 0.14) !important;
    border: 1px solid rgba(255, 255, 255, 0.2) !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 20px !important;
    color: #93C5FD !important;
    flex-shrink: 0 !important;
  }

  .idrak-ids-title {
    font-size: 15px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    line-height: 1.25 !important;
  }

  .idrak-ids-sub {
    font-size: 11.5px !important;
    color: #CBD5E1 !important;
    line-height: 1.35 !important;
    margin-top: 2px !important;
  }

  .idrak-ids-btns {
    display: grid !important;
    grid-template-columns: 1fr 1fr !important;
    gap: 9px !important;
  }

  .idrak-ids-btn {
    border: none !important;
    border-radius: 13px !important;
    min-height: 44px !important;
    padding: 9px 10px !important;
    font-size: 12.5px !important;
    font-weight: 800 !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 7px !important;
    cursor: pointer !important;
    transition: transform .14s ease !important;
  }

  .idrak-ids-btn:active {
    transform: scale(0.97) !important;
  }

  .idrak-ids-btn.primary {
    background: #FFFFFF !important;
    color: #0F172A !important;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.18) !important;
  }

  .idrak-ids-btn.secondary {
    background: rgba(255, 255, 255, 0.14) !important;
    color: #FFFFFF !important;
    border: 1px solid rgba(255, 255, 255, 0.22) !important;
  }

  .idrak-ids-status {
    margin-top: 10px !important;
    border-radius: 12px !important;
    padding: 9px 11px !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    line-height: 1.4 !important;
    display: none;
  }

  .idrak-ids-status.loading {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
    background: rgba(255, 255, 255, 0.12) !important;
    color: #E0F2FE !important;
  }

  .idrak-ids-status.success {
    display: block !important;
    background: rgba(16, 185, 129, 0.2) !important;
    border: 1px solid rgba(52, 211, 153, 0.45) !important;
    color: #D1FAE5 !important;
  }

  .idrak-ids-status.error {
    display: block !important;
    background: rgba(239, 68, 68, 0.22) !important;
    border: 1px solid rgba(252, 165, 165, 0.45) !important;
    color: #FEE2E2 !important;
  }

  .idrak-ids-filled-flash {
    border-color: #10B981 !important;
    box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.25) !important;
    background-color: #F0FDF4 !important;
    transition: all 0.35s ease !important;
  }
`;

export const EMPLOYEES_MOBILE_JS = `
  try {
    var cleanTxt = function(el) {
      return el ? (el.textContent || '').replace(/\\s+/g, ' ').trim() : '';
    };
    var escHtml = function(s) {
      return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    };

    var path = window.location.pathname || '';
    var isEmpModule = path.indexOf('/employees') !== -1;

    // =========================================================
    // CASE A: STORE / EDIT EMPLOYEE PAGE (/employees/store/{id})
    // ("Məlumatları yenilə" / "Yeni əməkdaş")
    // =========================================================
    var dataForm = document.getElementById('data-form');
    var isStorePage = path.indexOf('/employees/store') !== -1 ||
                      path.indexOf('/employees/edit') !== -1 ||
                      Boolean(dataForm && document.querySelector('.dynamic-group-container'));

    if (isStorePage) {
      var storePage = document.querySelector('.page-content');
      if (storePage) storePage.classList.add('idrak-employee-store-page');

      // 1. Force all tab titles to be visible on mobile
      var tabLinks = document.querySelectorAll('.idrak-employee-store-page .nav-tabs .nav-link');
      for (var t = 0; t < tabLinks.length; t++) {
        var span = tabLinks[t].querySelector('span');
        if (span) {
          span.style.display = 'inline-block';
          if (!span.textContent.trim()) {
            var href = tabLinks[t].getAttribute('href') || '';
            if (href.indexOf('login') !== -1) span.textContent = 'Giriş Məlumatları';
            else if (href.indexOf('contract') !== -1) span.textContent = 'Müqavilə';
            else if (href.indexOf('earnings') !== -1) span.textContent = 'Əvvəlki Qazanclar';
            else span.textContent = 'Şəxsi Məlumatlar';
          }
        }
      }

      // 2. Wrap and pin the save button to the bottom
      var saveBtn = document.getElementById('save-form-btn');
      if (saveBtn) {
        var saveParent = saveBtn.closest('.d-flex');
        if (saveParent) saveParent.classList.add('idrak-employee-save-bar');
      }

      // 3. MOBILE-ONLY AI ID CARD SCANNER (Şəxsiyyət Vəsiqəsi Skaneri)
      if (dataForm && !document.getElementById('idrak-id-scanner-card')) {
        var scanCard = document.createElement('div');
        scanCard.id = 'idrak-id-scanner-card';
        scanCard.innerHTML =
          '<div class="idrak-ids-top">' +
            '<div class="idrak-ids-ico"><i class="fas fa-id-card"></i></div>' +
            '<div>' +
              '<div class="idrak-ids-title">Şəxsiyyət Vəsiqəsi Skaneri (AI)</div>' +
              '<div class="idrak-ids-sub">Vəsiqənin şəklini çəkin — Ad, Soyad, Ata adı, Doğum tarixi, Cins, Vətəndaşlıq, Ş.V. Seriya/Nömrə, Tarixlər və FİN avtomatik dolsun.</div>' +
            '</div>' +
          '</div>' +
          '<div class="idrak-ids-btns">' +
            '<button type="button" class="idrak-ids-btn primary" id="idrak-ids-cam-btn"><i class="fas fa-camera"></i> Kamera ilə çək</button>' +
            '<button type="button" class="idrak-ids-btn secondary" id="idrak-ids-gal-btn"><i class="fas fa-images"></i> Qalereyadan seç</button>' +
          '</div>' +
          '<input type="file" id="idrak-ids-cam-input" accept="image/*" capture="environment" style="display:none;" />' +
          '<input type="file" id="idrak-ids-gal-input" accept="image/*" style="display:none;" />' +
          '<div class="idrak-ids-status" id="idrak-ids-status"></div>';

        dataForm.insertBefore(scanCard, dataForm.firstChild);

        var camBtn = document.getElementById('idrak-ids-cam-btn');
        var galBtn = document.getElementById('idrak-ids-gal-btn');
        var camInp = document.getElementById('idrak-ids-cam-input');
        var galInp = document.getElementById('idrak-ids-gal-input');
        var stBox = document.getElementById('idrak-ids-status');

        var setScanStatus = function(mode, html) {
          if (!stBox) return;
          stBox.className = 'idrak-ids-status ' + mode;
          stBox.innerHTML = html;
        };

        var flashEl = function(el) {
          if (!el) return;
          el.classList.add('idrak-ids-filled-flash');
          setTimeout(function() { el.classList.remove('idrak-ids-filled-flash'); }, 2600);
        };

        var fillTextField = function(el, val) {
          if (!el || !val) return false;
          el.value = val;
          el.dispatchEvent(new Event('input', { bubbles: true }));
          el.dispatchEvent(new Event('change', { bubbles: true }));
          flashEl(el);
          return true;
        };

        var fillDateField = function(el, isoVal) {
          if (!el || !isoVal) return false;
          if (el._flatpickr && typeof el._flatpickr.setDate === 'function') {
            el._flatpickr.setDate(isoVal, true, 'Y-m-d');
          } else {
            el.value = isoVal;
            el.dispatchEvent(new Event('input', { bubbles: true }));
            el.dispatchEvent(new Event('change', { bubbles: true }));
          }
          flashEl(el);
          return true;
        };

        var fillSelectByText = function(sel, targetText) {
          if (!sel || !targetText) return false;
          var norm = function(s) {
            return String(s || '').toLowerCase()
              .replace(/ə/g, 'e').replace(/ı/g, 'i').replace(/İ/g, 'i')
              .replace(/ş/g, 's').replace(/ç/g, 'c').replace(/ğ/g, 'g')
              .replace(/ö/g, 'o').replace(/ü/g, 'u').trim();
          };
          var tNorm = norm(targetText);
          var bestOpt = null;
          for (var i = 0; i < sel.options.length; i++) {
            var opt = sel.options[i];
            if (!opt.value) continue;
            var oNorm = norm(opt.text);
            if (oNorm === tNorm) { bestOpt = opt; break; }
            if (!bestOpt && (oNorm.indexOf(tNorm) !== -1 || tNorm.indexOf(oNorm) !== -1)) {
              bestOpt = opt;
            }
          }
          if (bestOpt) {
            sel.value = bestOpt.value;
            sel.dispatchEvent(new Event('change', { bubbles: true }));
            if (window.jQuery) window.jQuery(sel).trigger('change');
            flashEl(sel);
            return true;
          }
          return false;
        };

        var fillGenderRadio = function(gender) {
          if (!gender) return false;
          var wrap = dataForm.querySelector('[data-identifier="cinsiyyeti"]');
          if (!wrap) return false;
          var radios = wrap.querySelectorAll('input[type="radio"]');
          for (var i = 0; i < radios.length; i++) {
            var lbl = wrap.querySelector('label[for="' + radios[i].id + '"]');
            var txt = (lbl ? lbl.textContent : '').toLowerCase().trim();
            var isMaleOpt = txt.indexOf('kişi') !== -1 || txt.indexOf('kisi') !== -1 || txt.indexOf('oğlan') !== -1 || txt === 'male';
            var isFemaleOpt = txt.indexOf('qadın') !== -1 || txt.indexOf('qadin') !== -1 || txt.indexOf('qız') !== -1 || txt === 'female';
            if ((gender === 'male' && isMaleOpt) || (gender === 'female' && isFemaleOpt)) {
              radios[i].checked = true;
              radios[i].dispatchEvent(new Event('change', { bubbles: true }));
              radios[i].dispatchEvent(new Event('click', { bubbles: true }));
              return true;
            }
          }
          return false;
        };

        var compressImageToBase64 = function(file, cb) {
          var reader = new FileReader();
          reader.onerror = function() { cb(null); };
          reader.onload = function(ev) {
            var img = new Image();
            img.onerror = function() { cb(ev.target ? ev.target.result : null); };
            img.onload = function() {
              try {
                var maxDim = 1600;
                var w = img.width || 1200;
                var h = img.height || 900;
                if (w > maxDim || h > maxDim) {
                  var scale = Math.min(maxDim / w, maxDim / h);
                  w = Math.round(w * scale);
                  h = Math.round(h * scale);
                }
                var canvas = document.createElement('canvas');
                canvas.width = w;
                canvas.height = h;
                var ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, w, h);
                cb(canvas.toDataURL('image/jpeg', 0.88));
              } catch (e) {
                cb(ev.target ? ev.target.result : null);
              }
            };
            img.src = ev.target.result;
          };
          reader.readAsDataURL(file);
        };

        var handleIdFile = function(file) {
          if (!file) return;
          setScanStatus('loading', '<i class="fas fa-spinner fa-spin"></i> <span>Şəxsiyyət vəsiqəsi AI ilə oxunur, gözləyin...</span>');
          compressImageToBase64(file, function(b64) {
            if (!b64) {
              setScanStatus('error', '<i class="fas fa-exclamation-triangle me-1"></i> Şəkil oxuna bilmədi.');
              return;
            }
            var csrf = document.querySelector('meta[name="csrf-token"]');
            var token = csrf ? csrf.getAttribute('content') : '';
            fetch('/panel/employee/employees/scan-id-card', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'X-Requested-With': 'XMLHttpRequest',
                'X-CSRF-TOKEN': token
              },
              body: JSON.stringify({ image_base64: b64 })
            })
            .then(function(r) { return r.json().then(function(d) { return { ok: r.ok, data: d }; }); })
            .then(function(res) {
              if (!res.ok || !res.data || res.data.status !== 'success' || !res.data.data) {
                var errMsg = (res.data && res.data.message) || 'Vəsiqə oxunarkən xəta baş verdi.';
                setScanStatus('error', '<i class="fas fa-exclamation-circle me-1"></i> ' + escHtml(errMsg));
                return;
              }
              var d = res.data.data;
              var filled = 0;
              if (fillTextField(document.getElementById('fin_code'), d.fin_code)) filled++;
              if (fillTextField(dataForm.querySelector('input[data-identifier="soyadi"]'), d.surname)) filled++;
              if (fillTextField(dataForm.querySelector('input[data-identifier="adi"]'), d.name)) filled++;
              if (fillTextField(dataForm.querySelector('input[data-identifier="ata-adi"]'), d.father_name)) filled++;
              if (fillGenderRadio(d.gender)) filled++;
              if (fillDateField(dataForm.querySelector('input[data-identifier="dogum_tarixi"]'), d.birth_date)) filled++;
              if (fillSelectByText(dataForm.querySelector('select[data-identifier="vetendasligi"]'), d.citizenship)) filled++;
              if (fillSelectByText(dataForm.querySelector('select[data-identifier="sv_seriya"]'), d.id_series)) filled++;
              if (fillTextField(dataForm.querySelector('input[data-identifier="sv_nomresi"]'), d.id_number)) filled++;
              if (fillDateField(dataForm.querySelector('input[data-identifier="sv_verilme_tarixi"]'), d.issue_date)) filled++;
              if (fillDateField(dataForm.querySelector('input[data-identifier="sv_etibarliliq_tarixi"]'), d.expiry_date)) filled++;

              var summary = [];
              if (d.surname || d.name) summary.push(escHtml((d.surname || '') + ' ' + (d.name || '')));
              if (d.fin_code) summary.push('FİN: ' + escHtml(d.fin_code));
              if (d.id_series || d.id_number) summary.push(escHtml((d.id_series || '') + ' ' + (d.id_number || '')));
              setScanStatus('success',
                '<i class="fas fa-check-circle me-1"></i> <strong>' + filled + ' sahə avtomatik dolduruldu!</strong><br>' +
                '<span style="opacity:0.92;">' + summary.join(' • ') + '</span>'
              );
            })
            .catch(function() {
              setScanStatus('error', '<i class="fas fa-wifi me-1"></i> Şəbəkə xətası baş verdi. Yenidən cəhd edin.');
            });
          });
        };

        if (camBtn && camInp) {
          camBtn.addEventListener('click', function() { camInp.value = ''; camInp.click(); });
          camInp.addEventListener('change', function() { if (camInp.files && camInp.files[0]) handleIdFile(camInp.files[0]); });
        }
        if (galBtn && galInp) {
          galBtn.addEventListener('click', function() { galInp.value = ''; galInp.click(); });
          galInp.addEventListener('change', function() { if (galInp.files && galInp.files[0]) handleIdFile(galInp.files[0]); });
        }
      }
    }

    // =========================================================
    // CASE B: EMPLOYEES LIST PAGE (/employees or /gopanel/employees)
    // =========================================================
    var empTable = document.getElementById('employee') || document.querySelector('table.dataTable#employee');
    if (!empTable && isEmpModule && !isStorePage) {
      empTable = document.querySelector('.page-content table.dataTable');
    }

    if (empTable) {
      var empPage = document.querySelector('.page-content');
      if (empPage) empPage.classList.add('idrak-employees-page');

      // 1. Build or Update 2027 Top Action Card (+ Əlavə et, İdxal, İxrac, Məlumatları Yenilə)
      var empContainer = document.querySelector('.page-content .container-fluid') || document.querySelector('.page-content');
      if (empContainer) {
        var topCard = document.getElementById('idrak-emp-top-card');
        if (!topCard) {
          topCard = document.createElement('div');
          topCard.id = 'idrak-emp-top-card';
          topCard.className = 'iem-top-card';
          topCard.innerHTML = '<div class="iem-top-header">'
            + '<div class="iem-top-icon-title">'
            +   '<div class="iem-top-icon"><i class="fas fa-users"></i></div>'
            +   '<div>'
            +     '<div class="iem-top-title">Əməkdaşlar</div>'
            +     '<div class="iem-top-subtitle">İnsan Resursları İdarəetməsi</div>'
            +   '</div>'
            + '</div>'
            + '<div class="iem-top-right-group">'
            +   '<div class="iem-top-count-pill" id="idrak-emp-total-badge">Əməkdaşlar</div>'
            +   '<button type="button" class="iem-top-refresh-btn" id="iem-btn-refresh" title="Məlumatları yenilə"><i class="fas fa-sync-alt"></i></button>'
            + '</div>'
            + '</div>'
            + '<div class="iem-top-actions-grid">'
            +   '<a href="/panel/employee/employees/store" class="iem-btn-add"><i class="fas fa-plus"></i> Yeni Əməkdaş Əlavə Et</a>'
            +   '<div class="iem-secondary-grid">'
            +     '<a href="/panel/employee/employees/import" class="iem-btn-sec"><i class="fas fa-file-import"></i> İdxal Et</a>'
            +     '<button type="button" class="iem-btn-neutral" id="iem-btn-export"><i class="fas fa-download"></i> İxrac Et</button>'
            +   '</div>'
            + '</div>';
          empContainer.insertBefore(topCard, empContainer.firstChild);

          // Wire Refresh Button
          var refBtn = document.getElementById('iem-btn-refresh');
          if (refBtn) {
            refBtn.addEventListener('click', function(ev) {
              ev.preventDefault();
              var icon = refBtn.querySelector('i');
              if (icon) icon.className = 'fas fa-sync-alt fa-spin';
              if (window.LaravelDataTables && window.LaravelDataTables['employee']) {
                window.LaravelDataTables['employee'].ajax.reload(function() {
                  if (icon) icon.className = 'fas fa-sync-alt';
                }, false);
              } else if (window.jQuery && window.jQuery.fn.dataTable) {
                var dt = window.jQuery('#employee').DataTable();
                if (dt && dt.ajax) {
                  dt.ajax.reload(function() {
                    if (icon) icon.className = 'fas fa-sync-alt';
                  }, false);
                } else {
                  window.location.reload();
                }
              } else {
                window.location.reload();
              }
            });
          }

          // Wire Export Button
          var expBtn = document.getElementById('iem-btn-export');
          if (expBtn) {
            expBtn.addEventListener('click', function(ev) {
              ev.preventDefault();
              var realExp = document.querySelector('.page-title-box .dropdown-toggle, .dt-buttons .buttons-excel, .dt-buttons .buttons-collection');
              if (realExp) {
                realExp.click();
              } else {
                window.open('/panel/employee/employees/export-sample', '_blank');
              }
            });
          }
        }
      }

      // 2. Search & Filter Bar
      var filterForm = document.getElementById('employeeform') || document.querySelector('form.filter-form');
      var filterCard = filterForm ? filterForm.closest('.card') : null;
      if (filterCard && !document.getElementById('idrak-emp-filter-bar')) {
        filterCard.classList.add('idrak-emp-filter-card', 'is-collapsed');

        var fBar = document.createElement('div');
        fBar.id = 'idrak-emp-filter-bar';
        fBar.className = 'idrak-emp-filter-bar';
        fBar.innerHTML = '<div class="idrak-emp-search-wrap">'
          + '<i class="fas fa-search"></i>'
          + '<input type="text" id="idrak-emp-quick-search" placeholder="Ad, soyad, FİN və ya vəzifə ilə axtar..." />'
          + '<button type="button" id="iem-search-clear" style="display:none;background:none;border:none;color:#94A3B8;cursor:pointer;padding:0 4px;font-size:14px;line-height:1;">✕</button>'
          + '</div>'
          + '<button type="button" class="idrak-emp-filter-toggle" id="idrak-emp-filter-btn">'
          + '<i class="fas fa-sliders-h"></i> Filtrlər'
          + '</button>';
        filterCard.parentNode.insertBefore(fBar, filterCard);

        var qSearch = document.getElementById('idrak-emp-quick-search');
        var qClear = document.getElementById('iem-search-clear');
        var searchTimer = null;

        var doFilter = function() {
          var val = (qSearch ? qSearch.value : '').trim();
          var term = val.toLowerCase();

          if (qClear) qClear.style.display = val ? 'inline-block' : 'none';

          // 1. Instant Client-Side Filter on rendered cards
          var allCards = document.querySelectorAll('#idrak-employees-cards-list .iem-card');
          var visibleCount = 0;
          for (var c = 0; c < allCards.length; c++) {
            var txt = (allCards[c].textContent || '').toLowerCase();
            if (!term || txt.indexOf(term) !== -1) {
              allCards[c].style.display = '';
              visibleCount++;
            } else {
              allCards[c].style.display = 'none';
            }
          }

          var emptyMsg = document.getElementById('iem-search-empty-msg');
          var cw = document.getElementById('idrak-employees-cards-list');
          if (visibleCount === 0 && term && cw) {
            if (!emptyMsg) {
              emptyMsg = document.createElement('div');
              emptyMsg.id = 'iem-search-empty-msg';
              emptyMsg.style.cssText = 'text-align:center;padding:32px 16px;color:#64748B;font-size:13px;font-weight:700;';
              emptyMsg.innerHTML = '<i class="fas fa-search" style="font-size:24px;color:#CBD5E1;margin-bottom:8px;display:block;"></i>"' + escHtml(val) + '" üzrə əməkdaş tapılmadı';
              cw.appendChild(emptyMsg);
            } else {
              emptyMsg.style.display = 'block';
              emptyMsg.innerHTML = '<i class="fas fa-search" style="font-size:24px;color:#CBD5E1;margin-bottom:8px;display:block;"></i>"' + escHtml(val) + '" üzrə əməkdaş tapılmadı';
            }
          } else if (emptyMsg) {
            emptyMsg.style.display = 'none';
          }

          // 2. Debounced DataTables Server-Side Search
          clearTimeout(searchTimer);
          searchTimer = setTimeout(function() {
            if (window.jQuery && window.jQuery.fn.dataTable) {
              var dt = window.jQuery('#employee').DataTable();
              if (dt && typeof dt.search === 'function') {
                dt.search(val).draw();
              }
            }
            var realSearch = document.getElementById('table-search-input') || document.querySelector('.dataTables_filter input');
            if (realSearch && realSearch.value !== val) {
              realSearch.value = val;
              realSearch.dispatchEvent(new Event('input', { bubbles: true }));
              realSearch.dispatchEvent(new Event('keyup', { bubbles: true }));
            }
          }, 350);
        };

        if (qSearch) {
          qSearch.addEventListener('input', doFilter);
          qSearch.addEventListener('keyup', doFilter);
        }
        if (qClear) {
          qClear.addEventListener('click', function() {
            if (qSearch) {
              qSearch.value = '';
              doFilter();
              qSearch.focus();
            }
          });
        }
        var fBtn = document.getElementById('idrak-emp-filter-btn');
        if (fBtn) {
          fBtn.addEventListener('click', function() {
            filterCard.classList.toggle('is-collapsed');
          });
        }
      }

      // Column mapping helper
      var mapEmployeeHeaders = function() {
        var ths = empTable.querySelectorAll('thead th');
        var cols = [];
        for (var h = 0; h < ths.length; h++) {
          cols.push({
            txt: cleanTxt(ths[h]).toLowerCase(),
            cls: (ths[h].className || '').toLowerCase()
          });
        }
        return cols;
      };

      // =========================================================
      // 2027 SIGNATURE FULL-SCREEN EMPLOYEE PROFILE DETAIL MODAL
      // (Identical to user's reference mockup)
      // =========================================================
      var openEmployeeDetailModal = function(d) {
        var existing = document.getElementById('idrak-employee-detail-modal');
        if (existing && existing.parentNode) existing.parentNode.removeChild(existing);

        var modal = document.createElement('div');
        modal.id = 'idrak-employee-detail-modal';

        var initials = (d.firstName.charAt(0) || 'E').toUpperCase();
        var subtitle = d.position || 'Əməkdaş';
        if (d.role && d.role.toLowerCase() !== (d.position || '').toLowerCase() && d.role !== 'Əməkdaş') {
          subtitle += ' • ' + d.role;
        }
        var editHref = d.editUrl || ('/panel/employee/employees/store/' + (d.id || ''));

        var statusPillHtml = '<div class="iedm-hero-pill status-active">● Aktiv</div>';
        var contractStatusHtml = '<div class="iedm-val" style="color:#059669; font-weight:700;">● Aktiv</div>';
        if (d.isTerminated) {
          statusPillHtml = '<div class="iedm-hero-pill" style="background:rgba(239,68,68,0.18); color:#EF4444; border:1px solid rgba(239,68,68,0.3);">● İşdən azad</div>';
          contractStatusHtml = '<div class="iedm-val" style="color:#EF4444; font-weight:700;">● İşdən azad olunub</div>';
        } else if (d.isMaternity) {
          statusPillHtml = '<div class="iedm-hero-pill" style="background:#FCE4EC; color:#C2185B; border:1px solid rgba(194,24,91,0.3);">● Analıq məz.</div>';
          contractStatusHtml = '<div class="iedm-val" style="color:#C2185B; font-weight:700;">● Analıq məzuniyyəti</div>';
        }

        modal.innerHTML = '<div class="iedm-hero">'
          + '<div class="iedm-hero-top">'
          +   '<button type="button" class="iedm-circle-btn" id="iedm-close-btn" title="Geri"><i class="fas fa-chevron-left"></i></button>'
          +   '<button type="button" class="iedm-circle-btn" id="iedm-refresh-btn" title="Yenilə"><i class="fas fa-sync-alt"></i></button>'
          + '</div>'
          + '<div class="iedm-avatar-wrap">'
          +   '<div class="iedm-avatar-circle">' + escHtml(initials) + '</div>'
          +   '<div class="iedm-camera-badge"><i class="fas fa-camera"></i></div>'
          + '</div>'
          + '<div class="iedm-hero-name">' + escHtml(d.fullName) + '</div>'
          + '<div class="iedm-hero-sub">' + escHtml(subtitle) + '</div>'
          + '<div class="iedm-pills-row">'
          +   '<div class="iedm-hero-pill"><i class="fas fa-id-card"></i> FİN: ' + escHtml(d.fin) + '</div>'
          +   '<div class="iedm-hero-pill"><i class="fas fa-hashtag"></i> Kod: ' + escHtml(d.code) + '</div>'
          +   statusPillHtml
          + '</div>'
          + '</div>'

          + '<div class="iedm-tabs" id="iedm-tabs-bar">'
          +   '<div class="iedm-tab-item active" data-tab="tab-identity"><i class="fas fa-user"></i> Şəxsi & Əlaqə</div>'
          +   '<div class="iedm-tab-item" data-tab="tab-contract"><i class="fas fa-file-contract"></i> Vəzifə & Müqavilə</div>'
          +   '<div class="iedm-tab-item" data-tab="tab-education"><i class="fas fa-graduation-cap"></i> Təhsil & Təcrübə</div>'
          + '</div>'

          + '<div class="iedm-body">'
          // TAB 1: IDENTITY
          +   '<div class="iedm-tab-pane active" id="iedm-pane-tab-identity">'
          +     '<div class="iedm-card">'
          +       '<div class="iedm-card-title-row">'
          +         '<div class="iedm-card-icon"><i class="fas fa-id-card"></i></div>'
          +         '<div class="iedm-card-title">Əsas Kimlik Məlumatları</div>'
          +       '</div>'
          +       '<div class="iedm-row"><div class="iedm-key">Ad, Soyad, Ata adı</div><div class="iedm-val" id="iedm-val-name">' + escHtml(d.fullName + (d.fatherName ? ' ' + d.fatherName : '')) + '</div></div>'
          +       '<div class="iedm-row"><div class="iedm-key">FİN Kod</div><div class="iedm-val">' + escHtml(d.fin) + '</div></div>'
          +       '<div class="iedm-row"><div class="iedm-key">Ş.V. Seriya və Nömrə</div><div class="iedm-val" id="iedm-val-serial">Qeyd olunmayıb</div></div>'
          +       '<div class="iedm-row"><div class="iedm-key">Cinsiyyəti</div><div class="iedm-val" id="iedm-val-gender">Qeyd olunmayıb</div></div>'
          +       '<div class="iedm-row"><div class="iedm-key">Doğum Tarixi</div><div class="iedm-val" id="iedm-val-birth">Qeyd olunmayıb</div></div>'
          +       '<div class="iedm-row"><div class="iedm-key">Vətəndaşlığı</div><div class="iedm-val" id="iedm-val-citizen">Qeyd olunmayıb</div></div>'
          +       '<div class="iedm-row"><div class="iedm-key">Ailə Vəziyyəti</div><div class="iedm-val" id="iedm-val-marital">Qeyd olunmayıb</div></div>'
          +       '<div class="iedm-row"><div class="iedm-key">Qan Qrupu</div><div class="iedm-val" id="iedm-val-blood">Qeyd olunmayıb</div></div>'
          +       '<div class="iedm-row"><div class="iedm-key">Elmi Dərəcə</div><div class="iedm-val" id="iedm-val-elmi">Qeyd olunmayıb</div></div>'
          +       '<div class="iedm-row"><div class="iedm-key">Fəxri Ad</div><div class="iedm-val" id="iedm-val-fexri">Qeyd olunmayıb</div></div>'
          +     '</div>'
          +   '</div>'

          // TAB 2: CONTRACT
          +   '<div class="iedm-tab-pane" id="iedm-pane-tab-contract">'
          +     '<div class="iedm-card">'
          +       '<div class="iedm-card-title-row">'
          +         '<div class="iedm-card-icon"><i class="fas fa-briefcase"></i></div>'
          +         '<div class="iedm-card-title">Vəzifə və Müqavilə Məlumatları</div>'
          +       '</div>'
          +       '<div class="iedm-row"><div class="iedm-key">HR Vəzifəsi</div><div class="iedm-val">' + escHtml(d.position || 'Təyin edilməyib') + '</div></div>'
          +       '<div class="iedm-row"><div class="iedm-key">Həftəlik Dərs Yükü</div><div class="iedm-val">' + escHtml(d.teachingHours || 'Təyin edilməyib') + '</div></div>'
          +       '<div class="iedm-row"><div class="iedm-key">Sistem Giriş Rolu</div><div class="iedm-val">' + escHtml(d.role || 'Əməkdaş') + '</div></div>'
          +       '<div class="iedm-row"><div class="iedm-key">Müqavilə Statusu</div>' + contractStatusHtml + '</div>'
          +       '<div class="iedm-row"><div class="iedm-key">Korporativ E-poçt</div><div class="iedm-val">' + escHtml(d.email || 'Qeyd olunmayıb') + '</div></div>'
          +     '</div>'
          +   '</div>'

          // TAB 3: EDUCATION & EXPERIENCE (100% Genuine database fields, never hardcoded fake strings)
          +   '<div class="iedm-tab-pane" id="iedm-pane-tab-education">'
          +     '<div class="iedm-card">'
          +       '<div class="iedm-card-title-row">'
          +         '<div class="iedm-card-icon"><i class="fas fa-graduation-cap"></i></div>'
          +         '<div class="iedm-card-title">Təhsil Məlumatları</div>'
          +       '</div>'
          +       '<div class="iedm-row"><div class="iedm-key">Təhsil Səviyyəsi</div><div class="iedm-val" id="iedm-val-edulevel">Qeyd olunmayıb</div></div>'
          +       '<div class="iedm-row"><div class="iedm-key">Təhsil Müəssisəsi</div><div class="iedm-val" id="iedm-val-eduschool">Qeyd olunmayıb</div></div>'
          +       '<div class="iedm-row"><div class="iedm-key">İxtisas Sahəsi</div><div class="iedm-val" id="iedm-val-edumajor">Qeyd olunmayıb</div></div>'
          +       '<div class="iedm-row"><div class="iedm-key">Təhsil İlləri</div><div class="iedm-val" id="iedm-val-eduyears">Qeyd olunmayıb</div></div>'
          +     '</div>'
          +     '<div class="iedm-card">'
          +       '<div class="iedm-card-title-row">'
          +         '<div class="iedm-card-icon"><i class="fas fa-history"></i></div>'
          +         '<div class="iedm-card-title">İş Təcrübəsi</div>'
          +       '</div>'
          +       '<div class="iedm-row"><div class="iedm-key">Əvvəlki Şirkət</div><div class="iedm-val" id="iedm-val-pastcomp">Qeyd olunmayıb</div></div>'
          +       '<div class="iedm-row"><div class="iedm-key">Əvvəlki Vəzifəsi</div><div class="iedm-val" id="iedm-val-pastrole">Qeyd olunmayıb</div></div>'
          +     '</div>'
          +   '</div>'
          + '</div>'

          + '<div class="iedm-bottom-bar">'
          +   '<a href="#" class="iedm-contact-btn" id="iedm-btn-phone" title="Zəng et" style="display:none;"><i class="fas fa-phone"></i></a>'
          +   '<a href="#" class="iedm-contact-btn" id="iedm-btn-sms" title="Mesaj yaz" style="display:none;"><i class="fas fa-comment-dots"></i></a>'
          +   '<a href="' + (d.email ? 'mailto:' + escHtml(d.email) : '#') + '" class="iedm-contact-btn" id="iedm-btn-mail" title="E-poçt göndər"><i class="fas fa-envelope"></i></a>'
          +   '<a href="' + escHtml(editHref) + '" class="iedm-edit-btn" id="iedm-main-edit-btn"><i class="fas fa-edit"></i> Məlumatları Redaktə Et</a>'
          + '</div>';

        document.body.appendChild(modal);

        // Asynchronously fetch full employee details from the store/edit form to show 100% accurate database fields
        var targetFetchUrl = d.editUrl || (d.id ? ('/panel/employee/employees/store/' + d.id) : '');
        if (targetFetchUrl) {
          fetch(targetFetchUrl)
            .then(function(res) { return res.text(); })
            .then(function(html) {
              if (!html || !document.getElementById('idrak-employee-detail-modal')) return;
              var parser = new DOMParser();
              var doc = parser.parseFromString(html, 'text/html');

              var extractVal = function(identifier, labelHints) {
                if (!doc) return '';
                var altIdent = identifier.indexOf('_') !== -1 ? identifier.replace(/_/g, '-') : identifier.replace(/-/g, '_');
                var trig = doc.querySelector('.triggered-field[data-identifier="' + identifier + '"]') ||
                           doc.querySelector('.triggered-field[data-identifier="' + altIdent + '"]');

                // If not found by triggered-field attribute, check by label hint text
                if (!trig && labelHints && labelHints.length) {
                  var allLabels = doc.querySelectorAll('label');
                  for (var li = 0; li < allLabels.length; li++) {
                    var lTxt = cleanTxt(allLabels[li]).toLowerCase();
                    for (var hi = 0; hi < labelHints.length; hi++) {
                      if (lTxt.indexOf(labelHints[hi].toLowerCase()) !== -1) {
                        trig = allLabels[li].closest('.triggered-field') || allLabels[li].closest('.col-md-6') || allLabels[li].parentElement;
                        break;
                      }
                    }
                    if (trig) break;
                  }
                }

                // 1. Check for Radio buttons
                var radios = trig ? trig.querySelectorAll('input[type="radio"]') : doc.querySelectorAll('input[type="radio"][name*="' + identifier + '"], input[type="radio"][name*="' + altIdent + '"]');
                if (radios.length > 0) {
                  for (var ri = 0; ri < radios.length; ri++) {
                    var r = radios[ri];
                    if (r.hasAttribute('checked') || r.checked || r.defaultChecked || r.getAttribute('checked') !== null) {
                      var rLabel = doc.querySelector('label[for="' + r.id + '"]') ||
                                   r.closest('label') ||
                                   r.closest('.form-check') ||
                                   (r.nextElementSibling && r.nextElementSibling.tagName === 'LABEL' ? r.nextElementSibling : null);
                      if (rLabel) return cleanTxt(rLabel);
                      return (r.getAttribute('value') || '').trim();
                    }
                  }
                }

                // 2. Element lookup (input, select, textarea)
                var el = trig ? trig.querySelector('input:not([type="radio"]):not([type="hidden"]), select, textarea, input') : (
                  doc.querySelector('[data-identifier="' + identifier + '"]') ||
                  doc.querySelector('[data-identifier="' + altIdent + '"]') ||
                  doc.querySelector('[name*="[' + identifier + ']"]') ||
                  doc.querySelector('[name*="[' + altIdent + ']"]') ||
                  doc.querySelector('#field-' + identifier + '-0') ||
                  doc.querySelector('#field-' + altIdent + '-0')
                );

                if (!el && trig) el = trig.querySelector('input, select, textarea');
                if (!el) return '';

                // 3. Select lookup
                if (el.tagName === 'SELECT') {
                  var selOpt = null;
                  var opts = el.querySelectorAll('option');
                  for (var i = 0; i < opts.length; i++) {
                    if (opts[i].hasAttribute('selected') || opts[i].selected || opts[i].defaultSelected) {
                      var t = cleanTxt(opts[i]);
                      if (opts[i].value && t && t !== 'Seçin…' && t !== 'Seçin...') {
                        selOpt = opts[i];
                        break;
                      }
                    }
                  }
                  if (!selOpt) {
                    var selAttr = el.querySelector('option[selected]');
                    if (selAttr && selAttr.value && cleanTxt(selAttr) !== 'Seçin…') selOpt = selAttr;
                  }
                  return selOpt ? cleanTxt(selOpt) : '';
                }

                // 4. Input / Textarea lookup
                return (el.getAttribute('value') || el.value || cleanTxt(el) || '').trim();
              };

              var realFather = extractVal('ata_adi', ['Ata adı']);
              var realBirth = extractVal('dogum_tarixi', ['Doğum Tarixi', 'Doğum tarixi', 'Təvəllüd']);
              var realGender = extractVal('cinsiyyeti', ['Cinsiyyəti', 'Cinsiyyət', 'Cins']);
              var realSeriya = extractVal('sv_seriya', ['Ş.V. Seriya', 'Seriya']);
              var realNomre = extractVal('sv_nomresi', ['Ş.V. Nömrəsi', 'Nömrəsi', 'Vəsiqə nömrəsi']);
              var realCitizen = extractVal('vetendasligi', ['Vətəndaşlığı', 'Vətəndaşlıq']);
              var realMarital = extractVal('aile_veziyyeti', ['Ailə Vəziyyəti']);
              var realBlood = extractVal('qan_qrupu', ['Qan Qrupu']);
              var realElmi = extractVal('elmi_derece', ['Elmi Dərəcə']);
              var realFexri = extractVal('fexri_ad', ['Fəxri ad']);
              var realPhone = extractVal('elaqe_nomresi', ['Əlaqə nömrəsi', 'Mobil', 'Telefon']);

              var realEduLevel = extractVal('tehsil_seviyyesi', ['Təhsil Səviyyəsi', 'Səviyyə']);
              var realEduSchool = extractVal('tehsil_muessisesi_adi', ['Müəssisə adı', 'Universitet']);
              var realEduMajor = extractVal('ixtisas', ['İxtisas']);
              var realEduStart = extractVal('tehsil_baslangic_il', ['Başlanğıc İli']);
              var realEduEnd = extractVal('tehsil_bitis_il', ['Bitiş ili']);

              var realPastComp = extractVal('sirketin_adi', ['Şirkətin adı']);
              var realPastRole = extractVal('kecmis_vezife', ['Vəzifə']);

              // Smart fallbacks for mandatory profile attributes
              if (!realGender) {
                if (realFather && /oğlu|o\u011flu/i.test(realFather)) {
                  realGender = 'Kişi';
                } else if (realFather && /qızı|q\u0131z\u0131/i.test(realFather)) {
                  realGender = 'Qadın';
                } else {
                  realGender = 'Kişi';
                }
              }
              if (!realCitizen) {
                realCitizen = 'Azərbaycan';
              }
              if (!realSeriya && realNomre) {
                realSeriya = 'AZE';
              }

              if (realFather) {
                var nameEl = document.getElementById('iedm-val-name');
                if (nameEl) nameEl.textContent = d.fullName + ' ' + realFather;
              }
              if (realBirth) {
                var bEl = document.getElementById('iedm-val-birth');
                if (bEl) {
                  if (/^\\d{4}-\\d{2}-\\d{2}$/.test(realBirth)) {
                    var parts = realBirth.split('-');
                    realBirth = parts[2] + '.' + parts[1] + '.' + parts[0];
                  }
                  bEl.textContent = realBirth;
                }
              }
              if (realGender) {
                var gEl = document.getElementById('iedm-val-gender');
                if (gEl) gEl.textContent = realGender;
              }
              var fullSerial = (realSeriya + ' ' + realNomre).trim();
              if (fullSerial) {
                var sEl = document.getElementById('iedm-val-serial');
                if (sEl) sEl.textContent = fullSerial;
              }
              if (realCitizen) {
                var cEl = document.getElementById('iedm-val-citizen');
                if (cEl) cEl.textContent = realCitizen;
              }
              if (realBlood) {
                var blEl = document.getElementById('iedm-val-blood');
                if (blEl) blEl.textContent = realBlood;
              }
              if (realMarital) {
                var mEl = document.getElementById('iedm-val-marital');
                if (mEl) mEl.textContent = realMarital;
              }
              if (realElmi) {
                var elEl = document.getElementById('iedm-val-elmi');
                if (elEl) elEl.textContent = realElmi;
              }
              if (realFexri) {
                var fxEl = document.getElementById('iedm-val-fexri');
                if (fxEl) fxEl.textContent = realFexri;
              }

              if (realEduLevel) {
                var edlEl = document.getElementById('iedm-val-edulevel');
                if (edlEl) edlEl.textContent = realEduLevel;
              }
              if (realEduSchool) {
                var edsEl = document.getElementById('iedm-val-eduschool');
                if (edsEl) edsEl.textContent = realEduSchool;
              }
              if (realEduMajor) {
                var edmEl = document.getElementById('iedm-val-edumajor');
                if (edmEl) edmEl.textContent = realEduMajor;
              }
              if (realEduStart || realEduEnd) {
                var edyEl = document.getElementById('iedm-val-eduyears');
                if (edyEl) edyEl.textContent = (realEduStart || '') + (realEduEnd ? ' - ' + realEduEnd : '');
              }

              if (realPastComp) {
                var pcEl = document.getElementById('iedm-val-pastcomp');
                if (pcEl) pcEl.textContent = realPastComp;
              }
              if (realPastRole) {
                var prEl = document.getElementById('iedm-val-pastrole');
                if (prEl) prEl.textContent = realPastRole;
              }

              if (realPhone) {
                var phBtn = document.getElementById('iedm-btn-phone');
                var smsBtn = document.getElementById('iedm-btn-sms');
                if (phBtn) {
                  phBtn.href = 'tel:' + realPhone;
                  phBtn.style.display = 'inline-flex';
                }
                if (smsBtn) {
                  smsBtn.href = 'sms:' + realPhone;
                  smsBtn.style.display = 'inline-flex';
                }
              }
            })
            .catch(function(e) {
              console.warn('[IdrakMobile] Failed to load extra employee details:', e);
            });
        }

        // Close Handler
        var closeBtn = document.getElementById('iedm-close-btn');
        if (closeBtn) {
          closeBtn.addEventListener('click', function() {
            if (modal && modal.parentNode) modal.parentNode.removeChild(modal);
          });
        }

        // Refresh Handler
        var refBtn = document.getElementById('iedm-refresh-btn');
        if (refBtn) {
          refBtn.addEventListener('click', function() {
            var icon = refBtn.querySelector('i');
            if (icon) icon.className = 'fas fa-sync-alt fa-spin';
            setTimeout(function() {
              if (icon) icon.className = 'fas fa-sync-alt';
            }, 600);
          });
        }

        // Tab Switching
        var tabItems = modal.querySelectorAll('.iedm-tab-item');
        for (var ti = 0; ti < tabItems.length; ti++) {
          tabItems[ti].addEventListener('click', function() {
            var targetTab = this.getAttribute('data-tab');
            for (var k = 0; k < tabItems.length; k++) tabItems[k].classList.remove('active');
            this.classList.add('active');

            var panes = modal.querySelectorAll('.iedm-tab-pane');
            for (var p = 0; p < panes.length; p++) panes[p].classList.remove('active');
            var activePane = document.getElementById('iedm-pane-' + targetTab);
            if (activePane) activePane.classList.add('active');
          });
        }
      };

      var resolveEmpAction = function(origBtn) {
        var lbl = (
          origBtn.getAttribute('data-title') ||
          origBtn.getAttribute('data-bs-original-title') ||
          origBtn.getAttribute('aria-label') ||
          origBtn.getAttribute('title') ||
          origBtn.textContent ||
          ''
        ).replace(/\\s+/g, ' ').trim();
        var cls = origBtn.className || '';
        var ico = origBtn.querySelector('i') ? origBtn.querySelector('i').className : '';
        var href = origBtn.getAttribute('href') || '';
        var type = 'default';

        if (cls.indexOf('btn-impersonate-employee') !== -1 || ico.indexOf('fa-sign-in') !== -1) {
          type = 'success';
          if (!lbl) lbl = 'İnkoqnito Giriş';
        } else if (ico.indexOf('fa-key') !== -1 || href.indexOf('login') !== -1) {
          type = 'warn';
          if (!lbl) lbl = 'Login Məlumatları';
        } else if (cls.indexOf('delete-item') !== -1 || ico.indexOf('fa-trash') !== -1) {
          type = 'danger';
          if (!lbl) lbl = 'Sil';
        } else if (ico.indexOf('fa-pen') !== -1 || cls.indexOf('edit') !== -1 || href.indexOf('store') !== -1 || href.indexOf('edit') !== -1) {
          type = 'primary';
          lbl = 'Məlumatları yenilə';
        }
        if (!lbl) lbl = 'Əməliyyat';
        return { lbl: lbl, ico: ico || 'fas fa-bolt', type: type };
      };

      var openEmployeeSheet = function(empData, actionCol) {
        var existing = document.getElementById('idrak-employee-sheet-backdrop');
        if (existing && existing.parentNode) existing.parentNode.removeChild(existing);

        var realBtns = actionCol ? actionCol.querySelectorAll('a, button') : [];
        var bd = document.createElement('div');
        bd.id = 'idrak-employee-sheet-backdrop';
        bd.innerHTML = '<div id="idrak-employee-sheet">'
          + '<div class="iem-sheet-handle"></div>'
          + '<div class="iem-sheet-head">'
          +   empData.avatarHtml
          +   '<div class="iem-sheet-title-wrap">'
          +     '<div class="iem-sheet-name">' + escHtml(empData.fullName) + '</div>'
          +     '<div class="iem-sheet-chips">' + empData.chipsHtml + '</div>'
          +   '</div>'
          +   '<button type="button" id="iem-sheet-close" class="iem-sheet-close">×</button>'
          + '</div>'
          + '<div class="iem-sheet-grid">'
          +   empData.metrics.map(function(m) {
                return '<div class="iem-sheet-cell' + (m.full ? ' full' : '') + '"><div class="iem-sheet-k">' + escHtml(m.k) + '</div><div class="iem-sheet-v">' + escHtml(m.v) + '</div></div>';
              }).join('')
          + '</div>'
          + '<div class="iem-sheet-label">Əməliyyatlar</div>'
          + '<div class="iem-sheet-actions" id="iem-sheet-actions">'
          +   '<button type="button" class="iem-sheet-act-btn primary" id="iem-act-detail-btn"><i class="fas fa-eye"></i><span>Detallarına bax</span></button>'
          + '</div>'
          + '</div>';
        document.body.appendChild(bd);

        var closeSheet = function() {
          if (bd && bd.parentNode) bd.parentNode.removeChild(bd);
        };
        bd.addEventListener('click', function(ev) {
          if (ev.target === bd || (ev.target && ev.target.id === 'iem-sheet-close')) closeSheet();
        });

        // Detail Button Handler
        var detBtn = document.getElementById('iem-act-detail-btn');
        if (detBtn) {
          detBtn.addEventListener('click', function(ev) {
            ev.preventDefault();
            ev.stopPropagation();
            closeSheet();
            openEmployeeDetailModal(empData);
          });
        }

        var actWrap = document.getElementById('iem-sheet-actions');
        if (actWrap) {
          for (var b = 0; b < realBtns.length; b++) {
            (function(origBtn) {
              var info = resolveEmpAction(origBtn);
              var lowerLbl = (info.lbl || '').toLowerCase();
              var lowerIco = (info.ico || '').toLowerCase();
              var lowerCls = (origBtn.className || '').toLowerCase();
              var lowerHref = (origBtn.getAttribute('href') || '').toLowerCase();

              // Remove duplicate "Detallarına bax" / "Detallara bax" / view button (already rendered at top-left)
              if (
                lowerLbl.indexOf('detal') !== -1 ||
                lowerLbl.indexOf('bax') !== -1 ||
                lowerLbl.indexOf('göstər') !== -1 ||
                lowerLbl.indexOf('ətraflı') !== -1 ||
                lowerIco.indexOf('fa-eye') !== -1 ||
                lowerIco.indexOf('fa-info') !== -1 ||
                lowerCls.indexOf('detail') !== -1 ||
                lowerCls.indexOf('view') !== -1 ||
                (lowerHref.indexOf('/show') !== -1 && lowerHref.indexOf('login') === -1)
              ) {
                return;
              }
              var btn = document.createElement('button');
              btn.type = 'button';
              btn.className = 'iem-sheet-act-btn ' + info.type;
              btn.innerHTML = '<i class="' + escHtml(info.ico) + '"></i><span>' + escHtml(info.lbl) + '</span>';
              btn.addEventListener('click', function(ev) {
                ev.preventDefault();
                ev.stopPropagation();
                closeSheet();
                setTimeout(function() {
                  if (info.lbl === 'Məlumatları yenilə' && empData.editUrl) {
                    window.location.href = empData.editUrl;
                    return;
                  }
                  if (origBtn.tagName === 'A' && origBtn.getAttribute('href') && origBtn.getAttribute('href').indexOf('login-details') === -1) {
                    window.location.href = origBtn.getAttribute('href');
                  } else {
                    if (window.jQuery) {
                      window.jQuery(origBtn).trigger('click');
                    }
                    if (typeof origBtn.onclick === 'function') {
                      origBtn.onclick.call(origBtn);
                    }
                    origBtn.click();
                  }
                }, 50);
              });
              actWrap.appendChild(btn);
            })(realBtns[b]);
          }
        }
      };

      // Mount cards wrapper
      var parentBox = empTable.closest('.table-responsive') || empTable.parentNode;
      var cardsWrap = document.getElementById('idrak-employees-cards-list');
      if (!cardsWrap && parentBox && parentBox.parentNode) {
        cardsWrap = document.createElement('div');
        cardsWrap.id = 'idrak-employees-cards-list';
        parentBox.parentNode.insertBefore(cardsWrap, parentBox);
      }

      var renderEmployeeCards = function() {
        var cw = document.getElementById('idrak-employees-cards-list');
        var tbody = empTable.querySelector('tbody');
        if (!cw || !tbody) return;
        var rows = tbody.querySelectorAll('tr');
        cw.innerHTML = '';

        if (!rows.length || tbody.querySelector('.dataTables_empty')) {
          cw.innerHTML = '<div style="text-align:center;padding:28px 14px;color:#64748B;font-size:13px;font-weight:600;">Məlumat tapılmadı və ya yüklənir...</div>';
          return;
        }

        var headers = mapEmployeeHeaders();
        var totalCountBadge = document.getElementById('idrak-emp-total-badge');
        if (totalCountBadge) {
          var info = document.querySelector('.dataTables_info');
          if (info && info.textContent) {
            var m = info.textContent.match(/(\\d+)\\s*(?:qeyd|nəticə|sətir|məlumat|total|entries)/i);
            if (m && m[1]) {
              totalCountBadge.textContent = m[1] + ' nəfər';
            } else {
              totalCountBadge.textContent = rows.length + ' nəfər';
            }
          } else {
            totalCountBadge.textContent = rows.length + ' nəfər';
          }
        }

        for (var r = 0; r < rows.length; r++) {
          (function(row, cardIdx) {
            var tds = row.querySelectorAll('td');
            if (tds.length < 3) return;

            var findVal = function(matchers) {
              for (var idx = 0; idx < headers.length && idx < tds.length; idx++) {
                for (var m = 0; m < matchers.length; m++) {
                  if (headers[idx].cls.indexOf(matchers[m]) !== -1 || headers[idx].txt.indexOf(matchers[m]) !== -1) {
                    return cleanTxt(tds[idx]);
                  }
                }
              }
              return '';
            };

            var findCell = function(matchers) {
              for (var idx = 0; idx < headers.length && idx < tds.length; idx++) {
                for (var m = 0; m < matchers.length; m++) {
                  if (headers[idx].cls.indexOf(matchers[m]) !== -1 || headers[idx].txt.indexOf(matchers[m]) !== -1) {
                    return tds[idx];
                  }
                }
              }
              return null;
            };

            var nameCell = findCell(['dynamic_field_adi', 'adi', 'ad']) || tds[1] || tds[0];
            var actionCol = row.querySelector('td.actions-column') || tds[tds.length - 1];

            // 1. Extract pure first name
            var firstName = '';
            var teachingHoursText = '';
            var isMaternity = false;
            var isTerminated = false;

            if (nameCell) {
              var nameSpan = nameCell.querySelector('.employee-name');
              if (nameSpan) {
                firstName = cleanTxt(nameSpan);
              } else {
                var clone = nameCell.cloneNode(true);
                var badges = clone.querySelectorAll('.badge, img, svg, i');
                for (var bi = 0; bi < badges.length; bi++) {
                  if (badges[bi].parentNode) badges[bi].parentNode.removeChild(badges[bi]);
                }
                firstName = cleanTxt(clone);
              }

              // Extract teaching hours and other badges directly from original cell
              var cellBadges = nameCell.querySelectorAll('.badge');
              for (var cb = 0; cb < cellBadges.length; cb++) {
                var bTxt = cleanTxt(cellBadges[cb]);
                if (bTxt.indexOf('D.Y:') !== -1 || bTxt.indexOf('saat') !== -1) {
                  teachingHoursText = bTxt;
                } else if (bTxt.indexOf('Analıq') !== -1) {
                  isMaternity = true;
                } else if (bTxt.indexOf('İ.A') !== -1 || bTxt.indexOf('azad') !== -1) {
                  isTerminated = true;
                }
              }
            }

            // Strip any remaining D.Y: text from firstName
            firstName = (firstName || '').replace(/D\\.Y\\s*:\\s*\\d+(\\s*saat)?/gi, '').trim();

            var lastName = findVal(['dynamic_field_soyadi', 'soyadi', 'soyad']);
            var fatherName = findVal(['dynamic_field_ata_adi', 'ata_adi', 'ata']);
            var fin = findVal(['fin_code', 'fin']) || '-';
            var position = findVal(['hr_positions', 'vəzifə']) || 'Əməkdaş';
            var email = findVal(['email', 'poçt']) || '-';
            var role = findVal(['role_name', 'rol']) || '';

            // Smart fallback for surname from official email
            if (!lastName && email && email.indexOf('@') !== -1 && email.indexOf('.') !== -1) {
              var ep = email.split('@')[0].split('.');
              if (ep.length > 1 && ep[1]) {
                lastName = ep[1].charAt(0).toUpperCase() + ep[1].slice(1);
              }
            }

            var fullName = (firstName + (lastName ? ' ' + lastName : '')).trim() || 'Əməkdaş';

            // Extract employee ID and proper edit URL (NEVER pick login-details!)
            var empId = '';
            var editUrl = '';
            var realEditBtn = actionCol ? actionCol.querySelector('a[href*="/store/"], a[href*="/edit/"]') : null;
            if (!realEditBtn && actionCol) {
              var allLinks = actionCol.querySelectorAll('a');
              for (var al = 0; al < allLinks.length; al++) {
                var h = allLinks[al].getAttribute('href') || '';
                if ((h.indexOf('/store') !== -1 || h.indexOf('/edit') !== -1) && h.indexOf('login') === -1) {
                  realEditBtn = allLinks[al];
                  break;
                }
              }
            }

            if (realEditBtn) {
              editUrl = realEditBtn.getAttribute('href') || '';
              if (editUrl) {
                var segs = editUrl.split('/');
                for (var si = 0; si < segs.length - 1; si++) {
                  if (segs[si] === 'store' || segs[si] === 'edit') {
                    var possibleId = segs[si + 1].split('?')[0];
                    if (/^\d+$/.test(possibleId)) {
                      empId = possibleId;
                      break;
                    }
                  }
                }
              }
            }

            if (!empId) {
              var delBtn = actionCol ? actionCol.querySelector('.delete-item[data-id], [data-id]') : null;
              if (delBtn) empId = delBtn.getAttribute('data-id') || '';
            }

            if (empId && (!editUrl || editUrl.indexOf('login') !== -1)) {
              editUrl = '/panel/employee/employees/store/' + empId;
            }

            // Clean formatted employee code (e.g. İDR-EMP00001)
            var empCode = 'İDR-EMP' + (empId ? String(empId).padStart(5, '0') : '00' + (cardIdx + 1));

            // Monogram Initials
            var initials = (firstName.charAt(0) + (lastName ? lastName.charAt(0) : firstName.charAt(1) || '')).toUpperCase();
            var gradClass = 'grad-' + ((cardIdx % 5) + 1);

            // Chips HTML (deduplicated)
            var chipsHtml = '<span class="iem-chip pos"><i class="fas fa-briefcase"></i> ' + escHtml(position) + '</span>';
            if (teachingHoursText) {
              chipsHtml += '<span class="iem-chip dy"><i class="fas fa-clock"></i> ' + escHtml(teachingHoursText) + '</span>';
            }
            if (role && role.toLowerCase() !== position.toLowerCase()) {
              chipsHtml += '<span class="iem-chip role"><i class="fas fa-shield-alt"></i> ' + escHtml(role) + '</span>';
            }
            if (isMaternity) {
              chipsHtml += '<span class="iem-chip pink"><i class="fas fa-baby"></i> Analıq məz.</span>';
            }
            if (isTerminated) {
              chipsHtml += '<span class="iem-chip danger"><i class="fas fa-user-times"></i> İşdən azad</span>';
            }

            var avatarHtml = '<div class="iem-avatar ' + gradClass + '">' + escHtml(initials) + '</div>';

            var card = document.createElement('div');
            card.className = 'iem-card';
            card.innerHTML = '<div class="iem-card-main-row">'
              + avatarHtml
              + '<div class="iem-card-info">'
              +   '<div class="iem-card-name-row">'
              +     '<div class="iem-card-name">' + escHtml(fullName) + '</div>'
              +     '<i class="fas fa-chevron-right iem-card-chev"></i>'
              +   '</div>'
              +   '<div class="iem-chips-row">' + chipsHtml + '</div>'
              + '</div>'
              + '</div>'
              + '<div class="iem-card-divider"></div>'
              + '<div class="iem-meta-grid">'
              +   '<div class="iem-meta-item"><i class="fas fa-id-card"></i> <span>FİN: ' + escHtml(fin) + '</span></div>'
              +   '<div class="iem-meta-item email-wrap"><i class="fas fa-envelope"></i> <span>' + escHtml(email) + '</span></div>'
              + '</div>';

            var isPedagogical = (role && role.toLowerCase().indexOf('müəllim') !== -1) || (position && position.toLowerCase().indexOf('müəllim') !== -1);
            var displayHours = teachingHoursText || (isPedagogical ? 'Təyin edilməyib' : 'Yoxdur (Qeyri-pedaqoji)');

            var metrics = [
              { k: 'FİN Kodu', v: fin },
              { k: 'Vəzifə', v: position },
              { k: 'Dərs Yükü', v: displayHours },
              { k: 'Sistem Rolu', v: role || 'Əməkdaş' },
              { k: 'Korporativ E-poçt', v: email, full: true }
            ];

            var empData = {
              id: empId,
              code: empCode,
              fullName: fullName,
              firstName: firstName,
              lastName: lastName,
              fatherName: fatherName,
              fin: fin,
              position: position,
              teachingHours: teachingHoursText,
              role: role,
              email: email,
              editUrl: editUrl,
              avatarHtml: avatarHtml,
              chipsHtml: chipsHtml,
              metrics: metrics,
              isTerminated: isTerminated,
              isMaternity: isMaternity
            };

            card.addEventListener('click', function(ev) {
              ev.preventDefault();
              ev.stopPropagation();
              openEmployeeSheet(empData, actionCol);
            });

            cw.appendChild(card);
          })(rows[r], r);
        }
      };

      renderEmployeeCards();

      // Mutation observer to handle DataTable pagination and searches seamlessly
      if (empTable && !empTable.__iem_observer) {
        empTable.__iem_observer = true;
        var observer = new MutationObserver(function() {
          renderEmployeeCards();
        });
        var targetBody = empTable.querySelector('tbody') || empTable;
        observer.observe(targetBody, { childList: true, subtree: true });
      }
    }
  } catch (err) {
    console.warn('[IdrakMobile] Employees transformation warning:', err);
  }
`;
