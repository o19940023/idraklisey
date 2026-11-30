/**
 * ============================================================================
 * 2026-2027 FLAGSHIP MOBILE "DAVAMİYYƏT TƏQVİMİ" MODULE
 * Covers all pages, calendars, matrices & controls under Attendance & Calendar:
 *  1. /panel/attendances (Aylıq Davamiyyət Cədvəli, Təqvim Matrisi, Ayın Kilidlənməsi)
 *  2. /panel/teqvims (İstehsalat Təqvimləri, İş Rejimləri, Qrup Bayram Günləri)
 *  3. /panel/teqvim_days & /panel/teqvims/days (Təqvim Günləri, İstirahət & Bayram)
 *
 * Full Native iOS / Android Experience:
 *  - Deep Midnight Navy curved header (#081028 -> #10204A, border-radius 26px)
 *  - Interactive Month & Year Navigator (< Noyabr 2026 >) with instant live fetch
 *  - Dual View Mode: Native Employee Attendance Cards with 31-Day Mini-Calendar
 *    Strip & Interactive Day Bottom Sheet Editor + Compact Scrollable Table
 *  - Month Lock/Unlock status badge & proxy trigger
 *  - Touch-friendly 4-KPI monthly summary badges per employee (Hours, Overtime, Days)
 *  - Production Calendar & Days native card builders
 *  - Safe Area clearance, smooth gestures, and zero-flash before first paint
 * ============================================================================
 */

