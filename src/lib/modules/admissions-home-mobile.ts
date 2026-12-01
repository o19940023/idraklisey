/**
 * 2026-2027 PREMIUM ADMISSIONS HOME HUB
 * Target role: "Şagird qəbulu və valideynlərlə iş üzrə rəhbər" (e.g. Türkan)
 * Page: /panel (dashboard only)
 *
 * Adds a banking-grade admissions overview under the KPI strip:
 *  - Dark navy "Qəbul statistikası" funnel chart (100% real DataTable counts)
 *  - "Son qəbul müraciətləri" live card list (same-origin JSON, zero web changes)
 *  - Tappable KPI metric cards -> iOS-style bottom sheets
 *  - Admissions detail bottom sheet with real profile / admissions actions
 */

export const ADMISSIONS_HOME_MOBILE_CSS = `
  /* =========================================================
     ADMISSIONS HOME HUB (Türkan role only)
     ========================================================= */
  #idrak-adm-home {
    display: flex !important;
    flex-direction: column !important;
    gap: 12px !important;
    margin: 2px 0 14px !important;
  }

  /* ---------- Dark premium chart card ---------- */
  .idm-chart-card {
    position: relative !important;
    overflow: hidden !important;
    background: linear-gradient(145deg, #081028 0%, #0E1D42 55%, #162E63 100%) !important;
    background-color: #081028 !important;
    border: 1px solid rgba(255, 255, 255, 0.1) !important;
    border-radius: 22px !important;
    box-shadow: 0 10px 26px rgba(8, 16, 40, 0.22) !important;
    padding: 15px 14px 14px !important;
  }

  .idm-chart-card::after {
    content: '' !important;
    position: absolute !important;
    top: -70px !important;
    right: -50px !important;
    width: 190px !important;
    height: 190px !important;
    border-radius: 50% !important;
    background: radial-gradient(circle, rgba(96, 165, 250, 0.24) 0%, rgba(96, 165, 250, 0) 70%) !important;
    pointer-events: none !important;
  }

  .idm-chart-head {
    position: relative !important;
    z-index: 1 !important;
    display: flex !important;
    align-items: flex-start !important;
    justify-content: space-between !important;
    gap: 10px !important;
    margin-bottom: 13px !important;
  }

  .idm-chart-kicker {
    font-size: 9px !important;
    font-weight: 800 !important;
    color: rgba(203, 213, 225, 0.68) !important;
    text-transform: uppercase !important;
    letter-spacing: 0.7px !important;
  }

  .idm-chart-title {
    font-size: 15px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    letter-spacing: -0.25px !important;
    line-height: 1.2 !important;
    margin-top: 2px !important;
  }

  .idm-chart-sub {
    font-size: 10.5px !important;
    font-weight: 600 !important;
    color: rgba(203, 213, 225, 0.62) !important;
    margin-top: 2px !important;
  }

  .idm-chart-total {
    text-align: right !important;
    flex-shrink: 0 !important;
    padding-top: 1px !important;
  }

  .idm-chart-total b {
    display: block !important;
    font-size: 22px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    letter-spacing: -0.8px !important;
    line-height: 1.05 !important;
  }

  .idm-chart-total span {
    display: block !important;
    font-size: 8.5px !important;
    font-weight: 800 !important;
    color: rgba(203, 213, 225, 0.58) !important;
    text-transform: uppercase !important;
    letter-spacing: 0.45px !important;
    margin-top: 2px !important;
  }

  .idm-bars {
    position: relative !important;
    z-index: 1 !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 9px !important;
  }

  .idm-bar-row {
    display: block !important;
    text-decoration: none !important;
    padding: 1px 0 !important;
    transition: opacity 0.15s ease !important;
  }

  .idm-bar-row:active {
    opacity: 0.72 !important;
  }

  .idm-bar-top {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
    margin-bottom: 4px !important;
  }

  .idm-bar-lbl {
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    font-size: 10.5px !important;
    font-weight: 700 !important;
    color: #CBD5E1 !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .idm-bar-dot {
    width: 7px !important;
    height: 7px !important;
    border-radius: 50% !important;
    flex-shrink: 0 !important;
    box-shadow: 0 0 8px rgba(255, 255, 255, 0.22) !important;
  }

  .idm-bar-val {
    font-size: 11.5px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    letter-spacing: -0.2px !important;
    flex-shrink: 0 !important;
  }

  .idm-bar-track {
    height: 7px !important;
    border-radius: 999px !important;
    background: rgba(255, 255, 255, 0.1) !important;
    overflow: hidden !important;
  }

  .idm-bar-fill {
    height: 100% !important;
    border-radius: 999px !important;
    width: 0 !important;
    transition: width 0.75s cubic-bezier(0.16, 1, 0.3, 1) !important;
    box-shadow: 0 0 12px rgba(255, 255, 255, 0.1) !important;
  }

  .idm-chart-card .idm-skel {
    background: linear-gradient(90deg, rgba(255, 255, 255, 0.08) 25%, rgba(255, 255, 255, 0.16) 37%, rgba(255, 255, 255, 0.08) 63%) !important;
    background-size: 400% 100% !important;
  }

  .idm-skel-bar {
    padding: 1px 0 !important;
  }

  .idm-skel-track {
    height: 7px !important;
    border-radius: 999px !important;
    margin-top: 7px !important;
    background: rgba(255, 255, 255, 0.1) !important;
  }

  /* ---------- White live list card ---------- */
  .idm-list-card {
    background: #FFFFFF !important;
    border-radius: 20px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 6px 20px rgba(15, 23, 42, 0.045) !important;
    overflow: hidden !important;
  }

  .idm-list-head {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 10px !important;
    padding: 13px 14px 9px !important;
  }

  .idm-list-title {
    font-size: 14px !important;
    font-weight: 900 !important;
    color: #0F172A !important;
    letter-spacing: -0.2px !important;
    line-height: 1.2 !important;
  }

  .idm-list-sub {
    font-size: 10px !important;
    font-weight: 600 !important;
    color: #94A3B8 !important;
    margin-top: 2px !important;
  }

  .idm-list-tools {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
    flex-shrink: 0 !important;
  }

  .idm-list-link {
    font-size: 11.5px !important;
    font-weight: 800 !important;
    color: #2563EB !important;
    text-decoration: none !important;
    white-space: nowrap !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 3px !important;
  }

  .idm-refresh-btn {
    width: 28px !important;
    height: 28px !important;
    border-radius: 9px !important;
    border: 1px solid #E2E8F0 !important;
    background: #FFFFFF !important;
    color: #64748B !important;
    font-size: 11px !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    padding: 0 !important;
  }

  .idm-refresh-btn.spinning i {
    animation: idmSpin 0.8s linear infinite !important;
  }

  @keyframes idmSpin {
    to { transform: rotate(360deg); }
  }

  .idm-recent-list {
    display: flex !important;
    flex-direction: column !important;
  }

  .idm-recent-item {
    display: flex !important;
    align-items: center !important;
    gap: 10px !important;
    width: 100% !important;
    padding: 10px 12px !important;
    background: transparent !important;
    border: 0 !important;
    border-top: 1px solid #F1F5F9 !important;
    text-align: left !important;
    cursor: pointer !important;
    -webkit-tap-highlight-color: transparent !important;
  }

  .idm-recent-item:active {
    background: #F8FAFC !important;
  }

  .idm-avatar {
    width: 40px !important;
    height: 40px !important;
    border-radius: 13px !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    color: #FFFFFF !important;
    font-size: 12.5px !important;
    font-weight: 900 !important;
    letter-spacing: 0.2px !important;
    flex-shrink: 0 !important;
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.18) !important;
  }

  .idm-item-main {
    flex: 1 !important;
    min-width: 0 !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 2px !important;
  }

  .idm-item-name {
    font-size: 12.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    line-height: 1.25 !important;
  }

  .idm-item-meta {
    font-size: 10.5px !important;
    font-weight: 600 !important;
    color: #94A3B8 !important;
    display: flex !important;
    align-items: center !important;
    gap: 4px !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .idm-status-pill {
    font-size: 9px !important;
    font-weight: 800 !important;
    padding: 3px 7px !important;
    border-radius: 999px !important;
    white-space: nowrap !important;
    flex-shrink: 0 !important;
    letter-spacing: 0.1px !important;
  }

  .idm-status-pill.is-warn {
    background: #FEF3C7 !important;
    color: #B45309 !important;
  }

  .idm-status-pill.is-ok {
    background: #D1FAE5 !important;
    color: #047857 !important;
  }

  .idm-status-pill.is-danger {
    background: #FFE4E6 !important;
    color: #BE123C !important;
  }

  .idm-status-pill.is-info {
    background: #E0F2FE !important;
    color: #0369A1 !important;
  }

  .idm-status-pill.is-muted {
    background: #F1F5F9 !important;
    color: #64748B !important;
  }

  .idm-chev {
    font-size: 16px !important;
    color: #CBD5E1 !important;
    font-weight: 800 !important;
    flex-shrink: 0 !important;
    line-height: 1 !important;
  }

  /* ---------- Skeletons ---------- */
  .idm-skel {
    background: linear-gradient(90deg, #F1F5F9 25%, #E2E8F0 37%, #F1F5F9 63%) !important;
    background-size: 400% 100% !important;
    border-radius: 8px !important;
    animation: idmShimmer 1.3s ease infinite !important;
  }

  @keyframes idmShimmer {
    0% { background-position: 100% 0; }
    100% { background-position: 0 0; }
  }

  .idm-skel-row {
    display: flex !important;
    align-items: center !important;
    gap: 10px !important;
    padding: 10px 12px !important;
    border-top: 1px solid #F8FAFC !important;
  }

  .idm-skel-av {
    width: 40px !important;
    height: 40px !important;
    border-radius: 13px !important;
    flex-shrink: 0 !important;
  }

  .idm-skel-lines {
    flex: 1 !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 6px !important;
  }

  .idm-skel-line {
    height: 9px !important;
    border-radius: 999px !important;
  }

  /* ---------- Empty / error states ---------- */
  .idm-empty {
    padding: 22px 16px !important;
    text-align: center !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    gap: 7px !important;
  }

  .idm-empty-ico {
    width: 44px !important;
    height: 44px !important;
    border-radius: 14px !important;
    background: #EFF6FF !important;
    color: #2563EB !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 18px !important;
    margin-bottom: 2px !important;
  }

  .idm-empty-title {
    font-size: 12.5px !important;
    font-weight: 800 !important;
    color: #334155 !important;
    line-height: 1.3 !important;
  }

  .idm-empty-sub {
    font-size: 11px !important;
    font-weight: 500 !important;
    color: #94A3B8 !important;
    line-height: 1.45 !important;
    max-width: 280px !important;
  }

  .idm-chart-card .idm-empty-title {
    color: #E2E8F0 !important;
  }

  .idm-chart-card .idm-empty-sub {
    color: rgba(203, 213, 225, 0.6) !important;
  }

  .idm-retry {
    margin-top: 4px !important;
    padding: 7px 14px !important;
    border-radius: 10px !important;
    border: 1px solid #BFDBFE !important;
    background: #EFF6FF !important;
    color: #1D4ED8 !important;
    font-size: 11.5px !important;
    font-weight: 800 !important;
  }

  /* ---------- Tappable KPI metric cards ---------- */
  .dashboard-page .metric-card.idm-kpi-tap {
    cursor: pointer !important;
    position: relative !important;
    transition: transform 0.12s ease, box-shadow 0.12s ease !important;
  }

  .dashboard-page .metric-card.idm-kpi-tap:active {
    transform: scale(0.975) !important;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06) !important;
  }

  .idm-kpi-hint {
    display: flex !important;
    align-items: center !important;
    justify-content: flex-end !important;
    gap: 3px !important;
    font-size: 9px !important;
    font-weight: 800 !important;
    color: #94A3B8 !important;
    letter-spacing: 0.2px !important;
    margin-top: 6px !important;
    line-height: 1 !important;
  }

  /* ---------- 2026 iOS bottom sheet ---------- */
  #idm-sheet-backdrop {
    position: fixed !important;
    inset: 0 !important;
    background: rgba(2, 6, 23, 0.72) !important;
    backdrop-filter: blur(8px) !important;
    -webkit-backdrop-filter: blur(8px) !important;
    z-index: 99998 !important;
    display: flex !important;
    align-items: flex-end !important;
    justify-content: center !important;
    opacity: 0 !important;
    transition: opacity 0.22s ease !important;
  }

  #idm-sheet-backdrop.open {
    opacity: 1 !important;
  }

  #idm-sheet {
    width: 100% !important;
    max-height: 88vh !important;
    background: #F4F7FC !important;
    border-top-left-radius: 28px !important;
    border-top-right-radius: 28px !important;
    overflow: hidden !important;
    display: flex !important;
    flex-direction: column !important;
    box-shadow: 0 -16px 48px rgba(0, 0, 0, 0.38) !important;
    transform: translateY(100%) !important;
    transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1) !important;
  }

  #idm-sheet-backdrop.open #idm-sheet {
    transform: translateY(0) !important;
  }

  .idm-sheet-head {
    background: linear-gradient(180deg, #081028 0%, #10204A 100%) !important;
    background-color: #081028 !important;
    padding: 12px 16px 16px !important;
    color: #FFFFFF !important;
    flex-shrink: 0 !important;
    touch-action: none !important;
  }

  .idm-sheet-handle {
    width: 40px !important;
    height: 4px !important;
    border-radius: 999px !important;
    background: rgba(255, 255, 255, 0.25) !important;
    margin: 0 auto 12px auto !important;
  }

  .idm-sheet-head-row {
    display: flex !important;
    align-items: center !important;
    gap: 12px !important;
  }

  .idm-sheet-avatar {
    width: 50px !important;
    height: 50px !important;
    border-radius: 16px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 16px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    border: 1.5px solid rgba(255, 255, 255, 0.22) !important;
    flex-shrink: 0 !important;
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12) !important;
  }

  .idm-sheet-head-main {
    flex: 1 !important;
    min-width: 0 !important;
  }

  .idm-sheet-name {
    font-size: 16px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    line-height: 1.25 !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .idm-sheet-sub {
    font-size: 11px !important;
    font-weight: 600 !important;
    color: rgba(203, 213, 225, 0.8) !important;
    margin-top: 2px !important;
  }

  .idm-sheet-pills {
    display: flex !important;
    gap: 6px !important;
    flex-wrap: wrap !important;
    margin-top: 5px !important;
  }

  .idm-sheet-pill {
    background: rgba(96, 165, 250, 0.22) !important;
    color: #BFDBFE !important;
    font-size: 10.5px !important;
    font-weight: 700 !important;
    padding: 2px 8px !important;
    border-radius: 999px !important;
    max-width: 100% !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    white-space: nowrap !important;
  }

  .idm-sheet-pill.ok {
    background: rgba(16, 185, 129, 0.22) !important;
    color: #6EE7B7 !important;
  }

  .idm-sheet-pill.warn {
    background: rgba(245, 158, 11, 0.22) !important;
    color: #FCD34D !important;
  }

  .idm-sheet-pill.danger {
    background: rgba(244, 63, 94, 0.22) !important;
    color: #FDA4AF !important;
  }

  .idm-sheet-pill.info {
    background: rgba(56, 189, 248, 0.22) !important;
    color: #7DD3FC !important;
  }

  .idm-sheet-pill.muted {
    background: rgba(148, 163, 184, 0.22) !important;
    color: #E2E8F0 !important;
  }

  .idm-sheet-close {
    width: 34px !important;
    height: 34px !important;
    border-radius: 50% !important;
    border: 1px solid rgba(255, 255, 255, 0.18) !important;
    background: rgba(255, 255, 255, 0.09) !important;
    color: #FFFFFF !important;
    font-size: 15px !important;
    font-weight: 700 !important;
    flex-shrink: 0 !important;
    padding: 0 !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
  }

  .idm-sheet-body {
    padding: 14px 16px calc(104px + env(safe-area-inset-bottom, 0px)) !important;
    overflow-y: auto !important;
    -webkit-overflow-scrolling: touch !important;
    flex: 1 !important;
  }

  .idm-sheet-grid {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 8px !important;
    margin-bottom: 14px !important;
  }

  .idm-sheet-cell {
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    border-radius: 14px !important;
    padding: 9px 11px !important;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.03) !important;
  }

  .idm-sheet-cell.full {
    grid-column: 1 / -1 !important;
  }

  .idm-sheet-k {
    font-size: 9.5px !important;
    font-weight: 800 !important;
    color: #64748B !important;
    text-transform: uppercase !important;
    letter-spacing: 0.35px !important;
  }

  .idm-sheet-v {
    font-size: 13px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    margin-top: 2px !important;
    word-break: break-word !important;
  }

  .idm-sheet-stats {
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    border-radius: 16px !important;
    padding: 4px 12px !important;
    margin-bottom: 14px !important;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.03) !important;
  }

  .idm-sheet-stat-row {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 10px !important;
    padding: 9px 0 !important;
    border-bottom: 1px solid #F1F5F9 !important;
  }

  .idm-sheet-stat-row:last-child {
    border-bottom: none !important;
  }

  .idm-sheet-stat-lbl {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    color: #475569 !important;
  }

  .idm-sheet-stat-ico {
    width: 28px !important;
    height: 28px !important;
    border-radius: 9px !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 12px !important;
    flex-shrink: 0 !important;
  }

  .idm-sheet-stat-val {
    font-size: 15px !important;
    font-weight: 900 !important;
    color: #0F172A !important;
    letter-spacing: -0.2px !important;
  }

  .idm-sheet-sec {
    font-size: 11px !important;
    font-weight: 800 !important;
    color: #64748B !important;
    text-transform: uppercase !important;
    letter-spacing: 0.5px !important;
    margin: 2px 0 8px 2px !important;
  }

  .idm-sheet-actions {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 8px !important;
  }

  .idm-sheet-act {
    display: flex !important;
    align-items: center !important;
    justify-content: flex-start !important;
    gap: 9px !important;
    min-height: 46px !important;
    padding: 9px 11px !important;
    border-radius: 15px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    background: #FFFFFF !important;
    color: #0F172A !important;
    font-size: 12px !important;
    font-weight: 800 !important;
    text-align: left !important;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.035) !important;
    text-decoration: none !important;
    transition: transform 0.12s ease !important;
  }

  .idm-sheet-act:active {
    transform: scale(0.96) !important;
  }

  .idm-sheet-act-ico {
    width: 30px !important;
    height: 30px !important;
    border-radius: 9px !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 13px !important;
    flex-shrink: 0 !important;
  }

  .idm-sheet-act.primary {
    background: #EFF6FF !important;
    border-color: #BFDBFE !important;
    color: #1D4ED8 !important;
  }

  .idm-sheet-act.success {
    background: #ECFDF5 !important;
    border-color: #A7F3D0 !important;
    color: #047857 !important;
  }

  .idm-sheet-act.danger {
    background: #FEF2F2 !important;
    border-color: #FECACA !important;
    color: #DC2626 !important;
  }
`;

