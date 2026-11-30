/**
 * ============================================================================
 * 2026-2027 FLAGSHIP MOBILE "TƏŞKİLATI STRUKTUR" MODULE
 * Covers all 3 core sub-sections & associated modals:
 *  1. /panel/structure/structures (Strukturlar, Sxem & Diagram, Əlaqələr, Əməkdaşlar)
 *  2. /panel/structure/positions (Vəzifələr & Vəzifədəki Əməkdaşlar)
 *  3. /panel/structure/staffing_tables (Ştat Cədvəli & Ştat Hesabatı)
 *
 * Full Native iOS / Android Experience:
 * - Deep Midnight Navy curved header with quick tab switcher between all 3 pages
 * - High-end touch-friendly card designs replacing raw desktop tables
 * - Mobile-first hierarchical accordion view for the Organization Diagram
 * - Elegant bottom-sheet modal adapters for Employees, Connections & Reports
 * - Safe Area clearance, smooth gestures, and zero backend modifications
 * ============================================================================
 */

export const STRUCTURE_MOBILE_CSS = `
  /* ── 1. GLOBAL CANVAS & LAYOUT RESET ── */
  html.idrak-structure-route,
  body.idrak-structure-page-active,
  body.idrak-structure-page-active .main-content,
  body.idrak-structure-page-active .page-content,
  .idrak-structure-page {
    padding-top: 0 !important;
    margin-top: 0 !important;
    padding-left: 0 !important;
    padding-right: 0 !important;
    background: #F4F7FC !important;
  }

  html.idrak-structure-route .container-fluid,
  body.idrak-structure-page-active .container-fluid,
  .idrak-structure-page > .container-fluid {
    padding: 0 12px calc(96px + env(safe-area-inset-bottom, 20px)) 12px !important;
    margin-top: 0 !important;
    max-width: 100% !important;
  }

  /* Hide raw desktop header row, desktop page-title-box, desktop breadcrumbs */
  .idrak-structure-page .page-title-box,
  .idrak-structure-page .row:has(.page-title-box),
  .idrak-structure-page .page-title-right,
  .idrak-structure-page .card-header .input-group,
  .idrak-structure-page .dataTables_length,
  .idrak-structure-page .dataTables_filter,
  .idrak-structure-page .dataTables_info,
  .idrak-structure-page .dataTables_paginate {
    display: none !important;
  }

  /* Hide raw desktop tables while mobile cards are active */
  .idrak-structure-page table#structures,
  .idrak-structure-page table#positions,
  .idrak-structure-page table#staffingTables,
  .idrak-structure-page .dataTables_scrollHead,
  .idrak-structure-page .dataTables_scrollBody table {
    display: none !important;
    height: 0 !important;
  }

  /* Card wrapper transparent styling */
  .idrak-structure-page .card:has(#structures),
  .idrak-structure-page .card:has(#positions),
  .idrak-structure-page .card:has(#staffingTables) {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    margin: 0 !important;
    padding: 0 !important;
  }

  .idrak-structure-page .card:has(#structures) > .card-body,
  .idrak-structure-page .card:has(#positions) > .card-body,
  .idrak-structure-page .card:has(#staffingTables) > .card-body {
    padding: 0 !important;
    background: transparent !important;
  }

  /* ── 2. SEAMLESS DEEP MIDNIGHT NAVY CURVED HEADER ── */
  #idrak-str-dark-header {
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

  .istr-top-row {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
  }

  .istr-brand-pill {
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

  .istr-brand-pill i {
    color: #60A5FA !important;
    font-size: 12px !important;
  }

  .istr-top-actions {
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
    flex-shrink: 0 !important;
  }

  .istr-btn-icon {
    width: 34px !important;
    height: 34px !important;
    border-radius: 10px !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    background: rgba(255, 255, 255, 0.09) !important;
    color: #FFFFFF !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 13px !important;
    cursor: pointer !important;
    transition: all 0.2s ease !important;
  }

  .istr-btn-icon:active {
    transform: scale(0.92) !important;
    background: rgba(255, 255, 255, 0.2) !important;
  }

  .istr-btn-primary {
    height: 34px !important;
    padding: 0 13px !important;
    border-radius: 11px !important;
    border: none !important;
    background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%) !important;
    color: #FFFFFF !important;
    font-size: 12.5px !important;
    font-weight: 800 !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.35) !important;
    cursor: pointer !important;
  }

  .istr-btn-primary:active {
    transform: scale(0.94) !important;
  }

  .istr-btn-diagram {
    height: 34px !important;
    padding: 0 12px !important;
    border-radius: 11px !important;
    border: 1px solid rgba(96, 165, 250, 0.4) !important;
    background: rgba(37, 99, 235, 0.22) !important;
    color: #93C5FD !important;
    font-size: 12.5px !important;
    font-weight: 800 !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    cursor: pointer !important;
  }

  .istr-title-row {
    display: flex !important;
    flex-direction: column !important;
    gap: 2px !important;
  }

  .istr-main-title {
    font-size: 19px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    letter-spacing: -0.3px !important;
    margin: 0 !important;
    line-height: 1.25 !important;
  }

  .istr-subtitle {
    font-size: 11.5px !important;
    font-weight: 500 !important;
    color: rgba(255, 255, 255, 0.72) !important;
    margin: 0 !important;
  }

  /* ── 3. SEGMENTED SUB-NAVIGATION TABS ── */
  .istr-tabs-container {
    display: flex !important;
    align-items: center !important;
    background: rgba(15, 23, 42, 0.5) !important;
    border: 1px solid rgba(255, 255, 255, 0.1) !important;
    border-radius: 14px !important;
    padding: 3px !important;
    gap: 3px !important;
    width: 100% !important;
    box-sizing: border-box !important;
  }

  .istr-tab-item {
    flex: 1 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 5px !important;
    padding: 7px 6px !important;
    border-radius: 11px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    color: rgba(255, 255, 255, 0.75) !important;
    text-decoration: none !important;
    transition: all 0.2s ease !important;
    white-space: nowrap !important;
    text-align: center !important;
  }

  .istr-tab-item i {
    font-size: 12px !important;
  }

  .istr-tab-item.active {
    background: #FFFFFF !important;
    color: #0F172A !important;
    font-weight: 800 !important;
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.2) !important;
  }

  .istr-tab-item.active i {
    color: #2563EB !important;
  }

  /* Search bar inside header */
  .istr-search-wrapper {
    position: relative !important;
    width: 100% !important;
  }

  .istr-search-icon {
    position: absolute !important;
    left: 12px !important;
    top: 50% !important;
    transform: translateY(-50%) !important;
    color: rgba(255, 255, 255, 0.5) !important;
    font-size: 13px !important;
    pointer-events: none !important;
  }

  .istr-search-input {
    width: 100% !important;
    height: 38px !important;
    background: rgba(255, 255, 255, 0.08) !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    border-radius: 12px !important;
    padding: 0 36px 0 34px !important;
    color: #FFFFFF !important;
    font-size: 12.5px !important;
    font-weight: 500 !important;
    box-sizing: border-box !important;
    outline: none !important;
    transition: all 0.2s ease !important;
  }

  .istr-search-input::placeholder {
    color: rgba(255, 255, 255, 0.45) !important;
  }

  .istr-search-input:focus {
    background: rgba(255, 255, 255, 0.14) !important;
    border-color: #60A5FA !important;
    box-shadow: 0 0 0 3px rgba(96, 165, 250, 0.25) !important;
  }

  .istr-search-clear {
    position: absolute !important;
    right: 10px !important;
    top: 50% !important;
    transform: translateY(-50%) !important;
    width: 20px !important;
    height: 20px !important;
    border-radius: 50% !important;
    background: rgba(255, 255, 255, 0.2) !important;
    color: #FFFFFF !important;
    display: none !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 10px !important;
    cursor: pointer !important;
  }

  /* ── 4. KPI SUMMARY METRIC STRIP ── */
  .istr-kpi-strip {
    display: grid !important;
    grid-template-columns: repeat(3, 1fr) !important;
    gap: 8px !important;
    margin-bottom: 12px !important;
  }

  .istr-kpi-card {
    background: #FFFFFF !important;
    border-radius: 14px !important;
    padding: 10px 12px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.03) !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 3px !important;
  }

  .istr-kpi-val {
    font-size: 17px !important;
    font-weight: 900 !important;
    color: #0F172A !important;
    line-height: 1.1 !important;
  }

  .istr-kpi-label {
    font-size: 10.5px !important;
    font-weight: 600 !important;
    color: #64748B !important;
    text-transform: uppercase !important;
    letter-spacing: 0.3px !important;
  }

  /* ── 5. CARDS LIST CONTAINER ── */
  #idrak-str-cards-list {
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
    width: 100% !important;
  }

  /* ── 6. SIGNATURE MOBILE CARD (Structures, Positions, Staff Units) ── */
  .istr-card {
    background: #FFFFFF !important;
    border-radius: 16px !important;
    border: 1px solid rgba(15, 23, 42, 0.07) !important;
    box-shadow: 0 3px 12px rgba(15, 23, 42, 0.035) !important;
    padding: 13px 14px !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
    transition: transform 0.15s ease, box-shadow 0.15s ease !important;
    position: relative !important;
  }

  .istr-card:active {
    transform: scale(0.99) !important;
    box-shadow: 0 1px 4px rgba(15, 23, 42, 0.05) !important;
  }

  .istr-card-head {
    display: flex !important;
    align-items: flex-start !important;
    justify-content: space-between !important;
    gap: 10px !important;
  }

  .istr-card-title-group {
    display: flex !important;
    flex-direction: column !important;
    gap: 3px !important;
    min-width: 0 !important;
    flex: 1 !important;
  }

  .istr-card-code-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 4px !important;
    background: #F1F5F9 !important;
    color: #475569 !important;
    font-size: 10.5px !important;
    font-weight: 700 !important;
    padding: 2px 7px !important;
    border-radius: 6px !important;
    width: fit-content !important;
  }

  .istr-card-title {
    font-size: 15px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.3 !important;
    margin: 0 !important;
    word-break: break-word !important;
  }

  .istr-card-badges {
    display: flex !important;
    align-items: center !important;
    gap: 5px !important;
    flex-shrink: 0 !important;
  }

  .istr-status-badge {
    padding: 3px 8px !important;
    border-radius: 8px !important;
    font-size: 11px !important;
    font-weight: 700 !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 4px !important;
  }

  .istr-status-badge.active {
    background: #ECFDF5 !important;
    color: #059669 !important;
    border: 1px solid rgba(16, 185, 129, 0.2) !important;
  }

  .istr-status-badge.passive {
    background: #FEF2F2 !important;
    color: #DC2626 !important;
    border: 1px solid rgba(239, 68, 68, 0.2) !important;
  }

  /* Info Meta Grid */
  .istr-card-meta {
    display: grid !important;
    grid-template-columns: 1fr 1fr !important;
    gap: 8px !important;
    background: #F8FAFC !important;
    border-radius: 12px !important;
    padding: 9px 11px !important;
    border: 1px solid rgba(226, 232, 240, 0.7) !important;
  }

  .istr-meta-item {
    display: flex !important;
    flex-direction: column !important;
    gap: 2px !important;
    min-width: 0 !important;
  }

  .istr-meta-item.full-width {
    grid-column: span 2 !important;
  }

  .istr-meta-label {
    font-size: 10px !important;
    font-weight: 700 !important;
    color: #94A3B8 !important;
    text-transform: uppercase !important;
    letter-spacing: 0.2px !important;
    display: flex !important;
    align-items: center !important;
    gap: 4px !important;
  }

  .istr-meta-val {
    font-size: 12px !important;
    font-weight: 700 !important;
    color: #1E293B !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  /* Employees count clickable chip */
  .istr-emp-chip {
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    background: #EFF6FF !important;
    border: 1px solid rgba(37, 99, 235, 0.2) !important;
    color: #1D4ED8 !important;
    padding: 3px 8px !important;
    border-radius: 8px !important;
    font-size: 11.5px !important;
    font-weight: 800 !important;
    cursor: pointer !important;
    width: fit-content !important;
  }

  .istr-emp-chip:active {
    background: #DBEAFE !important;
    transform: scale(0.95) !important;
  }

  /* Staff Occupancy Progress */
  .istr-occupancy-wrapper {
    display: flex !important;
    flex-direction: column !important;
    gap: 4px !important;
    width: 100% !important;
  }

  .istr-occupancy-labels {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    font-size: 11px !important;
    font-weight: 700 !important;
    color: #475569 !important;
  }

  .istr-progress-bar-bg {
    width: 100% !important;
    height: 8px !important;
    background: #E2E8F0 !important;
    border-radius: 999px !important;
    overflow: hidden !important;
  }

  .istr-progress-bar-fill {
    height: 100% !important;
    border-radius: 999px !important;
    background: #10B981 !important;
    transition: width 0.3s ease !important;
  }

  .istr-progress-bar-fill.warning {
    background: #F59E0B !important;
  }

  /* Card Bottom Action Bar */
  .istr-card-actions {
    display: flex !important;
    align-items: center !important;
    justify-content: flex-end !important;
    gap: 6px !important;
    padding-top: 6px !important;
    border-top: 1px dashed rgba(226, 232, 240, 0.9) !important;
    flex-wrap: wrap !important;
  }

  .istr-action-btn {
    height: 30px !important;
    padding: 0 10px !important;
    border-radius: 8px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    border: 1px solid #E2E8F0 !important;
    background: #F8FAFC !important;
    color: #334155 !important;
    cursor: pointer !important;
    transition: all 0.15s ease !important;
  }

  .istr-action-btn:active {
    transform: scale(0.93) !important;
    background: #E2E8F0 !important;
  }

  .istr-action-btn.btn-emp {
    background: #EFF6FF !important;
    border-color: rgba(37, 99, 235, 0.25) !important;
    color: #1D4ED8 !important;
  }

  .istr-action-btn.btn-conn {
    background: #F5F3FF !important;
    border-color: rgba(124, 58, 237, 0.25) !important;
    color: #6D28D9 !important;
  }

  .istr-action-btn.btn-edit {
    background: #F0FDF4 !important;
    border-color: rgba(22, 163, 74, 0.25) !important;
    color: #15803D !important;
  }

  .istr-action-btn.btn-del {
    background: #FEF2F2 !important;
    border-color: rgba(239, 68, 68, 0.25) !important;
    color: #B91C1C !important;
  }

  /* ── 7. PAGINATION & EMPTY STATES ── */
  .istr-pager {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    padding: 12px 6px !important;
    color: #64748B !important;
    font-size: 12px !important;
    font-weight: 600 !important;
  }

  .istr-pager-btn {
    height: 32px !important;
    padding: 0 12px !important;
    border-radius: 9px !important;
    border: 1px solid #CBD5E1 !important;
    background: #FFFFFF !important;
    color: #1E293B !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    cursor: pointer !important;
  }

  .istr-pager-btn:disabled {
    opacity: 0.4 !important;
    pointer-events: none !important;
  }

  .istr-empty-state {
    text-align: center !important;
    padding: 42px 18px !important;
    background: #FFFFFF !important;
    border-radius: 18px !important;
    border: 1px dashed #CBD5E1 !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    gap: 10px !important;
  }

  .istr-empty-icon {
    width: 52px !important;
    height: 52px !important;
    border-radius: 50% !important;
    background: #F1F5F9 !important;
    color: #94A3B8 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 22px !important;
  }

  .istr-empty-title {
    font-size: 15px !important;
    font-weight: 800 !important;
    color: #334155 !important;
    margin: 0 !important;
  }

  .istr-empty-sub {
    font-size: 12px !important;
    color: #94A3B8 !important;
    margin: 0 !important;
  }

  /* ── 8. MODERN BOTTOM SHEET MODAL STYLING (iOS / Android) ── */
  .modal.fade .modal-dialog {
    transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1) !important;
  }

  /* Convert all structure modals to clean responsive bottom sheets on mobile */
  #employees-in-structure-modal .modal-dialog,
  #structure-connections-modal .modal-dialog,
  #staffing-report-modal .modal-dialog,
  #structure-chart-modal .modal-dialog {
    margin: auto 0 0 0 !important;
    width: 100% !important;
    max-width: 100% !important;
    min-height: auto !important;
  }

  #employees-in-structure-modal .modal-content,
  #structure-connections-modal .modal-content,
  #staffing-report-modal .modal-content,
  #structure-chart-modal .modal-content {
    border-radius: 24px 24px 0 0 !important;
    border: none !important;
    box-shadow: 0 -8px 30px rgba(0, 0, 0, 0.18) !important;
    max-height: 90vh !important;
    display: flex !important;
    flex-direction: column !important;
    padding-bottom: env(safe-area-inset-bottom, 16px) !important;
  }

  /* Mobile Sheet Drag Handle Pill */
  .istr-sheet-handle {
    width: 38px !important;
    height: 4.5px !important;
    background: #CBD5E1 !important;
    border-radius: 999px !important;
    margin: 8px auto 4px auto !important;
    align-self: center !important;
  }

  /* ── 9. MOBILE ADAPTATION FOR EXECUTIVE DIAGRAM (PDF REPLICA TO MOBILE HIERARCHY) ── */
  #structure-chart-modal .modal-header {
    flex-direction: column !important;
    align-items: stretch !important;
    gap: 10px !important;
    padding: 12px 14px !important;
  }

  #structure-chart-modal .modal-header .btn-group {
    width: 100% !important;
    margin-left: 0 !important;
    margin-top: 4px !important;
  }

  #structure-chart-modal .modal-header .btn-group .btn {
    flex: 1 !important;
    font-size: 11.5px !important;
    padding: 6px 4px !important;
  }

  #structure-chart-modal .modal-header > .d-flex.align-items-center.gap-2 {
    justify-content: space-between !important;
    width: 100% !important;
  }

  #structure-chart-modal .executive-chart-container {
    min-width: 100% !important;
    width: 100% !important;
    max-width: 100% !important;
    padding: 10px 6px 30px 6px !important;
    box-sizing: border-box !important;
  }

  #structure-chart-modal .chart-header-title {
    font-size: 14px !important;
    font-weight: 800 !important;
    margin-bottom: 12px !important;
  }

  #structure-chart-modal .chart-wings-row {
    display: flex !important;
    flex-direction: column !important;
    gap: 14px !important;
    width: 100% !important;
  }

  #structure-chart-modal .chart-wing {
    width: 100% !important;
    min-width: 0 !important;
    padding: 0 !important;
  }

  #structure-chart-modal .dept-grid-row {
    display: flex !important;
    flex-direction: column !important;
    gap: 8px !important;
    width: 100% !important;
  }

  #structure-chart-modal .dept-column {
    width: 100% !important;
    min-width: 0 !important;
    margin-bottom: 6px !important;
  }

  #structure-chart-modal .support-staff-row .d-flex {
    flex-direction: column !important;
    gap: 6px !important;
  }

  #structure-chart-modal .section-deputies-row,
  #structure-chart-modal .shared-units-row,
  #structure-chart-modal .guidance-row,
  #structure-chart-modal .subjects-grid {
    display: flex !important;
    flex-direction: column !important;
    gap: 6px !important;
    width: 100% !important;
  }

  #structure-chart-modal .root-stem-down,
  #structure-chart-modal .root-horizontal-split,
  #structure-chart-modal .wing-stem-in,
  #structure-chart-modal .support-connector-line {
    display: none !important;
  }

  #structure-chart-modal .chart-card {
    width: 100% !important;
    max-width: 100% !important;
    box-sizing: border-box !important;
    padding: 10px 12px !important;
    border-radius: 12px !important;
    margin-bottom: 4px !important;
  }

  #structure-chart-modal .chart-card .card-main-title {
    font-size: 13px !important;
    font-weight: 800 !important;
  }

  #structure-chart-modal .chart-card .card-sub-label {
    font-size: 10px !important;
    opacity: 0.8 !important;
  }

  /* Mobile Diagram Accordion Cards in #structure-chart-modal */
  .istr-diag-wing-section {
    background: #FFFFFF !important;
    border-radius: 14px !important;
    border: 1px solid #E2E8F0 !important;
    margin-bottom: 10px !important;
    overflow: hidden !important;
  }

  .istr-diag-wing-header {
    padding: 12px 14px !important;
    background: #F8FAFC !important;
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    cursor: pointer !important;
    font-weight: 800 !important;
    font-size: 13.5px !important;
    color: #0F172A !important;
  }

  .istr-diag-dept-card {
    background: #F8FAFC !important;
    border-radius: 12px !important;
    padding: 10px 12px !important;
    margin: 8px 10px !important;
    border: 1px solid #E2E8F0 !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 6px !important;
  }

  .istr-diag-node-pill {
    padding: 6px 10px !important;
    background: #FFFFFF !important;
    border-radius: 9px !important;
    border: 1px solid #CBD5E1 !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    color: #1E293B !important;
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    cursor: pointer !important;
  }

  .istr-diag-node-pill:active {
    background: #EFF6FF !important;
    border-color: #3B82F6 !important;
  }

  /* Right Side Add/Edit Modal (Form Right Modal) */
  #cerate-modal .modal-dialog,
  .modal-right-side {
    max-width: 100vw !important;
    width: 100vw !important;
    margin: 0 !important;
  }

  #cerate-modal .modal-content {
    border-radius: 0 !important;
    height: 100vh !important;
    min-height: 100vh !important;
    padding-bottom: env(safe-area-inset-bottom, 24px) !important;
  }

  /* Floating Filter Sheet */
  #idrak-str-filter-drawer {
    background: #FFFFFF !important;
    border-radius: 18px !important;
    border: 1px solid #E2E8F0 !important;
    box-shadow: 0 4px 20px rgba(15, 23, 42, 0.08) !important;
    padding: 14px !important;
    margin-bottom: 12px !important;
    display: none !important;
  }

  #idrak-str-filter-drawer.open {
    display: block !important;
  }
`;