export const ATTENDANCE_MOBILE_CSS = `
  /* ── 1. GLOBAL CANVAS & LAYOUT RESET ── */
  html.idrak-attendance-route,
  body.idrak-attendance-page-active,
  body.idrak-attendance-page-active .main-content,
  body.idrak-attendance-page-active .page-content,
  .idrak-attendance-page {
    padding-top: 0 !important;
    margin-top: 0 !important;
    padding-left: 0 !important;
    padding-right: 0 !important;
    background: #F4F7FC !important;
  }

  html.idrak-attendance-route .container-fluid,
  body.idrak-attendance-page-active .container-fluid,
  .idrak-attendance-page > .container-fluid {
    padding: 0 12px calc(96px + env(safe-area-inset-bottom, 20px)) 12px !important;
    margin-top: 0 !important;
    max-width: 100% !important;
  }

  /* Hide raw desktop headers, breadcrumbs, and raw desktop filter bar controls */
  .idrak-attendance-page .page-title-box,
  .idrak-attendance-page .row:has(.page-title-box),
  .idrak-attendance-page .page-title-right,
  .idrak-attendance-page .dataTables_length,
  .idrak-attendance-page .dataTables_filter,
  .idrak-attendance-page .dataTables_info,
  .idrak-attendance-page .dataTables_paginate {
    display: none !important;
  }

  /* Hide raw desktop tables on teqvims pages while cards are active */
  .idrak-attendance-page table#teqvims,
  .idrak-attendance-page table#teqvimDays,
  .idrak-attendance-page .card:has(#teqvims) table,
  .idrak-attendance-page .card:has(#teqvimDays) table {
    display: none !important;
    height: 0 !important;
  }

  .idrak-attendance-page .card:has(#teqvims),
  .idrak-attendance-page .card:has(#teqvimDays) {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    margin: 0 !important;
    padding: 0 !important;
  }

  .idrak-attendance-page .card:has(#teqvims) > .card-body,
  .idrak-attendance-page .card:has(#teqvimDays) > .card-body {
    padding: 0 !important;
    background: transparent !important;
  }

  /* ── 2. SEAMLESS DEEP MIDNIGHT NAVY CURVED HEADER ── */
  #idrak-att-dark-header {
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
    gap: 12px !important;
    color: #FFFFFF !important;
  }

  .iatt-top-row {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
  }

  .iatt-brand-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    background: rgba(255, 255, 255, 0.1) !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    color: #E2E8F0 !important;
    border-radius: 999px !important;
    padding: 4px 10px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
  }

  .iatt-brand-pill i {
    color: #34D399 !important;
    font-size: 12px !important;
  }

  .iatt-top-actions {
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
  }

  .iatt-btn-lock {
    background: rgba(245, 158, 11, 0.2) !important;
    color: #FBBF24 !important;
    border: 1px solid rgba(245, 158, 11, 0.4) !important;
    border-radius: 10px !important;
    padding: 6px 10px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 4px !important;
    cursor: pointer !important;
  }

  .iatt-btn-lock.locked {
    background: rgba(16, 185, 129, 0.2) !important;
    color: #34D399 !important;
    border-color: rgba(16, 185, 129, 0.4) !important;
  }

  .iatt-btn-icon {
    width: 34px !important;
    height: 34px !important;
    border-radius: 10px !important;
    background: rgba(255, 255, 255, 0.08) !important;
    border: 1px solid rgba(255, 255, 255, 0.14) !important;
    color: #E2E8F0 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 13px !important;
    cursor: pointer !important;
  }

  .iatt-btn-icon:active {
    background: rgba(255, 255, 255, 0.18) !important;
  }

  /* Month & Year Navigator */
  .iatt-month-navigator {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    background: rgba(255, 255, 255, 0.08) !important;
    border: 1px solid rgba(255, 255, 255, 0.14) !important;
    border-radius: 14px !important;
    padding: 6px 10px !important;
  }

  .iatt-nav-arrow {
    width: 32px !important;
    height: 32px !important;
    border-radius: 8px !important;
    background: rgba(255, 255, 255, 0.12) !important;
    border: none !important;
    color: #FFFFFF !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 12px !important;
    cursor: pointer !important;
  }

  .iatt-nav-arrow:active {
    background: rgba(255, 255, 255, 0.24) !important;
  }

  .iatt-current-month-display {
    font-size: 15px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    letter-spacing: -0.2px !important;
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
  }

  .iatt-current-month-display .iatt-year-badge {
    background: rgba(255, 255, 255, 0.16) !important;
    padding: 2px 7px !important;
    border-radius: 6px !important;
    font-size: 12px !important;
    font-weight: 700 !important;
  }

  /* Segmented Quick Switcher Tabs */
  .iatt-tabs-container {
    display: flex !important;
    gap: 6px !important;
    background: rgba(255, 255, 255, 0.06) !important;
    padding: 3px !important;
    border-radius: 14px !important;
    border: 1px solid rgba(255, 255, 255, 0.1) !important;
    overflow-x: auto !important;
    scrollbar-width: none !important;
    -webkit-overflow-scrolling: touch !important;
  }

  .iatt-tabs-container::-webkit-scrollbar {
    display: none !important;
  }

  .iatt-tab-item {
    flex: 1 !important;
    min-width: 90px !important;
    padding: 6px 8px !important;
    border-radius: 11px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    text-align: center !important;
    color: rgba(255, 255, 255, 0.72) !important;
    text-decoration: none !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 5px !important;
    white-space: nowrap !important;
    transition: all 0.18s ease !important;
  }

  .iatt-tab-item.active {
    background: #FFFFFF !important;
    color: #0F172A !important;
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.18) !important;
  }

  .iatt-tab-item.active i {
    color: #059669 !important;
  }

  /* Search & Controls Row */
  .iatt-controls-row {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
  }

  .iatt-search-wrapper {
    position: relative !important;
    flex: 1 !important;
  }

  .iatt-search-input {
    width: 100% !important;
    height: 38px !important;
    box-sizing: border-box !important;
    background: rgba(255, 255, 255, 0.1) !important;
    border: 1px solid rgba(255, 255, 255, 0.18) !important;
    border-radius: 12px !important;
    padding: 0 12px 0 36px !important;
    color: #FFFFFF !important;
    font-size: 12.5px !important;
    outline: none !important;
  }

  .iatt-search-input::placeholder {
    color: rgba(255, 255, 255, 0.45) !important;
  }

  .iatt-search-icon {
    position: absolute !important;
    left: 12px !important;
    top: 50% !important;
    transform: translateY(-50%) !important;
    color: rgba(255, 255, 255, 0.5) !important;
    font-size: 12px !important;
    pointer-events: none !important;
  }

  /* View Mode Toggle: Cards vs Table */
  .iatt-view-mode-toggle {
    display: flex !important;
    background: rgba(255, 255, 255, 0.1) !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    border-radius: 10px !important;
    padding: 2px !important;
    flex-shrink: 0 !important;
  }

  .iatt-view-mode-btn {
    border: none !important;
    background: transparent !important;
    color: rgba(255, 255, 255, 0.7) !important;
    padding: 5px 8px !important;
    border-radius: 8px !important;
    font-size: 12px !important;
    cursor: pointer !important;
  }

  .iatt-view-mode-btn.active {
    background: #FFFFFF !important;
    color: #0F172A !important;
  }

  /* ── 3. COLLAPSIBLE LEGEND BAR ── */
  #idrak-att-legend-drawer {
    background: #FFFFFF !important;
    border-radius: 14px !important;
    border: 1px solid #E2E8F0 !important;
    padding: 10px 12px !important;
    margin-bottom: 12px !important;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04) !important;
    display: none !important;
  }

  #idrak-att-legend-drawer.open {
    display: block !important;
  }

  .iatt-legend-grid {
    display: grid !important;
    grid-template-columns: repeat(2, 1fr) !important;
    gap: 6px 12px !important;
  }

  .iatt-legend-item {
    display: flex !important;
    align-items: center !important;
    gap: 7px !important;
    font-size: 11.5px !important;
    color: #334155 !important;
    font-weight: 600 !important;
  }

  .iatt-legend-badge {
    min-width: 32px !important;
    padding: 2px 6px !important;
    border-radius: 6px !important;
    font-size: 10px !important;
    font-weight: 800 !important;
    text-align: center !important;
    display: inline-block !important;
    color: #FFFFFF !important;
  }

  /* ── 4. EMPLOYEE ATTENDANCE CARDS CONTAINER ── */
  #idrak-att-cards-container {
    display: flex !important;
    flex-direction: column !important;
    gap: 12px !important;
    width: 100% !important;
    box-sizing: border-box !important;
  }

  .idrak-att-card {
    background: #FFFFFF !important;
    border-radius: 18px !important;
    border: 1px solid #E2E8F0 !important;
    box-shadow: 0 2px 10px rgba(15, 23, 42, 0.04) !important;
    padding: 14px !important;
    box-sizing: border-box !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
    position: relative !important;
    overflow: hidden !important;
  }

  .idrak-att-card-header {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
  }

  .iatt-emp-info {
    display: flex !important;
    align-items: center !important;
    gap: 10px !important;
    min-width: 0 !important;
    flex: 1 !important;
  }

  .iatt-emp-avatar {
    width: 38px !important;
    height: 38px !important;
    border-radius: 12px !important;
    background: #ECFDF5 !important;
    color: #059669 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 15px !important;
    font-weight: 800 !important;
    flex-shrink: 0 !important;
    border: 1px solid #A7F3D0 !important;
  }

  .iatt-emp-titles {
    display: flex !important;
    flex-direction: column !important;
    min-width: 0 !important;
  }

  .iatt-emp-name {
    font-size: 14px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.25 !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .iatt-emp-pos {
    font-size: 11px !important;
    font-weight: 600 !important;
    color: #64748B !important;
    margin-top: 1px !important;
  }

  /* 4-KPI Monthly Summary Grid */
  .iatt-kpi-grid {
    display: grid !important;
    grid-template-columns: repeat(4, 1fr) !important;
    gap: 6px !important;
    background: #F8FAFC !important;
    border-radius: 12px !important;
    padding: 8px 6px !important;
    border: 1px solid #F1F5F9 !important;
  }

  .iatt-kpi-item {
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    text-align: center !important;
  }

  .iatt-kpi-label {
    font-size: 9.5px !important;
    font-weight: 700 !important;
    color: #64748B !important;
    text-transform: uppercase !important;
    letter-spacing: 0.2px !important;
  }

  .iatt-kpi-val {
    font-size: 12.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    margin-top: 2px !important;
  }

  .iatt-kpi-val.highlight-green {
    color: #059669 !important;
  }

  .iatt-kpi-val.highlight-amber {
    color: #D97706 !important;
  }

  /* Horizontal 31-Day Mini-Calendar Scroll Strip */
  .iatt-days-strip {
    display: flex !important;
    gap: 6px !important;
    overflow-x: auto !important;
    scrollbar-width: none !important;
    -webkit-overflow-scrolling: touch !important;
    padding: 4px 2px !important;
  }

  .iatt-days-strip::-webkit-scrollbar {
    display: none !important;
  }

  .iatt-day-pill {
    min-width: 36px !important;
    width: 36px !important;
    border-radius: 10px !important;
    padding: 4px 2px !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: center !important;
    border: 1px solid #E2E8F0 !important;
    background: #FFFFFF !important;
    cursor: pointer !important;
    transition: transform 0.12s ease !important;
    flex-shrink: 0 !important;
  }

  .iatt-day-pill:active {
    transform: scale(0.92) !important;
  }

  .iatt-day-dow {
    font-size: 9px !important;
    font-weight: 600 !important;
    color: #64748B !important;
  }

  .iatt-day-num {
    font-size: 12px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.2 !important;
  }

  .iatt-day-badge {
    margin-top: 2px !important;
    padding: 1px 3px !important;
    border-radius: 4px !important;
    font-size: 8.5px !important;
    font-weight: 800 !important;
    line-height: 1 !important;
    text-align: center !important;
  }

  /* Day Pill Status Colors */
  .iatt-day-pill.status-W {
    border-color: #A7F3D0 !important;
    background: #F0FDF4 !important;
  }
  .iatt-day-pill.status-W .iatt-day-badge {
    background: #10B981 !important;
    color: #FFFFFF !important;
  }

  .iatt-day-pill.status-I {
    border-color: #CBD5E1 !important;
    background: #F8FAFC !important;
  }
  .iatt-day-pill.status-I .iatt-day-badge {
    background: #475569 !important;
    color: #FFFFFF !important;
  }

  .iatt-day-pill.status-B {
    border-color: #FECACA !important;
    background: #FEF2F2 !important;
  }
  .iatt-day-pill.status-B .iatt-day-badge {
    background: #DC2626 !important;
    color: #FFFFFF !important;
  }

  .iatt-day-pill.status-S {
    border-color: #FDE68A !important;
    background: #FFFBEB !important;
  }
  .iatt-day-pill.status-S .iatt-day-badge {
    background: #F59E0B !important;
    color: #FFFFFF !important;
  }

  .iatt-day-pill.status-WE {
    border-color: #A5F3FC !important;
    background: #ECFEFF !important;
  }
  .iatt-day-pill.status-WE .iatt-day-badge {
    background: #06B6D4 !important;
    color: #FFFFFF !important;
  }

  .iatt-day-pill.status-ME,
  .iatt-day-pill.status-V {
    border-color: #FDE68A !important;
    background: #FFFBEB !important;
  }
  .iatt-day-pill.status-ME .iatt-day-badge,
  .iatt-day-pill.status-V .iatt-day-badge {
    background: #D97706 !important;
    color: #FFFFFF !important;
  }

  .iatt-day-pill.status-BL {
    border-color: #FECACA !important;
    background: #FEF2F2 !important;
  }
  .iatt-day-pill.status-BL .iatt-day-badge {
    background: #EF4444 !important;
    color: #FFFFFF !important;
  }

  .iatt-day-pill.status-EZ,
  .iatt-day-pill.status-E {
    border-color: #BFDBFE !important;
    background: #EFF6FF !important;
  }
  .iatt-day-pill.status-EZ .iatt-day-badge,
  .iatt-day-pill.status-E .iatt-day-badge {
    background: #2563EB !important;
    color: #FFFFFF !important;
  }

  .iatt-day-pill.status-XTM,
  .iatt-day-pill.status-T {
    border-color: #E2E8F0 !important;
    background: #F1F5F9 !important;
    opacity: 0.7 !important;
  }
  .iatt-day-pill.status-XTM .iatt-day-badge,
  .iatt-day-pill.status-T .iatt-day-badge {
    background: #721c24 !important;
    color: #FFFFFF !important;
  }

  /* ── 5. NATIVE DAY ATTENDANCE BOTTOM SHEET (#iatt-day-modal) ── */
  #iatt-day-modal-overlay {
    position: fixed !important;
    inset: 0 !important;
    background: rgba(15, 23, 42, 0.6) !important;
    backdrop-filter: blur(4px) !important;
    z-index: 1060 !important;
    display: none !important;
    align-items: flex-end !important;
    justify-content: center !important;
  }

  #iatt-day-modal-overlay.open {
    display: flex !important;
  }

  #iatt-day-modal-sheet {
    background: #FFFFFF !important;
    border-radius: 24px 24px 0 0 !important;
    width: 100% !important;
    max-width: 520px !important;
    padding: 16px 18px calc(18px + env(safe-area-inset-bottom, 20px)) 18px !important;
    box-sizing: border-box !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 14px !important;
    box-shadow: 0 -8px 30px rgba(0, 0, 0, 0.2) !important;
    animation: iattSlideUp 0.22s ease-out !important;
  }

  @keyframes iattSlideUp {
    from { transform: translateY(100%); }
    to { transform: translateY(0); }
  }

  .iatt-sheet-header {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
  }

  .iatt-sheet-title {
    font-size: 16px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    margin: 0 !important;
  }

  .iatt-sheet-subtitle {
    font-size: 11.5px !important;
    color: #64748B !important;
    margin: 2px 0 0 0 !important;
  }

  .iatt-sheet-close {
    width: 32px !important;
    height: 32px !important;
    border-radius: 10px !important;
    background: #F1F5F9 !important;
    border: none !important;
    color: #64748B !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 14px !important;
  }

  /* Status Chips Grid in Sheet */
  .iatt-status-chips-grid {
    display: grid !important;
    grid-template-columns: repeat(2, 1fr) !important;
    gap: 8px !important;
  }

  .iatt-status-chip {
    padding: 10px 12px !important;
    border-radius: 12px !important;
    border: 1px solid #E2E8F0 !important;
    background: #F8FAFC !important;
    color: #334155 !important;
    font-size: 12.5px !important;
    font-weight: 700 !important;
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
    cursor: pointer !important;
    transition: all 0.15s ease !important;
  }

  .iatt-status-chip.selected {
    background: #EFF6FF !important;
    border-color: #3B82F6 !important;
    color: #1D4ED8 !important;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.16) !important;
  }

  .iatt-status-chip:active {
    transform: scale(0.97) !important;
  }

  /* Hours Stepper in Sheet */
  .iatt-hours-stepper-box {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    background: #F8FAFC !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 14px !important;
    padding: 10px 14px !important;
  }

  .iatt-hours-label {
    font-size: 13px !important;
    font-weight: 700 !important;
    color: #1E293B !important;
  }

  .iatt-hours-controls {
    display: flex !important;
    align-items: center !important;
    gap: 10px !important;
  }

  .iatt-stepper-btn {
    width: 34px !important;
    height: 34px !important;
    border-radius: 10px !important;
    background: #FFFFFF !important;
    border: 1px solid #CBD5E1 !important;
    color: #1E293B !important;
    font-size: 16px !important;
    font-weight: 800 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    cursor: pointer !important;
  }

  .iatt-stepper-btn:active {
    background: #E2E8F0 !important;
  }

  .iatt-hours-val-input {
    width: 60px !important;
    height: 34px !important;
    border-radius: 8px !important;
    border: 1px solid #CBD5E1 !important;
    background: #FFFFFF !important;
    text-align: center !important;
    font-size: 14px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
  }

  .iatt-sheet-save-btn {
    height: 44px !important;
    border-radius: 12px !important;
    background: linear-gradient(135deg, #10B981 0%, #059669 100%) !important;
    color: #FFFFFF !important;
    border: none !important;
    font-size: 14px !important;
    font-weight: 800 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 6px !important;
    cursor: pointer !important;
    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3) !important;
  }

  .iatt-sheet-save-btn:active {
    transform: scale(0.98) !important;
  }

  /* ── 5B. ATTENDANCE CARD HEALTH BAR & ENHANCEMENTS ── */
  .iatt-emp-pct-badge {
    padding: 3px 8px !important;
    border-radius: 8px !important;
    font-size: 11px !important;
    font-weight: 800 !important;
    background: #ECFDF5 !important;
    color: #059669 !important;
    border: 1px solid #A7F3D0 !important;
    white-space: nowrap !important;
  }

  .iatt-health-bar {
    display: flex !important;
    height: 7px !important;
    border-radius: 5px !important;
    overflow: hidden !important;
    background: #F1F5F9 !important;
    width: 100% !important;
    gap: 1.5px !important;
    margin: 2px 0 !important;
  }

  .iatt-health-seg {
    height: 100% !important;
    border-radius: 2px !important;
  }
  .iatt-health-seg.seg-work { background: #10B981 !important; }
  .iatt-health-seg.seg-short { background: #F59E0B !important; }
  .iatt-health-seg.seg-absent { background: #EF4444 !important; }
  .iatt-health-seg.seg-rest { background: #CBD5E1 !important; }
  .iatt-health-seg.seg-trip { background: #3B82F6 !important; }

  .iatt-today-quick-box {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    background: #F8FAFC !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 12px !important;
    padding: 7px 11px !important;
  }

  .iatt-today-left {
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
    font-size: 12px !important;
    color: #334155 !important;
    min-width: 0 !important;
  }

  .iatt-today-dot {
    width: 8px !important;
    height: 8px !important;
    border-radius: 50% !important;
    background: #10B981 !important;
    flex-shrink: 0 !important;
  }

  .iatt-today-badge {
    padding: 2px 6px !important;
    border-radius: 6px !important;
    font-size: 10.5px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    white-space: nowrap !important;
  }

  .iatt-quick-day-btn {
    border: 1px solid #CBD5E1 !important;
    background: #FFFFFF !important;
    border-radius: 8px !important;
    padding: 3px 9px !important;
    font-size: 11px !important;
    font-weight: 700 !important;
    color: #0F172A !important;
    cursor: pointer !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 4px !important;
    flex-shrink: 0 !important;
  }

  .iatt-quick-day-btn:active {
    background: #F1F5F9 !important;
  }

  .iatt-open-cal-btn {
    width: 100% !important;
    box-sizing: border-box !important;
    background: #F0FDF4 !important;
    border: 1px solid #BBF7D0 !important;
    border-radius: 12px !important;
    padding: 9px 12px !important;
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
    color: #166534 !important;
    font-size: 12.5px !important;
    font-weight: 700 !important;
    cursor: pointer !important;
    transition: background 0.15s ease !important;
  }

  .iatt-open-cal-btn:active {
    background: #DCFCE7 !important;
  }

  .iatt-open-cal-btn .iatt-arrow-icon {
    margin-left: auto !important;
    color: #16A34A !important;
    font-size: 11px !important;
  }

  /* ── 5C. FULL MONTH INTERACTIVE CALENDAR MODAL SHEET ── */
  #iatt-calendar-sheet-overlay {
    position: fixed !important;
    top: 0 !important;
    left: 0 !important;
    right: 0 !important;
    bottom: 0 !important;
    background: rgba(8, 16, 40, 0.6) !important;
    backdrop-filter: blur(4px) !important;
    z-index: 100045 !important;
    display: none !important;
    align-items: flex-end !important;
  }

  #iatt-calendar-sheet-overlay.open {
    display: flex !important;
  }

  #iatt-calendar-sheet-content {
    background: #FFFFFF !important;
    width: 100% !important;
    border-radius: 24px 24px 0 0 !important;
    padding: 16px 16px calc(24px + env(safe-area-inset-bottom, 20px)) 16px !important;
    box-sizing: border-box !important;
    max-height: 85vh !important;
    overflow-y: auto !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 12px !important;
    animation: iattSlideUp 0.22s ease-out !important;
  }

  .iatt-cal-weekdays {
    display: grid !important;
    grid-template-columns: repeat(7, 1fr) !important;
    text-align: center !important;
    font-size: 11px !important;
    font-weight: 700 !important;
    color: #64748B !important;
    padding-bottom: 6px !important;
    border-bottom: 1px solid #E2E8F0 !important;
  }

  .iatt-cal-grid {
    display: grid !important;
    grid-template-columns: repeat(7, 1fr) !important;
    gap: 6px !important;
  }

  .iatt-cal-cell {
    border-radius: 10px !important;
    border: 1px solid #E2E8F0 !important;
    background: #FFFFFF !important;
    padding: 6px 2px !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: center !important;
    cursor: pointer !important;
    min-height: 48px !important;
    box-sizing: border-box !important;
    transition: transform 0.12s ease !important;
  }

  .iatt-cal-cell:active {
    transform: scale(0.92) !important;
  }

  .iatt-cal-cell-num {
    font-size: 12px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1 !important;
  }

  .iatt-cal-cell-badge {
    margin-top: 3px !important;
    padding: 1.5px 4px !important;
    border-radius: 4px !important;
    font-size: 8.5px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    line-height: 1 !important;
    text-align: center !important;
  }

  /* ── 6. PRODUCTION CALENDARS NATIVE CARDS (/panel/teqvims) ── */
  .idrak-teqvim-card {
    background: #FFFFFF !important;
    border-radius: 18px !important;
    border: 1px solid #E2E8F0 !important;
    box-shadow: 0 2px 10px rgba(15, 23, 42, 0.04) !important;
    padding: 14px !important;
    box-sizing: border-box !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
    position: relative !important;
  }

  .idrak-teqvim-card::before {
    content: '' !important;
    position: absolute !important;
    left: 0 !important;
    top: 0 !important;
    bottom: 0 !important;
    width: 4.5px !important;
    background: #10B981 !important;
  }

  /* Filter Sheet */
  #idrak-att-filter-drawer {
    background: #FFFFFF !important;
    border-radius: 18px !important;
    border: 1px solid #E2E8F0 !important;
    box-shadow: 0 4px 20px rgba(15, 23, 42, 0.08) !important;
    padding: 14px !important;
    margin-bottom: 12px !important;
    display: none !important;
  }

  #idrak-att-filter-drawer.open {
    display: block !important;
  }
`;