export const ADMISSIONS_HOME_MOBILE_JS = `
(function() {
  try {
    if (document.getElementById('idrak-adm-home')) return;

    var dash = document.querySelector('.dashboard-page');
    if (!dash) return;

    var roleEl = document.querySelector('#page-header-user-dropdown small, .vertical-menu small');
    var roleTxt = String(window.__IDRAK_USER_ROLE || (roleEl ? roleEl.textContent : '') || '').toLowerCase();
    var isSpecialistRole = roleTxt.indexOf('mütəxəssis') !== -1
      || roleTxt.indexOf('mutexessis') !== -1
      || roleTxt.indexOf('mütexessis') !== -1
      || roleTxt.indexOf('specialist') !== -1;
    var isAdmissions = !isSpecialistRole && (roleTxt.indexOf('qəbul') !== -1
      || roleTxt.indexOf('qebul') !== -1
      || roleTxt.indexOf('valideynlərlə') !== -1
      || roleTxt.indexOf('valideynlerle') !== -1
      || roleTxt.indexOf('admission') !== -1);
    if (!isAdmissions) return;

    var origin = window.location.origin;
    var admissionsUrl = origin + '/panel/academic/students/admissions';
    var dtBase = origin + '/panel/datatable/gopanel.academic.students.admissions';

    var esc = function(s) {
      return String(s == null ? '' : s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    };

    var getInitials = function(name) {
      var parts = String(name || '').trim().split(/\\s+/).filter(Boolean);
      if (parts.length >= 2) {
        return (parts[0].charAt(0) + parts[1].charAt(0)).toUpperCase();
      }
      return (parts[0] ? parts[0].slice(0, 2) : 'M').toUpperCase();
    };

    var AVATAR_GRADIENTS = [
      'linear-gradient(135deg,#2563EB,#60A5FA)',
      'linear-gradient(135deg,#7C3AED,#A78BFA)',
      'linear-gradient(135deg,#059669,#34D399)',
      'linear-gradient(135deg,#D97706,#FBBF24)',
      'linear-gradient(135deg,#DB2777,#F472B6)',
      'linear-gradient(135deg,#0891B2,#22D3EE)'
    ];

    var gradientFor = function(name) {
      var sum = 0;
      var txt = String(name || 'M');
      for (var i = 0; i < txt.length; i++) sum += txt.charCodeAt(i);
      return AVATAR_GRADIENTS[sum % AVATAR_GRADIENTS.length];
    };

    var findMenuLink = function(includes, excludes) {
      var links = document.querySelectorAll('#side-menu a[href], #idrak-staff-mobile-hub a[href]');
      for (var i = 0; i < links.length; i++) {
        var href = links[i].getAttribute('href') || '';
        if (!href || href === '#' || href.indexOf('javascript:') === 0) continue;
        var full = links[i].href || href;
        var low = full.toLowerCase();
        var ok = false;
        for (var k = 0; k < includes.length; k++) {
          if (low.indexOf(includes[k]) !== -1) { ok = true; break; }
        }
        if (!ok) continue;
        var blocked = false;
        if (excludes) {
          for (var x = 0; x < excludes.length; x++) {
            if (low.indexOf(excludes[x]) !== -1) { blocked = true; break; }
          }
        }
        if (blocked) continue;
        return full;
      }
      return '';
    };

    var studentsUrl = findMenuLink(['/academic/students'], ['/admissions', '/profile', '/get-form', '/save', '/edit', '/import']);
    var invoicesUrl = findMenuLink(['student-invoices', 'student_invoices'], []);
    var ticketsUrl = findMenuLink(['/tickets'], []) || (origin + '/panel/tickets');
    var medicalUrl = findMenuLink(['/medical'], []);
    var psyUrl = findMenuLink(['/psicology', '/psychology'], []);

    var state = { counts: null, items: null, ts: 0, loading: false };

    var emptyStateHtml = function(title, sub) {
      return '<div class="idm-empty">'
        + '<div class="idm-empty-ico"><i class="fas fa-inbox"></i></div>'
        + '<div class="idm-empty-title">' + esc(title) + '</div>'
        + '<div class="idm-empty-sub">' + esc(sub) + '</div>'
        + '</div>';
    };

    var errorStateHtml = function(title, sub) {
      return '<div class="idm-empty">'
        + '<div class="idm-empty-ico" style="background:#FEF2F2;color:#DC2626;"><i class="fas fa-exclamation-triangle"></i></div>'
        + '<div class="idm-empty-title">' + esc(title) + '</div>'
        + '<div class="idm-empty-sub">' + esc(sub) + '</div>'
        + '<button type="button" class="idm-retry">Yenidən cəhd et</button>'
        + '</div>';
    };

    var funnelSkeleton = function() {
      var h = '';
      for (var i = 0; i < 5; i++) {
        h += '<div class="idm-skel-bar">'
          + '<div class="idm-skel" style="height:8px;border-radius:999px;width:' + (42 + (i % 3) * 13) + '%;"></div>'
          + '<div class="idm-skel-track"></div>'
          + '</div>';
      }
      return h;
    };

    var recentSkeleton = function() {
      var h = '';
      for (var i = 0; i < 4; i++) {
        h += '<div class="idm-skel-row">'
          + '<div class="idm-skel idm-skel-av"></div>'
          + '<div class="idm-skel-lines">'
          +   '<div class="idm-skel idm-skel-line" style="width:' + (52 + (i % 3) * 10) + '%;"></div>'
          +   '<div class="idm-skel idm-skel-line" style="width:' + (30 + (i % 2) * 12) + '%;height:7px;"></div>'
          + '</div>'
          + '<div class="idm-skel idm-skel-line" style="width:46px;height:16px;border-radius:999px;"></div>'
          + '</div>';
      }
      return h;
    };

    var root = document.createElement('div');
    root.id = 'idrak-adm-home';
    root.innerHTML = ''
      + '<div class="idm-chart-card" id="idm-funnel-card">'
      +   '<div class="idm-chart-head">'
      +     '<div>'
      +       '<div class="idm-chart-kicker">QƏBUL STATİSTİKASI</div>'
      +       '<div class="idm-chart-title">Mərhələlər üzrə</div>'
      +       '<div class="idm-chart-sub" id="idm-year-lbl">Cari tədris ili</div>'
      +     '</div>'
      +     '<div class="idm-chart-total"><b id="idm-funnel-total">—</b><span>müraciət</span></div>'
      +   '</div>'
      +   '<div class="idm-bars" id="idm-bars">' + funnelSkeleton() + '</div>'
      + '</div>'
      + '<div class="idm-list-card">'
      +   '<div class="idm-list-head">'
      +     '<div>'
      +       '<div class="idm-list-title">Son qəbul müraciətləri</div>'
      +       '<div class="idm-list-sub">Gözləyən müraciətlər</div>'
      +     '</div>'
      +     '<div class="idm-list-tools">'
      +       '<button type="button" id="idm-refresh" class="idm-refresh-btn" aria-label="Yenilə"><i class="fas fa-sync-alt"></i></button>'
      +       '<a class="idm-list-link" href="' + esc(admissionsUrl + '?tab=pending') + '">Hamısı ›</a>'
      +     '</div>'
      +   '</div>'
      +   '<div id="idm-recent-list" class="idm-recent-list">' + recentSkeleton() + '</div>'
      + '</div>';

    var kpiRow = null;
    var rows = dash.querySelectorAll('.row.g-3.mb-4');
    for (var r = 0; r < rows.length; r++) {
      if (rows[r].querySelector('.metric-card')) { kpiRow = rows[r]; break; }
    }
    if (kpiRow && kpiRow.parentNode) {
      kpiRow.parentNode.insertBefore(root, kpiRow.nextSibling);
    } else {
      var container = dash.querySelector('.container-fluid') || dash;
      container.appendChild(root);
    }

    var yearEl = document.getElementById('idm-year-lbl');
    var bannerEl = document.querySelector('.dashboard-page .dash-hero-banner');
    if (yearEl && bannerEl) {
      var ym = (bannerEl.textContent || '').match(/(20\\d{2})\\s*[-–]\\s*(20\\d{2})/);
      if (ym) yearEl.textContent = ym[1] + '–' + ym[2] + ' tədris ili';
    }

    var numFrom = function(el) {
      var m = (el && el.textContent ? el.textContent : '').replace(/[^0-9]/g, '');
      return m ? parseInt(m, 10) : 0;
    };

    var getMetricCard = function(keyword) {
      var cards = dash.querySelectorAll('.metric-card');
      for (var i = 0; i < cards.length; i++) {
        var lbl = cards[i].querySelector('.metric-label');
        var txt = lbl ? (lbl.textContent || '').toUpperCase() : '';
        if (txt.indexOf(keyword) !== -1) return cards[i];
      }
      return null;
    };

    var statusTone = function(txt) {
      var t = String(txt || '').toLowerCase();
      if (t.indexOf('imtina') !== -1 || t.indexOf('rədd') !== -1 || t.indexOf('rejected') !== -1) return 'danger';
      if (t.indexOf('müqavilə') !== -1 || t.indexOf('aktiv') !== -1 || t.indexOf('təsdiq') !== -1 || t.indexOf('qəbul edil') !== -1) return 'ok';
      if (t.indexOf('gözlə') !== -1 || t.indexOf('pending') !== -1 || t.indexOf('yoxlama') !== -1) return 'warn';
      if (t.indexOf('imtahan') !== -1 || t.indexOf('psixolo') !== -1) return 'info';
      return 'muted';
    };

    var parseRow = function(item) {
      var tmp = document.createElement('div');
      var txt = function(html) {
        if (!html) return '';
        tmp.innerHTML = html;
        return (tmp.textContent || '').replace(/\\s+/g, ' ').trim();
      };

      var name = (item.name || '').trim();
      var surname = (item.surname || '').trim();
      var father = (item.father_name || '').trim();
      var fullName = [name, surname].filter(Boolean).join(' ') || 'Müraciətçi';
      var fullWithFather = [name, surname, father].filter(Boolean).join(' ');

      var classTxt = txt(item.class_name);
      var sectionTxt = txt(item.class_section);
      var classLabel = '';
      if (classTxt && classTxt !== '-' && classTxt !== '—') {
        classLabel = classTxt + ((sectionTxt && sectionTxt !== '-' && sectionTxt !== '—') ? sectionTxt : '');
      } else {
        classLabel = 'Sinif təyin edilməyib';
      }

      var status = txt(item.status);
      if (!status || status === '-' || status === '—') status = 'Gözlənilir';

      var opTxt = txt(item.operation_dates);
      var appDate = '';
      var m = opTxt.match(/Mür:\\s*([0-9]{2}\\.[0-9]{2}\\.[0-9]{4})/);
      if (m) appDate = m[1];

      var contractDate = txt(item.contract_date);
      if (contractDate === '-' || contractDate === '—') contractDate = '';

      var profileHref = '';
      if (item.actions) {
        tmp.innerHTML = item.actions;
        var links = tmp.querySelectorAll('a[href]');
        for (var i = 0; i < links.length; i++) {
          var href = links[i].getAttribute('href') || '';
          if (href.indexOf('/profile') !== -1 && !profileHref) profileHref = href;
        }
      }

      return {
        fullName: fullWithFather || fullName,
        shortName: fullName,
        initials: getInitials(fullName),
        grad: gradientFor(fullName),
        classLabel: classLabel,
        status: status,
        tone: statusTone(status),
        appDate: appDate,
        contractDate: contractDate,
        profileHref: profileHref
      };
    };

    var FUNNEL_STAGES = [
      { key: 'pending', tab: 'pending', label: 'Gözləyən', dot: '#FBBF24', grad: 'linear-gradient(90deg,#F59E0B,#FBBF24)' },
      { key: 'contracted', tab: 'contracted', label: 'Müqaviləli', dot: '#34D399', grad: 'linear-gradient(90deg,#10B981,#34D399)' },
      { key: 'rejected_exam', tab: 'rejected_exam', label: 'İmtahanda kəsilib', dot: '#38BDF8', grad: 'linear-gradient(90deg,#0EA5E9,#38BDF8)' },
      { key: 'rejected_psychology', tab: 'rejected_psychology', label: 'Psixoloji uyğunsuz', dot: '#A78BFA', grad: 'linear-gradient(90deg,#8B5CF6,#A78BFA)' },
      { key: 'refused', tab: 'refused', label: 'Rədd edilib', dot: '#FB7185', grad: 'linear-gradient(90deg,#F43F5E,#FB7185)' }
    ];

    var renderFunnel = function(counts, failed) {
      var wrap = document.getElementById('idm-bars');
      var totalEl = document.getElementById('idm-funnel-total');
      if (!wrap) return;

      if (failed) {
        if (totalEl) totalEl.textContent = '—';
        wrap.innerHTML = errorStateHtml('Statistika yüklənə bilmədi', 'Bağlantını yoxlayıb yenidən cəhd edin.');
        return;
      }

      var total = 0;
      var max = 1;
      for (var i = 0; i < FUNNEL_STAGES.length; i++) {
        var v = counts[FUNNEL_STAGES[i].key] || 0;
        total += v;
        if (v > max) max = v;
      }

      if (totalEl) totalEl.textContent = String(total);

      if (total === 0) {
        wrap.innerHTML = emptyStateHtml('Qəbul məlumatı yoxdur', 'Yeni müraciətlər daxil olduqda burada görünəcək.');
        return;
      }

      var html = '';
      for (var s = 0; s < FUNNEL_STAGES.length; s++) {
        var stage = FUNNEL_STAGES[s];
        var count = counts[stage.key] || 0;
        var pct = Math.round((count / max) * 100);
        if (count > 0 && pct < 6) pct = 6;
        html += '<a class="idm-bar-row" href="' + esc(admissionsUrl + '?tab=' + stage.tab) + '">'
          + '<div class="idm-bar-top">'
          +   '<span class="idm-bar-lbl"><span class="idm-bar-dot" style="background:' + stage.dot + ';"></span>' + esc(stage.label) + '</span>'
          +   '<span class="idm-bar-val">' + count + '</span>'
          + '</div>'
          + '<div class="idm-bar-track"><div class="idm-bar-fill" style="background:' + stage.grad + ';" data-w="' + pct + '"></div></div>'
          + '</a>';
      }
      wrap.innerHTML = html;

      setTimeout(function() {
        var fills = wrap.querySelectorAll('.idm-bar-fill');
        for (var f = 0; f < fills.length; f++) {
          fills[f].style.width = (fills[f].getAttribute('data-w') || 0) + '%';
        }
      }, 60);
    };

    var renderRecent = function(items, pendingOk) {
      var wrap = document.getElementById('idm-recent-list');
      if (!wrap) return;

      if (!pendingOk) {
        wrap.innerHTML = errorStateHtml('Müraciətlər yüklənmədi', 'Yeniləmə düyməsi ilə yenidən cəhd edin.');
        return;
      }

      if (!items || !items.length) {
        wrap.innerHTML = emptyStateHtml('Hazırda gözləyən müraciət yoxdur', 'Yeni müraciətlər daxil olduqda burada avtomatik görünəcək.');
        return;
      }

      var html = '';
      for (var i = 0; i < items.length; i++) {
        var it = items[i];
        html += '<button type="button" class="idm-recent-item" data-idm-idx="' + i + '">'
          + '<span class="idm-avatar" style="background:' + it.grad + ';">' + esc(it.initials) + '</span>'
          + '<span class="idm-item-main">'
          +   '<span class="idm-item-name">' + esc(it.fullName) + '</span>'
          +   '<span class="idm-item-meta">'
          +     '<i class="fas fa-school" style="font-size:9px;color:#CBD5E1;"></i>'
          +     esc(it.classLabel)
          +     (it.appDate ? '<span style="color:#CBD5E1;">•</span>' + esc(it.appDate) : '')
          +   '</span>'
          + '</span>'
          + '<span class="idm-status-pill is-' + it.tone + '">' + esc(it.status) + '</span>'
          + '<span class="idm-chev">›</span>'
          + '</button>';
      }
      wrap.innerHTML = html;
    };

    var renderAll = function(counts, items, allFailed, pendingOk) {
      renderFunnel(counts, allFailed);
      renderRecent(items, pendingOk);
    };

    var fetchTab = function(tab, length) {
      var url = dtBase + '?draw=1&start=0&length=' + length
        + '&tab=' + encodeURIComponent(tab)
        + '&_=' + Date.now();
      return fetch(url, {
        credentials: 'same-origin',
        headers: { 'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json' }
      }).then(function(res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      });
    };

    var safeFetch = function(tab, length) {
      return fetchTab(tab, length).catch(function() { return null; });
    };

    var setSkeletons = function() {
      var bars = document.getElementById('idm-bars');
      var list = document.getElementById('idm-recent-list');
      var totalEl = document.getElementById('idm-funnel-total');
      if (bars) bars.innerHTML = funnelSkeleton();
      if (list) list.innerHTML = recentSkeleton();
      if (totalEl) totalEl.textContent = '—';
    };

    var loadData = function(force) {
      if (state.loading) return;
      if (!force && state.counts && state.items && (Date.now() - state.ts) < 120000) {
        renderAll(state.counts, state.items, false, true);
        return;
      }

      state.loading = true;
      setSkeletons();

      var refreshBtn = document.getElementById('idm-refresh');
      if (refreshBtn) refreshBtn.classList.add('spinning');

      Promise.all([
        safeFetch('pending', 6),
        safeFetch('contracted', 1),
        safeFetch('rejected_exam', 1),
        safeFetch('rejected_psychology', 1),
        safeFetch('refused', 1)
      ]).then(function(res) {
        var pendingRes = res[0];
        var counts = {
          pending: pendingRes && typeof pendingRes.recordsFiltered === 'number' ? pendingRes.recordsFiltered : 0,
          contracted: res[1] && typeof res[1].recordsFiltered === 'number' ? res[1].recordsFiltered : 0,
          rejected_exam: res[2] && typeof res[2].recordsFiltered === 'number' ? res[2].recordsFiltered : 0,
          rejected_psychology: res[3] && typeof res[3].recordsFiltered === 'number' ? res[3].recordsFiltered : 0,
          refused: res[4] && typeof res[4].recordsFiltered === 'number' ? res[4].recordsFiltered : 0
        };

        var items = [];
        if (pendingRes && pendingRes.data && pendingRes.data.length) {
          for (var i = 0; i < pendingRes.data.length; i++) {
            items.push(parseRow(pendingRes.data[i]));
          }
        }

        var anyOk = !!pendingRes || !!res[1] || !!res[2] || !!res[3] || !!res[4];
        var pendingOk = !!pendingRes;

        state = { counts: counts, items: items, ts: Date.now(), loading: false };
        window.__idmAdmCache = state;

        renderAll(counts, items, !anyOk, pendingOk);

        if (refreshBtn) refreshBtn.classList.remove('spinning');
      }).catch(function() {
        state.loading = false;
        if (refreshBtn) refreshBtn.classList.remove('spinning');
        renderFunnel({ pending: 0, contracted: 0, rejected_exam: 0, rejected_psychology: 0, refused: 0 }, true);
        renderRecent([], false);
      });
    };

    var openSheet = function(opts) {
      var pillsHtml = '';
      if (opts.pills) {
        for (var p = 0; p < opts.pills.length; p++) {
          var pill = opts.pills[p];
          if (!pill || !pill.text) continue;
          pillsHtml += '<span class="idm-sheet-pill ' + (pill.tone || '') + '">' + esc(pill.text) + '</span>';
        }
      }

      var avatarHtml = opts.initials
        ? '<div class="idm-sheet-avatar" style="background:' + opts.grad + ';">' + esc(opts.initials) + '</div>'
        : '<div class="idm-sheet-avatar" style="background:' + opts.grad + ';"><i class="fas ' + (opts.icon || 'fa-chart-pie') + '"></i></div>';

      var statsHtml = '';
      if (opts.stats) {
        for (var s = 0; s < opts.stats.length; s++) {
          var st = opts.stats[s];
          statsHtml += '<div class="idm-sheet-stat-row">'
            + '<span class="idm-sheet-stat-lbl">'
            +   '<span class="idm-sheet-stat-ico" style="background:' + st.bg + ';color:' + st.fg + ';"><i class="fas ' + st.ico + '"></i></span>'
            +   esc(st.label)
            + '</span>'
            + '<span class="idm-sheet-stat-val">' + st.value + '</span>'
            + '</div>';
        }
      }

      var cellsHtml = '';
      if (opts.cells) {
        for (var c = 0; c < opts.cells.length; c++) {
          var cell = opts.cells[c];
          cellsHtml += '<div class="idm-sheet-cell' + (cell.full ? ' full' : '') + '">'
            + '<div class="idm-sheet-k">' + esc(cell.k) + '</div>'
            + '<div class="idm-sheet-v">' + esc(cell.v) + '</div>'
            + '</div>';
        }
      }

      var actionsHtml = '';
      if (opts.actions) {
        for (var a = 0; a < opts.actions.length; a++) {
          var act = opts.actions[a];
          actionsHtml += '<a class="idm-sheet-act ' + (act.cls || '') + '" href="' + esc(act.href) + '" data-idm-close="1">'
            + '<span class="idm-sheet-act-ico" style="background:' + act.bg + ';color:' + act.fg + ';"><i class="fas ' + act.ico + '"></i></span>'
            + '<span style="flex:1;min-width:0;line-height:1.2;">' + esc(act.label) + '</span>'
            + '</a>';
        }
      }

      var bd = document.createElement('div');
      bd.id = 'idm-sheet-backdrop';
      bd.innerHTML = '<div id="idm-sheet" role="dialog" aria-modal="true">'
        + '<div class="idm-sheet-head">'
        +   '<div class="idm-sheet-handle"></div>'
        +   '<div class="idm-sheet-head-row">'
        +     avatarHtml
        +     '<div class="idm-sheet-head-main">'
        +       '<div class="idm-sheet-name">' + esc(opts.name) + '</div>'
        +       (opts.subtitle ? '<div class="idm-sheet-sub">' + esc(opts.subtitle) + '</div>' : '')
        +       (pillsHtml ? '<div class="idm-sheet-pills">' + pillsHtml + '</div>' : '')
        +     '</div>'
        +     '<button type="button" id="idm-sheet-close" class="idm-sheet-close" aria-label="Bağla">✕</button>'
        +   '</div>'
        + '</div>'
        + '<div class="idm-sheet-body">'
        +   (statsHtml ? '<div class="idm-sheet-sec">Göstəricilər</div><div class="idm-sheet-stats">' + statsHtml + '</div>' : '')
        +   (cellsHtml ? '<div class="idm-sheet-grid">' + cellsHtml + '</div>' : '')
        +   (actionsHtml ? '<div class="idm-sheet-sec">Əməliyyatlar</div><div class="idm-sheet-actions">' + actionsHtml + '</div>' : '')
        + '</div>'
        + '</div>';

      document.body.appendChild(bd);

      var sheet = bd.querySelector('#idm-sheet');
      var head = bd.querySelector('.idm-sheet-head');

      var closeSheet = function(instant) {
        if (!bd || !bd.parentNode) return;
        if (instant) {
          bd.parentNode.removeChild(bd);
          document.documentElement.style.removeProperty('overflow');
          return;
        }
        bd.classList.remove('open');
        setTimeout(function() {
          if (bd.parentNode) bd.parentNode.removeChild(bd);
          document.documentElement.style.removeProperty('overflow');
        }, 280);
      };

      document.documentElement.style.setProperty('overflow', 'hidden', 'important');
      window.requestAnimationFrame(function() { bd.classList.add('open'); });

      bd.addEventListener('click', function(ev) {
        if (ev.target === bd || (ev.target && ev.target.id === 'idm-sheet-close')) {
          closeSheet();
          return;
        }
        var act = ev.target && ev.target.closest ? ev.target.closest('[data-idm-close]') : null;
        if (act) closeSheet(true);
      });

      if (head && sheet) {
        var startY = 0;
        var curY = 0;
        var dragging = false;
        head.addEventListener('touchstart', function(ev) {
          if (!ev.touches || !ev.touches.length) return;
          startY = ev.touches[0].clientY;
          curY = 0;
          dragging = true;
          sheet.style.transition = 'none';
        }, { passive: true });
        head.addEventListener('touchmove', function(ev) {
          if (!dragging || !ev.touches || !ev.touches.length) return;
          curY = Math.max(0, ev.touches[0].clientY - startY);
          sheet.style.transform = 'translateY(' + curY + 'px)';
        }, { passive: true });
        head.addEventListener('touchend', function() {
          if (!dragging) return;
          dragging = false;
          sheet.style.transition = '';
          if (curY > 90) {
            sheet.style.transform = '';
            closeSheet();
          } else {
            sheet.style.transform = '';
          }
          curY = 0;
        }, { passive: true });
      }

      try { post({ type: 'HAPTIC', style: 'light' }); } catch (he) {}
    };

    var openAdmissionSheet = function(item) {
      var cells = [
        { k: 'Sinif', v: item.classLabel },
        { k: 'Status', v: item.status },
        { k: 'Müraciət tarixi', v: item.appDate || '—' },
        { k: 'Müqavilə tarixi', v: item.contractDate || '—' }
      ];

      var actions = [];
      if (item.profileHref) {
        actions.push({ label: 'Profilə bax', ico: 'fa-user', bg: '#DBEAFE', fg: '#1D4ED8', href: item.profileHref, cls: 'primary' });
      }
      actions.push({ label: 'Qəbul idarəetməsi', ico: 'fa-user-plus', bg: '#D1FAE5', fg: '#047857', href: admissionsUrl + '?tab=pending', cls: 'success' });
      if (invoicesUrl) {
        actions.push({ label: 'Müqavilələr', ico: 'fa-file-contract', bg: '#FEF3C7', fg: '#B45309', href: invoicesUrl, cls: '' });
      }
      actions.push({ label: 'Bütün müraciətlər', ico: 'fa-list', bg: '#F1F5F9', fg: '#334155', href: admissionsUrl + '?tab=all', cls: '' });

      openSheet({
        name: item.fullName,
        initials: item.initials,
        grad: item.grad,
        pills: [
          { text: item.classLabel, tone: '' },
          { text: item.status, tone: item.tone }
        ],
        cells: cells,
        actions: actions
      });
    };

    var openStudentKpiSheet = function() {
      var card = getMetricCard('KONTİNGENT');
      var total = numFrom(card ? card.querySelector('.metric-num') : null);
      var male = 0;
      var female = 0;
      var newCount = 0;

      if (card) {
        var badges = card.querySelectorAll('.badge, .metric-pill');
        for (var b = 0; b < badges.length; b++) {
          var t = (badges[b].textContent || '').toLowerCase();
          var n = numFrom(badges[b]);
          if (t.indexOf('oğlan') !== -1) male = n;
          else if (t.indexOf('qız') !== -1) female = n;
          else if (t.indexOf('yeni') !== -1) newCount = n;
        }
      }

      var stats = [
        { label: 'Ümumi şagird', value: total, ico: 'fa-user-graduate', bg: '#EFF6FF', fg: '#2563EB' },
        { label: 'Oğlan', value: male, ico: 'fa-mars', bg: '#E0F2FE', fg: '#0369A1' },
        { label: 'Qız', value: female, ico: 'fa-venus', bg: '#FCE7F3', fg: '#BE185D' },
        { label: 'Yeni müraciət', value: newCount, ico: 'fa-user-plus', bg: '#FEF3C7', fg: '#B45309' }
      ];

      var actions = [];
      if (studentsUrl) {
        actions.push({ label: 'Şagirdlər', ico: 'fa-users', bg: '#DBEAFE', fg: '#1D4ED8', href: studentsUrl, cls: 'primary' });
      }
      actions.push({ label: 'Qəbul müraciətləri', ico: 'fa-user-plus', bg: '#D1FAE5', fg: '#047857', href: admissionsUrl + '?tab=pending', cls: 'success' });

      openSheet({
        name: 'Şagird kontingenti',
        subtitle: 'Cari tədris ili üzrə ümumi mənzərə',
        icon: 'fa-user-graduate',
        grad: 'linear-gradient(135deg,#2563EB,#60A5FA)',
        stats: stats,
        actions: actions
      });
    };

    var openControlKpiSheet = function() {
      var card = getMetricCard('NƏZARƏT');
      var total = numFrom(card ? card.querySelector('.metric-num') : null);
      var medical = 0;
      var psy = 0;
      var tickets = 0;

      if (card) {
        var badges = card.querySelectorAll('.badge, .metric-pill');
        for (var b = 0; b < badges.length; b++) {
          var t = (badges[b].textContent || '').toLowerCase();
          var n = numFrom(badges[b]);
          if (t.indexOf('tibbi') !== -1) medical = n;
          else if (t.indexOf('psixoloji') !== -1) psy = n;
          else if (t.indexOf('tiket') !== -1) tickets = n;
        }
      }

      var stats = [
        { label: 'Ümumi nəzarət', value: total, ico: 'fa-clipboard-check', bg: '#FEF3C7', fg: '#B45309' },
        { label: 'Tibbi yoxlama', value: medical, ico: 'fa-heartbeat', bg: '#FEF2F2', fg: '#DC2626' },
        { label: 'Psixoloji yoxlama', value: psy, ico: 'fa-brain', bg: '#F5F3FF', fg: '#7C3AED' },
        { label: 'Açıq tiket', value: tickets, ico: 'fa-ticket-alt', bg: '#FFE4E6', fg: '#BE123C' }
      ];

      var actions = [];
      if (medicalUrl) {
        actions.push({ label: 'Tibbi yoxlamalar', ico: 'fa-heartbeat', bg: '#FEE2E2', fg: '#DC2626', href: medicalUrl, cls: '' });
      }
      if (psyUrl) {
        actions.push({ label: 'Psixoloji yoxlamalar', ico: 'fa-brain', bg: '#EDE9FE', fg: '#7C3AED', href: psyUrl, cls: '' });
      }
      if (ticketsUrl) {
        actions.push({ label: 'Müraciətlər', ico: 'fa-ticket-alt', bg: '#DBEAFE', fg: '#1D4ED8', href: ticketsUrl, cls: 'primary' });
      }

      openSheet({
        name: 'Nəzarət & müraciətlər',
        subtitle: 'Yoxlama və tiket icmalı',
        icon: 'fa-clipboard-check',
        grad: 'linear-gradient(135deg,#F59E0B,#FBBF24)',
        stats: stats,
        actions: actions
      });
    };

    var enhanceKpiCards = function() {
      var cards = dash.querySelectorAll('.metric-card');
      for (var i = 0; i < cards.length; i++) {
        var card = cards[i];
        var lbl = card.querySelector('.metric-label');
        var txt = lbl ? (lbl.textContent || '').toUpperCase() : '';
        if (txt.indexOf('KONTİNGENT') === -1 && txt.indexOf('NƏZARƏT') === -1) continue;
        if (card.classList.contains('idm-kpi-tap')) continue;
        card.classList.add('idm-kpi-tap');
        var hint = document.createElement('div');
        hint.className = 'idm-kpi-hint';
        hint.innerHTML = 'Detallar <span style="font-size:12px;line-height:1;">›</span>';
        card.appendChild(hint);
      }
    };

    enhanceKpiCards();
    var kpiTries = 0;
    var kpiTimer = setInterval(function() {
      enhanceKpiCards();
      kpiTries++;
      if (kpiTries >= 6) clearInterval(kpiTimer);
    }, 600);

    if (!window.__idmAdmKpiBound) {
      window.__idmAdmKpiBound = true;
      document.addEventListener('click', function(ev) {
        var card = ev.target && ev.target.closest ? ev.target.closest('.dashboard-page .metric-card.idm-kpi-tap') : null;
        if (!card) return;
        var lbl = card.querySelector('.metric-label');
        var txt = lbl ? (lbl.textContent || '').toUpperCase() : '';
        if (txt.indexOf('KONTİNGENT') !== -1) openStudentKpiSheet();
        else if (txt.indexOf('NƏZARƏT') !== -1) openControlKpiSheet();
      });
    }

    var listEl = document.getElementById('idm-recent-list');
    if (listEl) {
      listEl.addEventListener('click', function(ev) {
        var btn = ev.target && ev.target.closest ? ev.target.closest('.idm-recent-item') : null;
        if (!btn) return;
        var idx = parseInt(btn.getAttribute('data-idm-idx'), 10);
        var item = state.items && state.items[idx];
        if (item) openAdmissionSheet(item);
      });
    }

    root.addEventListener('click', function(ev) {
      var retry = ev.target && ev.target.closest ? ev.target.closest('.idm-retry') : null;
      if (retry) loadData(true);
    });

    var refreshBtn = document.getElementById('idm-refresh');
    if (refreshBtn) {
      refreshBtn.addEventListener('click', function() {
        refreshBtn.classList.add('spinning');
        loadData(true);
      });
    }

    loadData(false);
  } catch (e) {}
})();
true;
`;