export const STRUCTURE_MOBILE_JS = `
  (function () {
    console.log('[IDRAK-MOBILE] Initializing Flagship Structure Module...');

    var path = window.location.pathname || '';
    var isStructuresPage = path.includes('/structure/structures');
    var isPositionsPage = path.includes('/structure/positions');
    var isStaffingPage = path.includes('/structure/staffing_tables');

    if (!isStructuresPage && !isPositionsPage && !isStaffingPage) {
      return;
    }

    document.body.classList.add('idrak-structure-page-active', 'idrak-structure-page');
    document.documentElement.classList.add('idrak-structure-route');

    var pageConfig = {
      title: isStructuresPage ? 'Təşkilati Struktur' : (isPositionsPage ? 'Vəzifələr' : 'Ştat Cədvəli'),
      subtitle: isStructuresPage ? 'İdarəetmə və şöbələr iyerarxiyası' : (isPositionsPage ? 'Vəzifə təyinatları və əmək şərtləri' : 'Ştat vahidləri və vakansiya planı'),
      tableId: isStructuresPage ? '#structures' : (isPositionsPage ? '#positions' : '#staffingTables'),
    };

    // ── STEP 1: INJECT DEEP MIDNIGHT NAVY HEADER ──
    function injectHeader() {
      if (document.getElementById('idrak-str-dark-header')) return;

      var container = document.querySelector('.page-content > .container-fluid');
      if (!container) return;

      var header = document.createElement('div');
      header.id = 'idrak-str-dark-header';

      var addBtnHtml = '';
      var extraBtnHtml = '';

      if (isStructuresPage) {
        extraBtnHtml = '<button type="button" class="istr-btn-diagram" id="istr-btn-show-diagram"><i class="fas fa-sitemap"></i> Sxem</button>';
        addBtnHtml = '<button type="button" class="istr-btn-primary" id="istr-btn-add-unit"><i class="fas fa-plus"></i> Əlavə et</button>';
      } else if (isPositionsPage) {
        addBtnHtml = '<button type="button" class="istr-btn-primary" id="istr-btn-add-unit"><i class="fas fa-plus"></i> Vəzifə əlavə et</button>';
      } else if (isStaffingPage) {
        extraBtnHtml = '<button type="button" class="istr-btn-diagram" id="istr-btn-show-report"><i class="fas fa-chart-bar"></i> Hesabat</button>';
        addBtnHtml = '<button type="button" class="istr-btn-primary" id="istr-btn-add-unit"><i class="fas fa-plus"></i> Ştat əlavə et</button>';
      }

      header.innerHTML =
        '<div class="istr-top-row">' +
          '<div class="istr-brand-pill"><i class="fas fa-school"></i> İdrak Liseyi</div>' +
          '<div class="istr-top-actions">' +
            extraBtnHtml +
            addBtnHtml +
            '<button type="button" class="istr-btn-icon" id="istr-btn-filter-toggle" title="Filter"><i class="fas fa-filter"></i></button>' +
          '</div>' +
        '</div>' +
        '<div class="istr-title-row">' +
          '<h1 class="istr-main-title">' + pageConfig.title + '</h1>' +
          '<p class="istr-subtitle">' + pageConfig.subtitle + '</p>' +
        '</div>' +
        '<div class="istr-tabs-container">' +
          '<a href="/panel/structure/structures" class="istr-tab-item ' + (isStructuresPage ? 'active' : '') + '"><i class="fas fa-network-wired"></i> Strukturlar</a>' +
          '<a href="/panel/structure/positions" class="istr-tab-item ' + (isPositionsPage ? 'active' : '') + '"><i class="fas fa-user-tag"></i> Vəzifələr</a>' +
          '<a href="/panel/structure/staffing_tables" class="istr-tab-item ' + (isStaffingPage ? 'active' : '') + '"><i class="fas fa-id-card-alt"></i> Ştat Cədvəli</a>' +
        '</div>' +
        '<div class="istr-search-wrapper">' +
          '<i class="fas fa-search istr-search-icon"></i>' +
          '<input type="text" class="istr-search-input" id="istr-live-search" placeholder="' + pageConfig.title + ' üzrə axtarış...">' +
          '<div class="istr-search-clear" id="istr-search-clear"><i class="fas fa-times"></i></div>' +
        '</div>';

      container.insertBefore(header, container.firstChild);

      // Bind Header Action Events
      var btnAdd = document.getElementById('istr-btn-add-unit');
      if (btnAdd) {
        btnAdd.addEventListener('click', function () {
          var origAddBtn = document.getElementById('open-create-modal');
          if (origAddBtn) origAddBtn.click();
        });
      }

      var btnDiagram = document.getElementById('istr-btn-show-diagram');
      if (btnDiagram) {
        btnDiagram.addEventListener('click', function () {
          var origDiagBtn = document.getElementById('show-diagram-btn');
          if (origDiagBtn) origDiagBtn.click();
        });
      }

      var btnReport = document.getElementById('istr-btn-show-report');
      if (btnReport) {
        btnReport.addEventListener('click', function () {
          var origReportBtn = document.querySelector('button[data-bs-target="#staffing-report-modal"]');
          if (origReportBtn) origReportBtn.click();
        });
      }

      var btnFilter = document.getElementById('istr-btn-filter-toggle');
      if (btnFilter) {
        btnFilter.addEventListener('click', function () {
          toggleFilterDrawer();
        });
      }

      // Live Instant Search
      var searchInput = document.getElementById('istr-live-search');
      var searchClear = document.getElementById('istr-search-clear');
      if (searchInput && searchClear) {
        searchInput.addEventListener('input', function () {
          var val = this.value.trim().toLowerCase();
          searchClear.style.display = val ? 'flex' : 'none';
          filterCardsLive(val);
        });

        searchClear.addEventListener('click', function () {
          searchInput.value = '';
          searchClear.style.display = 'none';
          filterCardsLive('');
        });
      }
    }

    // ── STEP 2: KPI METRIC STRIP ──
    function injectKpiStrip(totalCount, extraCount1, extraCount2) {
      if (document.getElementById('idrak-str-kpi-strip')) return;

      var header = document.getElementById('idrak-str-dark-header');
      if (!header) return;

      var strip = document.createElement('div');
      strip.id = 'idrak-str-kpi-strip';
      strip.className = 'istr-kpi-strip';

      if (isStructuresPage) {
        strip.innerHTML =
          '<div class="istr-kpi-card"><div class="istr-kpi-val" id="istr-kpi-total">' + totalCount + '</div><div class="istr-kpi-label">Strukturlar</div></div>' +
          '<div class="istr-kpi-card"><div class="istr-kpi-val" id="istr-kpi-active" style="color:#059669;">' + extraCount1 + '</div><div class="istr-kpi-label">Aktiv Şöbə</div></div>' +
          '<div class="istr-kpi-card"><div class="istr-kpi-val" id="istr-kpi-emp" style="color:#2563EB;">' + extraCount2 + '</div><div class="istr-kpi-label">Əməkdaş</div></div>';
      } else if (isPositionsPage) {
        strip.innerHTML =
          '<div class="istr-kpi-card"><div class="istr-kpi-val" id="istr-kpi-total">' + totalCount + '</div><div class="istr-kpi-label">Vəzifələr</div></div>' +
          '<div class="istr-kpi-card"><div class="istr-kpi-val" id="istr-kpi-pedag" style="color:#2563EB;">' + extraCount1 + '</div><div class="istr-kpi-label">Pedaqoji</div></div>' +
          '<div class="istr-kpi-card"><div class="istr-kpi-val" id="istr-kpi-active" style="color:#059669;">' + extraCount2 + '</div><div class="istr-kpi-label">Aktiv</div></div>';
      } else if (isStaffingPage) {
        strip.innerHTML =
          '<div class="istr-kpi-card"><div class="istr-kpi-val" id="istr-kpi-total">' + totalCount + '</div><div class="istr-kpi-label">Ştat Sayı</div></div>' +
          '<div class="istr-kpi-card"><div class="istr-kpi-val" id="istr-kpi-occupied" style="color:#059669;">' + extraCount1 + '</div><div class="istr-kpi-label">Dolu Ştat</div></div>' +
          '<div class="istr-kpi-card"><div class="istr-kpi-val" id="istr-kpi-vacant" style="color:#D97706;">' + extraCount2 + '</div><div class="istr-kpi-label">Vakant</div></div>';
      }

      header.parentNode.insertBefore(strip, header.nextSibling);
    }

    // ── STEP 3: TRANSFORM DATATABLE ROWS INTO NATIVE CARDS ──
    function buildMobileCards() {
      var table = document.querySelector(pageConfig.tableId);
      if (!table) return;

      var tbody = table.querySelector('tbody');
      if (!tbody) return;

      var rows = tbody.querySelectorAll('tr');
      if (!rows || rows.length === 0) return;

      var cardsList = document.getElementById('idrak-str-cards-list');
      if (!cardsList) {
        cardsList = document.createElement('div');
        cardsList.id = 'idrak-str-cards-list';
        var cardBody = table.closest('.card-body') || table.parentElement;
        cardBody.appendChild(cardsList);
      }

      cardsList.innerHTML = '';

      var totalRows = 0;
      var stat1 = 0;
      var stat2 = 0;

      rows.forEach(function (row) {
        var cells = row.querySelectorAll('td');
        if (cells.length < 3) return; // e.g. "Məlumat tapılmadı" empty row

        totalRows++;

        var card = document.createElement('div');
        card.className = 'istr-card';

        if (isStructuresPage) {
          // Columns: 0: Order, 1: Code, 2: Title, 3: Company, 4: Parent Structure, 5: Status, 6: Actions
          var code = cells[1] ? cells[1].innerText.trim() : '';
          var title = cells[2] ? cells[2].innerText.trim() : '';
          var company = cells[3] ? cells[3].innerText.trim() : '';
          var parent = cells[4] ? cells[4].innerText.trim() : 'Əsas Kök';
          var statusHtml = cells[5] ? cells[5].innerHTML : '';
          var actionsCell = cells[6] ? cells[6] : null;

          var isActive = statusHtml.includes('bg-success') || statusHtml.includes('Aktiv');
          if (isActive) stat1++;

          // Extract employee count & action buttons
          var empCount = 0;
          var empBtn = actionsCell ? actionsCell.querySelector('.show-employees-btn') : null;
          if (empBtn) {
            var empText = empBtn.innerText.replace(/[^0-9]/g, '');
            empCount = parseInt(empText, 10) || 0;
            stat2 += empCount;
          }

          card.innerHTML =
            '<div class="istr-card-head">' +
              '<div class="istr-card-title-group">' +
                (code ? '<span class="istr-card-code-pill"><i class="fas fa-hashtag"></i> ' + code + '</span>' : '') +
                '<h3 class="istr-card-title">' + title + '</h3>' +
              '</div>' +
              '<div class="istr-card-badges">' +
                '<span class="istr-status-badge ' + (isActive ? 'active' : 'passive') + '">' +
                  '<i class="fas fa-circle font-size-8"></i> ' + (isActive ? 'Aktiv' : 'Passiv') +
                '</span>' +
              '</div>' +
            '</div>' +
            '<div class="istr-card-meta">' +
              '<div class="istr-meta-item">' +
                '<span class="istr-meta-label"><i class="fas fa-sitemap"></i> Üst Struktur</span>' +
                '<span class="istr-meta-val">' + (parent || 'Kök İdarəetmə') + '</span>' +
              '</div>' +
              '<div class="istr-meta-item">' +
                '<span class="istr-meta-label"><i class="fas fa-building"></i> Şirkət / Lisey</span>' +
                '<span class="istr-meta-val">' + (company || 'İdrak Liseyi') + '</span>' +
              '</div>' +
              '<div class="istr-meta-item full-width">' +
                '<span class="istr-meta-label"><i class="fas fa-users"></i> Təyin Edilmiş Əməkdaşlar</span>' +
                '<div class="istr-emp-chip istr-trigger-emp" data-id="' + (empBtn ? empBtn.getAttribute('data-url') : '') + '">' +
                  '<i class="fas fa-user-friends"></i> ' + empCount + ' əməkdaş' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="istr-card-actions" data-row-idx="' + totalRows + '"></div>';

          // Clone real actions so CSRF tokens, AJAX delete & modals work natively!
          var actionContainer = card.querySelector('.istr-card-actions');
          if (actionsCell && actionContainer) {
            var buttons = actionsCell.querySelectorAll('a, button');
            buttons.forEach(function (btn) {
              var clone = btn.cloneNode(true);
              clone.classList.add('istr-action-btn');
              actionContainer.appendChild(clone);
            });
          }

          // Clicking employee chip triggers the real employee modal
          var empChip = card.querySelector('.istr-trigger-emp');
          if (empChip && empBtn) {
            empChip.addEventListener('click', function () {
              empBtn.click();
            });
          }

        } else if (isPositionsPage) {
          // Columns: 0: Order, 1: Code, 2: Title, 3: Admin, 4: Work days, 5: Min vacation, 6: Hours, 7: Worker type, 8: Benefits, 9: Teaching staff, 10: Status, 11: Actions
          var posCode = cells[1] ? cells[1].innerText.trim() : '';
          var posTitle = cells[2] ? cells[2].innerText.trim() : '';
          var weeklyHours = cells[6] ? cells[6].innerText.trim() : '';
          var workerType = cells[7] ? cells[7].innerText.trim() : '';
          var isTeaching = cells[9] ? (cells[9].innerText.includes('Bəli') || cells[9].innerHTML.includes('success')) : false;
          var posStatusHtml = cells[10] ? cells[10].innerHTML : '';
          var posActionsCell = cells[11] ? cells[11] : null;

          var isPosActive = posStatusHtml.includes('bg-success') || posStatusHtml.includes('Aktiv');
          if (isPosActive) stat2++;
          if (isTeaching) stat1++;

          var posEmpBtn = posActionsCell ? posActionsCell.querySelector('.show-employees-btn') : null;
          var posEmpCount = posEmpBtn ? (parseInt(posEmpBtn.innerText.replace(/[^0-9]/g, ''), 10) || 0) : 0;

          card.innerHTML =
            '<div class="istr-card-head">' +
              '<div class="istr-card-title-group">' +
                (posCode ? '<span class="istr-card-code-pill"><i class="fas fa-tag"></i> ' + posCode + '</span>' : '') +
                '<h3 class="istr-card-title">' + posTitle + '</h3>' +
              '</div>' +
              '<div class="istr-card-badges">' +
                '<span class="istr-status-badge ' + (isPosActive ? 'active' : 'passive') + '">' +
                  (isPosActive ? 'Aktiv' : 'Passiv') +
                '</span>' +
              '</div>' +
            '</div>' +
            '<div class="istr-card-meta">' +
              '<div class="istr-meta-item">' +
                '<span class="istr-meta-label"><i class="fas fa-briefcase"></i> Heyət Tipi</span>' +
                '<span class="istr-meta-val">' + (workerType || (isTeaching ? 'Pedaqoji heyət' : 'İnzibati heyət')) + '</span>' +
              '</div>' +
              '<div class="istr-meta-item">' +
                '<span class="istr-meta-label"><i class="fas fa-clock"></i> Həftəlik Saat</span>' +
                '<span class="istr-meta-val">' + (weeklyHours ? weeklyHours + ' saat' : 'Tam ştat') + '</span>' +
              '</div>' +
              '<div class="istr-meta-item full-width">' +
                '<span class="istr-meta-label"><i class="fas fa-users"></i> Bu Vəzifədəki Əməkdaşlar</span>' +
                '<div class="istr-emp-chip istr-trigger-pos-emp">' +
                  '<i class="fas fa-user-check"></i> ' + posEmpCount + ' əməkdaş təyin edilib' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="istr-card-actions"></div>';

          var posActionBox = card.querySelector('.istr-card-actions');
          if (posActionsCell && posActionBox) {
            var pBtns = posActionsCell.querySelectorAll('a, button');
            pBtns.forEach(function (btn) {
              var clone = btn.cloneNode(true);
              clone.classList.add('istr-action-btn');
              posActionBox.appendChild(clone);
            });
          }

          var posEmpChip = card.querySelector('.istr-trigger-pos-emp');
          if (posEmpChip && posEmpBtn) {
            posEmpChip.addEventListener('click', function () {
              posEmpBtn.click();
            });
          }

        } else if (isStaffingPage) {
          // Columns: 0: Order, 1: Code, 2: Creator, 3: Company, 4: Filial, 5: Structure, 6: Position, 7: Order Date, 8: Start Date, 9: Count, 10: Occupied Count, 11: Status, 12: Actions
          var staffFilial = cells[4] ? cells[4].innerText.trim() : '';
          var staffStructure = cells[5] ? cells[5].innerText.trim() : '';
          var staffPosition = cells[6] ? cells[6].innerText.trim() : '';
          var count = parseInt(cells[9] ? cells[9].innerText.trim() : '0', 10) || 0;
          var occupied = parseInt(cells[10] ? cells[10].innerText.trim() : '0', 10) || 0;
          var vacant = Math.max(0, count - occupied);
          var pct = count > 0 ? Math.round((occupied / count) * 100) : 0;
          var staffActionsCell = cells[12] ? cells[12] : null;

          stat1 += occupied;
          stat2 += vacant;

          card.innerHTML =
            '<div class="istr-card-head">' +
              '<div class="istr-card-title-group">' +
                '<span class="istr-card-code-pill"><i class="fas fa-map-marker-alt"></i> ' + (staffFilial || 'Bakı Filialı') + '</span>' +
                '<h3 class="istr-card-title">' + staffPosition + '</h3>' +
              '</div>' +
              '<div class="istr-card-badges">' +
                '<span class="istr-status-badge ' + (vacant > 0 ? 'passive' : 'active') + '">' +
                  (vacant > 0 ? vacant + ' vakant yer' : 'Tam Doludur') +
                '</span>' +
              '</div>' +
            '</div>' +
            '<div class="istr-card-meta">' +
              '<div class="istr-meta-item full-width">' +
                '<span class="istr-meta-label"><i class="fas fa-sitemap"></i> Şöbə / Struktur</span>' +
                '<span class="istr-meta-val">' + staffStructure + '</span>' +
              '</div>' +
              '<div class="istr-meta-item full-width">' +
                '<div class="istr-occupancy-wrapper">' +
                  '<div class="istr-occupancy-labels">' +
                    '<span>Ştat Doluluğu: <strong>' + occupied + ' / ' + count + '</strong></span>' +
                    '<span>' + pct + '%</span>' +
                  '</div>' +
                  '<div class="istr-progress-bar-bg">' +
                    '<div class="istr-progress-bar-fill ' + (vacant > 0 ? 'warning' : '') + '" style="width:' + pct + '%;"></div>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="istr-card-actions"></div>';

          var staffActionBox = card.querySelector('.istr-card-actions');
          if (staffActionsCell && staffActionBox) {
            var sBtns = staffActionsCell.querySelectorAll('a, button');
            sBtns.forEach(function (btn) {
              var clone = btn.cloneNode(true);
              clone.classList.add('istr-action-btn');
              staffActionBox.appendChild(clone);
            });
          }
        }

        cardsList.appendChild(card);
      });

      injectKpiStrip(totalRows, stat1, stat2);
    }

    // ── STEP 4: LIVE CARD FILTERING ──
    function filterCardsLive(query) {
      var cards = document.querySelectorAll('#idrak-str-cards-list .istr-card');
      var visibleCount = 0;

      cards.forEach(function (card) {
        var text = card.innerText.toLowerCase();
        if (!query || text.includes(query)) {
          card.style.display = 'flex';
          visibleCount++;
        } else {
          card.style.display = 'none';
        }
      });

      var kpiVal = document.getElementById('istr-kpi-total');
      if (kpiVal) kpiVal.innerText = visibleCount;
    }

    // ── STEP 5: TOGGLE FILTER DRAWER ──
    function toggleFilterDrawer() {
      var filterForm = document.querySelector('form.filtering_form') || document.querySelector('form#filter-form');
      if (!filterForm) return;

      var existingDrawer = document.getElementById('idrak-str-filter-drawer');
      if (!existingDrawer) {
        existingDrawer = document.createElement('div');
        existingDrawer.id = 'idrak-str-filter-drawer';
        existingDrawer.innerHTML = '<div class="d-flex justify-content-between align-items-center mb-2"><h5 class="mb-0 font-size-14 fw-bold">Süzgəc & Axtarış</h5><button type="button" class="btn-close font-size-12" id="istr-btn-close-filter"></button></div>';
        existingDrawer.appendChild(filterForm);

        var list = document.getElementById('idrak-str-cards-list');
        if (list) list.parentNode.insertBefore(existingDrawer, list);

        var closeBtn = document.getElementById('istr-btn-close-filter');
        if (closeBtn) {
          closeBtn.addEventListener('click', function () {
            existingDrawer.classList.remove('open');
          });
        }
      }

      existingDrawer.classList.toggle('open');
    }

    // ── STEP 6: ENHANCE MOBILE ACCORDION FOR STRUCTURE DIAGRAM MODAL ──
    function enhanceDiagramModal() {
      var diagModal = document.getElementById('structure-chart-modal');
      if (!diagModal) return;

      // Ensure modal has a mobile drag handle
      var modalContent = diagModal.querySelector('.modal-content');
      if (modalContent && !modalContent.querySelector('.istr-sheet-handle')) {
        var handle = document.createElement('div');
        handle.className = 'istr-sheet-handle';
        modalContent.insertBefore(handle, modalContent.firstChild);
      }
    }

    // ── STEP 7: INITIALIZE & OBSERVE DATATABLES AJAX RELOADS ──
    function init() {
      injectHeader();
      buildMobileCards();
      enhanceDiagramModal();

      // MutationObserver on table tbody so pagination/filtering dynamically refreshes mobile cards
      var table = document.querySelector(pageConfig.tableId);
      if (table) {
        var observer = new MutationObserver(function () {
          buildMobileCards();
        });
        var tbody = table.querySelector('tbody');
        if (tbody) {
          observer.observe(tbody, { childList: true, subtree: true });
        }
      }
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }

    // Re-verify after AJAX completions
    if (window.jQuery) {
      window.jQuery(document).ajaxComplete(function (event, xhr, settings) {
        if (settings && settings.url && (settings.url.includes('/datatable') || settings.url.includes('/structure/'))) {
          setTimeout(buildMobileCards, 150);
        }
      });
    }
  })();
`;