export const ATTENDANCE_MOBILE_JS = `
  (function () {
    console.log('[IDRAK-MOBILE] Initializing Flagship Attendance & Calendar Module...');

    var path = window.location.pathname || '';
    var isAttendancePage = path.includes('/attendances');
    var isTeqvimsPage = path.includes('/teqvims') && !path.includes('/days');
    var isTeqvimDaysPage = path.includes('/teqvims/days') || path.includes('/teqvim_days');

    if (!isAttendancePage && !isTeqvimsPage && !isTeqvimDaysPage) {
      return;
    }

    document.documentElement.classList.add('idrak-attendance-route');
    document.body.classList.add('idrak-attendance-page-active', 'idrak-attendance-page');

    var monthNames = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'İyun', 'İyul', 'Avqust', 'Sentyabr', 'Oktabr', 'Noyabr', 'Dekabr'];

    // ── STEP 1: INJECT DEEP MIDNIGHT NAVY HEADER ──
    function injectHeader() {
      if (document.getElementById('idrak-att-dark-header')) return;

      var container = document.querySelector('.page-content > .container-fluid');
      if (!container) return;

      var header = document.createElement('div');
      header.id = 'idrak-att-dark-header';

      var topActionsHtml = '';
      if (isAttendancePage) {
        topActionsHtml =
          '<button type="button" class="iatt-btn-lock" id="idrak-att-lock-btn" title="Ayı kilidlə"><i class="fas fa-lock"></i> <span id="idrak-lock-text">Kilid</span></button>' +
          '<button type="button" class="iatt-btn-icon" id="idrak-att-export-btn" title="Excelə ixrac"><i class="fas fa-file-export"></i></button>' +
          '<button type="button" class="iatt-btn-icon" id="idrak-att-legend-toggle" title="İşarələrin izahı"><i class="fas fa-info-circle"></i></button>' +
          '<button type="button" class="iatt-btn-icon" id="idrak-att-filter-toggle" title="Filtrlər"><i class="fas fa-filter"></i></button>';
      } else {
        topActionsHtml =
          '<button type="button" class="iatt-btn-icon" id="idrak-att-filter-toggle" title="Filtrlər"><i class="fas fa-filter"></i></button>';
      }

      var currentYear = new Date().getFullYear();
      var currentMonth = new Date().getMonth() + 1;

      var yearSelect = document.getElementById('filter-year');
      if (yearSelect && yearSelect.value) {
        currentYear = parseInt(yearSelect.value, 10);
      }
      var monthSelect = document.getElementById('filter-month');
      if (monthSelect && monthSelect.value) {
        currentMonth = parseInt(monthSelect.value, 10);
      }

      var monthNavHtml = '';
      if (isAttendancePage) {
        monthNavHtml =
          '<div class="iatt-month-navigator">' +
            '<button type="button" class="iatt-nav-arrow" id="iatt-prev-month"><i class="fas fa-chevron-left"></i></button>' +
            '<div class="iatt-current-month-display">' +
              '<span id="iatt-month-text">' + monthNames[currentMonth - 1] + '</span>' +
              '<span class="iatt-year-badge" id="iatt-year-text">' + currentYear + '</span>' +
            '</div>' +
            '<button type="button" class="iatt-nav-arrow" id="iatt-next-month"><i class="fas fa-chevron-right"></i></button>' +
          '</div>';
      }

      header.innerHTML =
        '<div class="iatt-top-row">' +
          '<div class="iatt-brand-pill"><i class="fas fa-calendar-check"></i> Davamiyyət Təqvimi</div>' +
          '<div class="iatt-top-actions">' + topActionsHtml + '</div>' +
        '</div>' +
        monthNavHtml +
        '<div class="iatt-tabs-container">' +
          '<a href="/panel/employee/attendances" class="iatt-tab-item ' + (isAttendancePage ? 'active' : '') + '"><i class="fas fa-calendar-alt"></i> Davamiyyət</a>' +
          '<a href="/panel/teqvim/teqvims" class="iatt-tab-item ' + (isTeqvimsPage ? 'active' : '') + '"><i class="fas fa-business-time"></i> Təqvimlər</a>' +
          '<a href="/panel/teqvim/teqvim_days" class="iatt-tab-item ' + (isTeqvimDaysPage ? 'active' : '') + '"><i class="fas fa-calendar-day"></i> Günlər</a>' +
        '</div>' +
        '<div class="iatt-controls-row">' +
          '<div class="iatt-search-wrapper">' +
            '<i class="fas fa-search iatt-search-icon"></i>' +
            '<input type="text" class="iatt-search-input" id="idrak-att-search" placeholder="İşçi adına və ya vəzifəyə görə axtar...">' +
          '</div>' +
          (isAttendancePage ?
            '<div class="iatt-view-mode-toggle">' +
              '<button type="button" class="iatt-view-mode-btn active" id="iatt-mode-cards" title="Kart Görünüşü"><i class="fas fa-th-large"></i></button>' +
              '<button type="button" class="iatt-view-mode-btn" id="iatt-mode-table" title="Geniş Cədvəl"><i class="fas fa-table"></i></button>' +
            '</div>' : '') +
        '</div>';

      container.insertBefore(header, container.firstChild);

      // Inject Interactive Legend Bar
      if (isAttendancePage) {
        injectLegendDrawer(container, header);
      }

      // Wire Month Navigator Arrows
      var prevBtn = document.getElementById('iatt-prev-month');
      var nextBtn = document.getElementById('iatt-next-month');

      if (prevBtn) {
        prevBtn.addEventListener('click', function () {
          changeMonth(-1);
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          changeMonth(1);
        });
      }

      // Wire Header Lock & Export Buttons
      var lockBtnProxy = document.getElementById('idrak-att-lock-btn');
      if (lockBtnProxy) {
        lockBtnProxy.addEventListener('click', function () {
          var realLockBtn = document.getElementById('lock-btn');
          if (realLockBtn) realLockBtn.click();
        });
      }

      var exportBtnProxy = document.getElementById('idrak-att-export-btn');
      if (exportBtnProxy) {
        exportBtnProxy.addEventListener('click', function () {
          var realExportBtn = document.getElementById('export-btn');
          if (realExportBtn) realExportBtn.click();
        });
      }

      var legendToggle = document.getElementById('idrak-att-legend-toggle');
      if (legendToggle) {
        legendToggle.addEventListener('click', function () {
          var drawer = document.getElementById('idrak-att-legend-drawer');
          if (drawer) drawer.classList.toggle('open');
        });
      }

      var filterToggle = document.getElementById('idrak-att-filter-toggle');
      if (filterToggle) {
        filterToggle.addEventListener('click', function () {
          var drawer = document.getElementById('idrak-att-filter-drawer');
          if (drawer) drawer.classList.toggle('open');
        });
      }

      // Wire View Mode Switcher
      var btnCards = document.getElementById('iatt-mode-cards');
      var btnTable = document.getElementById('iatt-mode-table');
      if (btnCards && btnTable) {
        btnCards.addEventListener('click', function () {
          btnCards.classList.add('active');
          btnTable.classList.remove('active');
          var cardsList = document.getElementById('idrak-att-cards-container');
          var tableWrap = document.querySelector('.attendance-table-wrapper');
          if (cardsList) cardsList.style.display = 'flex';
          if (tableWrap) tableWrap.style.display = 'none';
        });

        btnTable.addEventListener('click', function () {
          btnTable.classList.add('active');
          btnCards.classList.remove('active');
          var cardsList = document.getElementById('idrak-att-cards-container');
          var tableWrap = document.querySelector('.attendance-table-wrapper');
          if (cardsList) cardsList.style.display = 'none';
          if (tableWrap) tableWrap.style.display = 'block';
        });
      }

      // Instant Search Filter
      var searchInput = document.getElementById('idrak-att-search');
      if (searchInput) {
        searchInput.addEventListener('input', function (e) {
          var term = (e.target.value || '').toLowerCase().trim();
          filterAttendanceCards(term);
        });
      }

      // Adapt Filter Form into drawer
      adaptFilterForm(container, header);
      injectDayModal();
    }

    // ── STEP 2: MONTH NAVIGATION LOGIC ──
    function changeMonth(delta) {
      var monthSelect = document.getElementById('filter-month');
      var yearSelect = document.getElementById('filter-year');
      if (!monthSelect || !yearSelect) return;

      var currentMonth = parseInt(monthSelect.value, 10);
      var currentYear = parseInt(yearSelect.value, 10);

      currentMonth += delta;
      if (currentMonth > 12) {
        currentMonth = 1;
        currentYear++;
      } else if (currentMonth < 1) {
        currentMonth = 12;
        currentYear--;
      }

      monthSelect.value = currentMonth;
      yearSelect.value = currentYear;

      // Update Header Text
      var mText = document.getElementById('iatt-month-text');
      var yText = document.getElementById('iatt-year-text');
      if (mText) mText.textContent = monthNames[currentMonth - 1];
      if (yText) yText.textContent = currentYear;

      // Trigger server fetch
      var filterBtn = document.getElementById('filter-btn');
      if (filterBtn) filterBtn.click();
    }

    // ── STEP 3: INJECT COMPACT LEGEND DRAWER ──
    function injectLegendDrawer(container, header) {
      if (document.getElementById('idrak-att-legend-drawer')) return;

      var drawer = document.createElement('div');
      drawer.id = 'idrak-att-legend-drawer';
      drawer.innerHTML =
        '<div class="iatt-legend-grid">' +
          '<div class="iatt-legend-item"><span class="iatt-legend-badge" style="background:#10B981;">W</span> İş günü (Work)</div>' +
          '<div class="iatt-legend-item"><span class="iatt-legend-badge" style="background:#475569;">I</span> İstirahət (Rest)</div>' +
          '<div class="iatt-legend-item"><span class="iatt-legend-badge" style="background:#DC2626;">B</span> Bayram günü</div>' +
          '<div class="iatt-legend-item"><span class="iatt-legend-badge" style="background:#F59E0B;">S</span> Qısaldılmış iş</div>' +
          '<div class="iatt-legend-item"><span class="iatt-legend-badge" style="background:#06B6D4;">WE</span> Həftə sonu iş</div>' +
          '<div class="iatt-legend-item"><span class="iatt-legend-badge" style="background:#D97706;">ME</span> Məzuniyyət</div>' +
          '<div class="iatt-legend-item"><span class="iatt-legend-badge" style="background:#EF4444;">BL</span> Xəstəlik (Bülleten)</div>' +
          '<div class="iatt-legend-item"><span class="iatt-legend-badge" style="background:#2563EB;">EZ</span> Ezamiyyət</div>' +
        '</div>';

      header.parentNode.insertBefore(drawer, header.nextSibling);
    }

    // ── STEP 4: ADAPT FILTER FORM INTO DRAWER ──
    function adaptFilterForm(container, header) {
      if (document.getElementById('idrak-att-filter-drawer')) return;

      var filterForm = document.querySelector('.card:has(#filter-btn), .filter-area, form#filter-form');
      if (!filterForm) return;

      var drawer = document.createElement('div');
      drawer.id = 'idrak-att-filter-drawer';

      filterForm.parentNode.insertBefore(drawer, filterForm);
      drawer.appendChild(filterForm);
    }

    // ── STEP 5: BUILD EMPLOYEE ATTENDANCE CARDS ──
    function buildAttendanceCards() {
      var table = document.querySelector('.attendance-table');
      if (!table) return;

      var container = document.getElementById('attendance-table-container');
      if (!container) return;

      var listId = 'idrak-att-cards-container';
      var list = document.getElementById(listId);
      if (!list) {
        list = document.createElement('div');
        list.id = listId;
        container.insertBefore(list, container.firstChild);
      }

      // Keep underlying table hidden in Cards mode
      var tableWrap = document.querySelector('.attendance-table-wrapper');
      var isCardsMode = !document.getElementById('iatt-mode-table') || !document.getElementById('iatt-mode-table').classList.contains('active');
      if (tableWrap) {
        tableWrap.style.display = isCardsMode ? 'none' : 'block';
      }

      // Parse headers (Days of month)
      var thDays = table.querySelectorAll('thead tr th');
      var dayHeaders = [];
      thDays.forEach(function (th) {
        var dNum = th.querySelector('.day-number');
        var dHdr = th.querySelector('.day-header');
        if (dNum && dHdr) {
          dayHeaders.push({
            num: dNum.textContent.trim(),
            dow: dHdr.textContent.trim(),
          });
        }
      });

      var rows = table.querySelectorAll('tbody tr');
      if (!rows.length) return;

      var todayObj = new Date();
      var todayDayNum = todayObj.getDate();

      var cardsHtml = '';
      rows.forEach(function (row, rowIdx) {
        var empCell = row.querySelector('td.sticky-col, td:first-child');
        if (!empCell) return;

        var empStrong = empCell.querySelector('strong');
        var empSmall = empCell.querySelector('small');
        var empName = empStrong ? empStrong.textContent.trim() : 'Əməkdaş';
        var empPos = empSmall ? empSmall.textContent.trim() : '—';

        // Summary Totals
        var workedHours = row.querySelector('.total-worked-hours') ? row.querySelector('.total-worked-hours').textContent.trim() : '0.00';
        var overtimeHours = row.querySelector('.total-overtime-hours') ? row.querySelector('.total-overtime-hours').textContent.trim() : '0.00';
        var workedDays = row.querySelector('.worked-days-count') ? row.querySelector('.worked-days-count').textContent.trim() : '0';
        var totalDays = row.querySelector('.total-days-count') ? row.querySelector('.total-days-count').textContent.trim() : '0';

        var wDaysNum = parseInt(workedDays, 10) || 0;
        var tDaysNum = parseInt(totalDays, 10) || 1;
        var pct = Math.min(100, Math.round((wDaysNum / (tDaysNum > 0 ? tDaysNum : 1)) * 100));

        // Parse Day Cells
        var dayCells = row.querySelectorAll('td[data-overtime-hours]');
        var healthBarHtml = '<div class="iatt-health-bar">';
        var todayCellIdx = -1;
        var todayStatus = 'I';
        var todayHours = '';
        var todayDate = '';

        dayCells.forEach(function (cell, cellIdx) {
          var select = cell.querySelector('.status-select');
          var status = select ? select.value : 'I';
          var dateKey = select ? select.getAttribute('data-date') : '';
          var hoursInput = cell.querySelector('.worked-hours-input');
          var hours = hoursInput ? hoursInput.value : '';

          var headerInfo = dayHeaders[cellIdx] || { num: (cellIdx + 1).toString(), dow: '—' };
          var dayNum = parseInt(headerInfo.num, 10) || (cellIdx + 1);

          // Seg class for health bar
          var segClass = 'seg-rest';
          if (status === 'W') segClass = 'seg-work';
          else if (status === 'S' || status === 'WE') segClass = 'seg-short';
          else if (status === 'ME' || status === 'V') segClass = 'seg-short';
          else if (status === 'BL' || status === 'B') segClass = 'seg-absent';
          else if (status === 'EZ') segClass = 'seg-trip';

          healthBarHtml += '<div class="iatt-health-seg ' + segClass + '" title="' + dateKey + ': ' + status + '"></div>';

          // Match today or nearest day
          if (dayNum === todayDayNum) {
            todayCellIdx = cellIdx;
            todayStatus = status;
            todayHours = hours;
            todayDate = dateKey;
          }
        });
        healthBarHtml += '</div>';

        // Fallback for today if outside range (use last day)
        if (todayCellIdx === -1 && dayCells.length > 0) {
          todayCellIdx = dayCells.length - 1;
          var lastCell = dayCells[todayCellIdx];
          var lastSel = lastCell.querySelector('.status-select');
          todayStatus = lastSel ? lastSel.value : 'I';
          todayDate = lastSel ? (lastSel.getAttribute('data-date') || '') : '';
          var lastH = lastCell.querySelector('.worked-hours-input');
          todayHours = lastH ? lastH.value : '';
        }

        var statusLabels = {
          'W': 'İş günü',
          'I': 'İstirahət',
          'B': 'Bayram',
          'S': 'Qısaldılmış',
          'WE': 'Həftə sonu iş',
          'ME': 'Məzuniyyət',
          'BL': 'Bülleten (Xəstəlik)',
          'EZ': 'Ezamiyyət',
          'T': 'Təlim',
          'XTM': 'Xitam'
        };
        var curStatusLabel = statusLabels[todayStatus] || todayStatus;

        var statusBadgeColor = '#10B981';
        if (todayStatus === 'I') statusBadgeColor = '#64748B';
        else if (todayStatus === 'B' || todayStatus === 'BL') statusBadgeColor = '#EF4444';
        else if (todayStatus === 'ME' || todayStatus === 'S') statusBadgeColor = '#F59E0B';
        else if (todayStatus === 'EZ') statusBadgeColor = '#3B82F6';

        var todayBoxHtml =
          '<div class="iatt-today-quick-box">' +
            '<div class="iatt-today-left">' +
              '<span class="iatt-today-dot" style="background:' + statusBadgeColor + ';"></span>' +
              '<span><b>Bugün:</b> ' + curStatusLabel + (todayHours ? ' (' + todayHours + ' s)' : '') + '</span>' +
            '</div>' +
            (todayCellIdx >= 0 ? '<button type="button" class="iatt-quick-day-btn" data-row-idx="' + rowIdx + '" data-cell-idx="' + todayCellIdx + '"><i class="fas fa-edit"></i> Dəyiş</button>' : '') +
          '</div>';

        cardsHtml +=
          '<div class="idrak-att-card" data-search-text="' + (empName + ' ' + empPos).toLowerCase() + '">' +
            '<div class="idrak-att-card-header">' +
              '<div class="iatt-emp-info">' +
                '<div class="iatt-emp-avatar">' + (empName ? empName.charAt(0) : 'Ə') + '</div>' +
                '<div class="iatt-emp-titles">' +
                  '<div class="iatt-emp-name">' + empName + '</div>' +
                  '<div class="iatt-emp-pos">' + empPos + '</div>' +
                '</div>' +
              '</div>' +
              '<span class="iatt-emp-pct-badge">' + pct + '% Davamiyyət</span>' +
            '</div>' +
            '<div class="iatt-kpi-grid">' +
              '<div class="iatt-kpi-item">' +
                '<span class="iatt-kpi-label">İş Saatı</span>' +
                '<span class="iatt-kpi-val highlight-green">' + workedHours + ' s</span>' +
              '</div>' +
              '<div class="iatt-kpi-item">' +
                '<span class="iatt-kpi-label">Əlavə Saat</span>' +
                '<span class="iatt-kpi-val highlight-amber">' + overtimeHours + ' s</span>' +
              '</div>' +
              '<div class="iatt-kpi-item">' +
                '<span class="iatt-kpi-label">İş Günü</span>' +
                '<span class="iatt-kpi-val">' + workedDays + '</span>' +
              '</div>' +
              '<div class="iatt-kpi-item">' +
                '<span class="iatt-kpi-label">Cəmi Gün</span>' +
                '<span class="iatt-kpi-val">' + totalDays + '</span>' +
              '</div>' +
            '</div>' +
            healthBarHtml +
            todayBoxHtml +
            '<button type="button" class="iatt-open-cal-btn" data-row-idx="' + rowIdx + '">' +
              '<i class="fas fa-calendar-alt"></i> Aylıq Təqvim & Bütün Günlər (' + dayCells.length + ' gün)' +
              '<i class="fas fa-chevron-right iatt-arrow-icon"></i>' +
            '</button>' +
          '</div>';
      });

      list.innerHTML = cardsHtml;
      injectCalendarSheetModal(table, dayHeaders);
      wireCardEvents(list, table, dayHeaders);
    }

    // ── STEP 5B: INJECT CALENDAR SHEET MODAL ──
    function injectCalendarSheetModal(table, dayHeaders) {
      if (document.getElementById('iatt-calendar-sheet-overlay')) return;

      var overlay = document.createElement('div');
      overlay.id = 'iatt-calendar-sheet-overlay';
      overlay.innerHTML =
        '<div id="iatt-calendar-sheet-content">' +
          '<div class="iatt-sheet-header">' +
            '<div style="display:flex; align-items:center; gap:10px;">' +
              '<div class="iatt-emp-avatar" id="iatt-cal-sheet-avatar">Ə</div>' +
              '<div>' +
                '<h3 class="iatt-sheet-title" id="iatt-cal-sheet-emp-name">Əməkdaş Təqvimi</h3>' +
                '<p class="iatt-sheet-subtitle" id="iatt-cal-sheet-emp-pos">Vəzifə</p>' +
              '</div>' +
            '</div>' +
            '<button type="button" class="iatt-sheet-close" id="iatt-cal-sheet-close"><i class="fas fa-times"></i></button>' +
          '</div>' +
          '<div class="iatt-cal-weekdays">' +
            '<div>B.e</div><div>Ç.a</div><div>Ç</div><div>C.a</div><div>C</div><div>Ş</div><div>B</div>' +
          '</div>' +
          '<div class="iatt-cal-grid" id="iatt-cal-grid-body"></div>' +
        '</div>';

      document.body.appendChild(overlay);

      var closeBtn = document.getElementById('iatt-cal-sheet-close');
      if (closeBtn) {
        closeBtn.onclick = function () {
          overlay.classList.remove('open');
        };
      }
      overlay.onclick = function (e) {
        if (e.target === overlay) {
          overlay.classList.remove('open');
        }
      };
    }

    function openCalendarSheet(rowIdx, table, dayHeaders) {
      var rows = table.querySelectorAll('tbody tr');
      if (!rows[rowIdx]) return;
      var row = rows[rowIdx];

      var empStrong = row.querySelector('td.sticky-col strong, td:first-child strong');
      var empSmall = row.querySelector('td.sticky-col small, td:first-child small');
      var empName = empStrong ? empStrong.textContent.trim() : 'Əməkdaş';
      var empPos = empSmall ? empSmall.textContent.trim() : '—';

      var avatarEl = document.getElementById('iatt-cal-sheet-avatar');
      var nameEl = document.getElementById('iatt-cal-sheet-emp-name');
      var posEl = document.getElementById('iatt-cal-sheet-emp-pos');
      var gridEl = document.getElementById('iatt-cal-grid-body');

      if (avatarEl) avatarEl.textContent = empName ? empName.charAt(0) : 'Ə';
      if (nameEl) nameEl.textContent = empName;
      if (posEl) posEl.textContent = empPos;

      if (!gridEl) return;

      var dayCells = row.querySelectorAll('td[data-overtime-hours]');
      var gridHtml = '';

      // Determine day of week offset for the 1st day of the month
      var firstCell = dayCells[0];
      var firstSelect = firstCell ? firstCell.querySelector('.status-select') : null;
      var firstDate = firstSelect ? firstSelect.getAttribute('data-date') : '';
      var offset = 0;
      if (firstDate) {
        var d = new Date(firstDate);
        var jsDay = d.getDay(); // 0 is Sun, 1 is Mon ... 6 is Sat
        offset = (jsDay + 6) % 7; // Convert to Mon=0 ... Sun=6
      }

      for (var s = 0; s < offset; s++) {
        gridHtml += '<div style="visibility:hidden;"></div>';
      }

      dayCells.forEach(function (cell, cellIdx) {
        var select = cell.querySelector('.status-select');
        var status = select ? select.value : 'I';
        var dateKey = select ? select.getAttribute('data-date') : '';
        var hoursInput = cell.querySelector('.worked-hours-input');
        var hours = hoursInput ? hoursInput.value : '';

        var headerInfo = dayHeaders[cellIdx] || { num: (cellIdx + 1).toString(), dow: '—' };

        var badgeBg = '#10B981';
        if (status === 'I') badgeBg = '#64748B';
        else if (status === 'B' || status === 'BL') badgeBg = '#EF4444';
        else if (status === 'ME' || status === 'S') badgeBg = '#F59E0B';
        else if (status === 'EZ') badgeBg = '#3B82F6';

        gridHtml +=
          '<div class="iatt-cal-cell" data-row-idx="' + rowIdx + '" data-cell-idx="' + cellIdx + '" data-date="' + dateKey + '">' +
            '<span class="iatt-cal-cell-num">' + headerInfo.num + '</span>' +
            '<span class="iatt-cal-cell-badge" style="background:' + badgeBg + ';">' + (hours ? hours + 'h' : status) + '</span>' +
          '</div>';
      });

      gridEl.innerHTML = gridHtml;

      // Wire grid cells
      gridEl.querySelectorAll('.iatt-cal-cell').forEach(function (c) {
        c.onclick = function () {
          var rIdx = parseInt(c.getAttribute('data-row-idx'), 10);
          var cIdx = parseInt(c.getAttribute('data-cell-idx'), 10);
          openDayEditor(rIdx, cIdx, table, dayHeaders);
        };
      });

      var overlay = document.getElementById('iatt-calendar-sheet-overlay');
      if (overlay) overlay.classList.add('open');
    }

    function wireCardEvents(list, table, dayHeaders) {
      // Wire "Aylıq Təqvim & Bütün Günlər" buttons
      list.querySelectorAll('.iatt-open-cal-btn').forEach(function (btn) {
        btn.onclick = function () {
          var rowIdx = parseInt(this.getAttribute('data-row-idx'), 10);
          openCalendarSheet(rowIdx, table, dayHeaders);
        };
      });

      // Wire Today "Dəyiş" buttons
      list.querySelectorAll('.iatt-quick-day-btn').forEach(function (btn) {
        btn.onclick = function (e) {
          e.stopPropagation();
          var rowIdx = parseInt(this.getAttribute('data-row-idx'), 10);
          var cellIdx = parseInt(this.getAttribute('data-cell-idx'), 10);
          openDayEditor(rowIdx, cellIdx, table, dayHeaders);
        };
      });
    }

    function openDayEditor(rowIdx, cellIdx, table, dayHeaders) {
      var rows = table.querySelectorAll('tbody tr');
      if (!rows[rowIdx]) return;
      var cells = rows[rowIdx].querySelectorAll('td[data-overtime-hours]');
      if (!cells[cellIdx]) return;

      var cell = cells[cellIdx];
      var select = cell.querySelector('.status-select');
      var hourInput = cell.querySelector('.worked-hours-input');
      if (!select) return;

      var empStrong = rows[rowIdx].querySelector('td:first-child strong');
      var empName = empStrong ? empStrong.textContent.trim() : 'Əməkdaş';
      var dateKey = select.getAttribute('data-date') || '';

      var overlay = document.getElementById('iatt-day-modal-overlay');
      if (!overlay) return;

      document.getElementById('iatt-modal-date-title').textContent = dateKey;
      document.getElementById('iatt-modal-emp-subtitle').textContent = empName;

      // Select current status chip
      var curStatus = select.value || 'W';
      overlay.querySelectorAll('.iatt-status-chip').forEach(function (c) {
        c.classList.toggle('selected', c.getAttribute('data-status') === curStatus);
      });

      // Set current hours
      var hVal = hourInput ? (hourInput.value || '8') : '8';
      document.getElementById('iatt-modal-hours-input').value = hVal;

      // Wire Save Button to underlying select/input
      var saveBtn = document.getElementById('iatt-modal-save-btn');
      saveBtn.onclick = function () {
        var selectedChip = overlay.querySelector('.iatt-status-chip.selected');
        var newStatus = selectedChip ? selectedChip.getAttribute('data-status') : curStatus;
        var newHours = document.getElementById('iatt-modal-hours-input').value;

        select.value = newStatus;
        if (hourInput) {
          hourInput.value = newHours;
        }

        // Trigger existing system change handler (recalculates and saves via AJAX)
        if (window.jQuery) {
          window.jQuery(select).trigger('change');
        } else {
          select.dispatchEvent(new Event('change', { bubbles: true }));
        }
        overlay.classList.remove('open');

        // Re-render mobile card and refresh sheet if open
        setTimeout(function () {
          buildAttendanceCards();
          var sheetOverlay = document.getElementById('iatt-calendar-sheet-overlay');
          if (sheetOverlay && sheetOverlay.classList.contains('open')) {
            openCalendarSheet(rowIdx, table, dayHeaders);
          }
        }, 300);
      };

      overlay.classList.add('open');
    }

    // ── STEP 6: DAY ATTENDANCE BOTTOM SHEET EDITOR ──
    function injectDayModal() {
      if (document.getElementById('iatt-day-modal-overlay')) return;

      var overlay = document.createElement('div');
      overlay.id = 'iatt-day-modal-overlay';
      overlay.innerHTML =
        '<div id="iatt-day-modal-sheet">' +
          '<div class="iatt-sheet-header">' +
            '<div>' +
              '<h3 class="iatt-sheet-title" id="iatt-modal-date-title">Tarix Seçildi</h3>' +
              '<p class="iatt-sheet-subtitle" id="iatt-modal-emp-subtitle">Əməkdaş Adı</p>' +
            '</div>' +
            '<button type="button" class="iatt-sheet-close" id="iatt-modal-close-btn"><i class="fas fa-times"></i></button>' +
          '</div>' +
          '<div class="iatt-status-chips-grid">' +
            '<div class="iatt-status-chip" data-status="W"><i class="fas fa-briefcase text-success"></i> İş günü (W)</div>' +
            '<div class="iatt-status-chip" data-status="I"><i class="fas fa-bed text-secondary"></i> İstirahət (I)</div>' +
            '<div class="iatt-status-chip" data-status="ME"><i class="fas fa-umbrella-beach text-warning"></i> Məzuniyyət (ME)</div>' +
            '<div class="iatt-status-chip" data-status="BL"><i class="fas fa-notes-medical text-danger"></i> Bülleten (BL)</div>' +
            '<div class="iatt-status-chip" data-status="EZ"><i class="fas fa-plane text-primary"></i> Ezamiyyət (EZ)</div>' +
            '<div class="iatt-status-chip" data-status="S"><i class="fas fa-hourglass-half text-warning"></i> Qısaldılmış (S)</div>' +
          '</div>' +
          '<div class="iatt-hours-stepper-box">' +
            '<span class="iatt-hours-label">İşlənmiş Saat:</span>' +
            '<div class="iatt-hours-controls">' +
              '<button type="button" class="iatt-stepper-btn" id="iatt-hours-minus">-</button>' +
              '<input type="number" step="0.5" class="iatt-hours-val-input" id="iatt-modal-hours-input" value="8">' +
              '<button type="button" class="iatt-stepper-btn" id="iatt-hours-plus">+</button>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="iatt-sheet-save-btn" id="iatt-modal-save-btn"><i class="fas fa-check"></i> Təsdiqlə və Yadda Saxla</button>' +
        '</div>';

      document.body.appendChild(overlay);

      // Close handler
      var closeBtn = document.getElementById('iatt-modal-close-btn');
      if (closeBtn) {
        closeBtn.onclick = function () {
          overlay.classList.remove('open');
        };
      }
      overlay.onclick = function (e) {
        if (e.target === overlay) {
          overlay.classList.remove('open');
        }
      };

      // Hours steppers
      var minusBtn = document.getElementById('iatt-hours-minus');
      var plusBtn = document.getElementById('iatt-hours-plus');
      var hoursInput = document.getElementById('iatt-modal-hours-input');

      if (minusBtn && hoursInput) {
        minusBtn.onclick = function () {
          var val = parseFloat(hoursInput.value) || 0;
          if (val > 0) hoursInput.value = (val - 1).toFixed(1);
        };
      }
      if (plusBtn && hoursInput) {
        plusBtn.onclick = function () {
          var val = parseFloat(hoursInput.value) || 0;
          if (val < 24) hoursInput.value = (val + 1).toFixed(1);
        };
      }

      // Status chip select
      overlay.querySelectorAll('.iatt-status-chip').forEach(function (chip) {
        chip.onclick = function () {
          overlay.querySelectorAll('.iatt-status-chip').forEach(function (c) { c.classList.remove('selected'); });
          chip.classList.add('selected');
        };
      });
    }

    // ── STEP 7: BUILD PRODUCTION CALENDARS CARDS (/panel/teqvims) ──
    function buildTeqvimsCards() {
      var table = document.querySelector('table#teqvims');
      if (!table) return;

      var tbody = table.querySelector('tbody');
      if (!tbody) return;

      var rows = tbody.querySelectorAll('tr');
      if (!rows.length) return;

      var listId = 'idrak-teqvims-cards-list';
      var list = document.getElementById(listId);
      if (!list) {
        list = document.createElement('div');
        list.id = listId;
        list.className = 'idrak-doc-cards-list';
        table.parentNode.insertBefore(list, table);
      }

      var cardsHtml = '';
      rows.forEach(function (row, idx) {
        var cells = row.querySelectorAll('td');
        if (!cells || cells.length < 4) return;

        var title = cells[2] ? cells[2].textContent.trim() : 'Təqvim';
        var code = cells[3] ? cells[3].textContent.trim() : '—';
        var hours = cells[4] ? cells[4].textContent.trim() : '—';
        var statusBadge = cells[cells.length - 2] ? cells[cells.length - 2].innerHTML : '';
        var actionsCell = cells[cells.length - 1];

        var editBtn = actionsCell ? actionsCell.querySelector('.edit, a[href*="edit"], a[href*="get/form"]') : null;
        var editBtnHtml = editBtn ? '<button type="button" class="idoc-action-btn-secondary edit-proxy" data-row-idx="' + idx + '"><i class="fas fa-pen"></i></button>' : '';

        var deleteBtn = actionsCell ? actionsCell.querySelector('.delete, .delete-btn') : null;
        var deleteBtnHtml = deleteBtn ? '<button type="button" class="idoc-action-btn-danger delete-proxy" data-row-idx="' + idx + '"><i class="fas fa-trash-alt"></i></button>' : '';

        cardsHtml +=
          '<div class="idrak-teqvim-card" data-search-text="' + (title + ' ' + code).toLowerCase() + '">' +
            '<div class="idoc-card-header">' +
              '<div class="idoc-card-user-info">' +
                '<div class="idoc-card-avatar" style="background:#ECFDF5; color:#059669; border-color:#A7F3D0;"><i class="fas fa-business-time"></i></div>' +
                '<div class="idoc-card-titles">' +
                  '<div class="idoc-card-name">' + title + '</div>' +
                  '<div class="idoc-card-subname">Kod: <b>' + code + '</b> • Həftəlik: ' + hours + ' saat</div>' +
                '</div>' +
              '</div>' +
              '<div>' + statusBadge + '</div>' +
            '</div>' +
            '<div class="idoc-card-actions">' +
              '<a href="/panel/teqvim/teqvim_days?teqvim=' + (row.getAttribute('data-id') || '') + '" class="idoc-action-btn-primary"><i class="fas fa-calendar-day"></i> Günlərə Baxış</a>' +
              '<div style="display:flex; gap:6px;">' + editBtnHtml + deleteBtnHtml + '</div>' +
            '</div>' +
          '</div>';
      });

      list.innerHTML = cardsHtml;
    }

    // ── STEP 8: LOCAL FILTERING ──
    function filterAttendanceCards(term) {
      var cards = document.querySelectorAll('.idrak-att-card, .idrak-teqvim-card');
      cards.forEach(function (card) {
        var text = card.getAttribute('data-search-text') || '';
        if (!term || text.includes(term)) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    }

    // ── STEP 9: RE-RENDER OBSERVER ──
    function renderCurrentView() {
      injectHeader();
      if (isAttendancePage) {
        buildAttendanceCards();
      } else if (isTeqvimsPage) {
        buildTeqvimsCards();
      }
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', renderCurrentView);
    } else {
      renderCurrentView();
    }

    // Observe attendance container for AJAX reloads
    var attContainer = document.getElementById('attendance-table-container');
    if (attContainer) {
      var observer = new MutationObserver(function () {
        renderCurrentView();
      });
      observer.observe(attContainer, { childList: true, subtree: true });
    }

    var pollCount = 0;
    var interval = setInterval(function () {
      pollCount++;
      renderCurrentView();
      if (pollCount > 15) {
        clearInterval(interval);
      }
    }, 600);

  })();
`;
