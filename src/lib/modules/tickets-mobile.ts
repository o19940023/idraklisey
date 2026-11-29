/**
 * 2026-2027 Flagship Native Mobile Module — Dəstək Biletləri (Support Tickets)
 *
 * Covers ALL 4 Support Tickets screens + all modals & bottom sheets:
 * 1. /panel/tickets                              (Tickets List + Search + Filters + Create/Edit Modal)
 * 2. /panel/tickets/categories                   (Ticket Categories + Search + Filters + Create/Edit Modal)
 * 3. /panel/tickets/:id                          (Ticket Details + Timeline + Sub-tickets + Chat + Sidebar Ops + Sub-ticket Modal)
 * 4. /panel/tickets/tickets/:id/responses        (Threaded Responses + Nested Replies + File Upload Composer)
 */

export const TICKETS_MOBILE_CSS = `
  /* =========================================================
     SUPPORT TICKETS — ZERO-GAP CANVAS & LAYOUT
     ========================================================= */
  html.idrak-tickets-route,
  html.idrak-tickets-route body,
  body.idrak-tickets-page {
    background: #F4F7FC !important;
    overflow-x: hidden !important;
  }

  html.idrak-tickets-route .page-content,
  .page-content.idrak-tk-page {
    padding: 0 0 92px 0 !important;
    margin: 0 !important;
    background: #F4F7FC !important;
  }

  html.idrak-tickets-route .page-content > .container-fluid,
  .page-content.idrak-tk-page > .container-fluid {
    padding: 0 12px 16px 12px !important;
    margin: 0 !important;
    max-width: 100% !important;
  }

  /* Hide web page-title-box */
  html.idrak-tickets-route .page-title-box {
    display: none !important;
  }

  /* =========================================================
     SEAMLESS DEEP MIDNIGHT NAVY CURVED HEADER (LIST & DETAIL)
     ========================================================= */
  #idrak-tk-dark-header,
  #idrak-tk-detail-hero {
    background: linear-gradient(155deg, #081028 0%, #0D1B3E 52%, #13285C 100%) !important;
    color: #FFFFFF !important;
    padding: 16px 16px 20px 16px !important;
    margin: 0 0 14px 0 !important;
    border-radius: 0 0 26px 26px !important;
    box-shadow: 0 10px 28px rgba(8, 16, 40, 0.22) !important;
    position: relative !important;
    overflow: hidden !important;
  }

  #idrak-tk-dark-header::before,
  #idrak-tk-detail-hero::before {
    content: '' !important;
    position: absolute !important;
    top: -42px !important;
    right: -36px !important;
    width: 160px !important;
    height: 160px !important;
    border-radius: 50% !important;
    background: radial-gradient(circle, rgba(59, 130, 246, 0.26) 0%, rgba(59, 130, 246, 0) 70%) !important;
    pointer-events: none !important;
  }

  .itk-hdr-top {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 10px !important;
    margin-bottom: 12px !important;
    position: relative !important;
    z-index: 2 !important;
  }

  .itk-hdr-title-wrap {
    min-width: 0 !important;
    flex: 1 !important;
  }

  .itk-hdr-eyebrow {
    font-size: 10.5px !important;
    font-weight: 700 !important;
    text-transform: uppercase !important;
    letter-spacing: 0.7px !important;
    color: rgba(147, 197, 253, 0.92) !important;
    margin-bottom: 2px !important;
  }

  .itk-hdr-title {
    font-size: 20px !important;
    font-weight: 800 !important;
    letter-spacing: -0.35px !important;
    color: #FFFFFF !important;
    line-height: 1.2 !important;
    margin: 0 !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .itk-hdr-actions {
    display: flex !important;
    align-items: center !important;
    gap: 7px !important;
    flex-shrink: 0 !important;
  }

  .itk-hdr-btn {
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 5px !important;
    height: 36px !important;
    padding: 0 12px !important;
    border-radius: 12px !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    background: rgba(255, 255, 255, 0.1) !important;
    color: #FFFFFF !important;
    font-size: 12.5px !important;
    font-weight: 700 !important;
    cursor: pointer !important;
    transition: transform 0.12s ease, background 0.15s ease !important;
  }

  .itk-hdr-btn:active {
    transform: scale(0.95) !important;
  }

  .itk-hdr-btn.itk-btn-primary {
    background: linear-gradient(135deg, #2563EB 0%, #3B82F6 100%) !important;
    border-color: rgba(147, 197, 253, 0.35) !important;
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.35) !important;
  }

  .itk-hdr-btn.itk-btn-icon {
    width: 36px !important;
    padding: 0 !important;
  }

  .itk-hdr-btn.active {
    background: rgba(59, 130, 246, 0.36) !important;
    border-color: rgba(147, 197, 253, 0.65) !important;
  }

  /* 3-Column Dark-Glass KPI Strip */
  .itk-kpi-row {
    display: grid !important;
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    gap: 8px !important;
    margin-bottom: 12px !important;
    position: relative !important;
    z-index: 2 !important;
  }

  .itk-kpi-box {
    background: rgba(255, 255, 255, 0.085) !important;
    border: 1px solid rgba(255, 255, 255, 0.11) !important;
    border-radius: 14px !important;
    padding: 9px 10px !important;
    backdrop-filter: blur(8px) !important;
  }

  .itk-kpi-val {
    font-size: 17px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    line-height: 1.15 !important;
  }

  .itk-kpi-lbl {
    font-size: 10.5px !important;
    font-weight: 600 !important;
    color: rgba(203, 213, 225, 0.85) !important;
    margin-top: 2px !important;
  }

  /* Dark-Glass Live Search Input */
  .itk-search-wrap {
    position: relative !important;
    z-index: 2 !important;
    display: flex !important;
    align-items: center !important;
  }

  .itk-search-ico {
    position: absolute !important;
    left: 13px !important;
    color: rgba(203, 213, 225, 0.8) !important;
    font-size: 13.5px !important;
    pointer-events: none !important;
  }

  #idrak-tk-search {
    width: 100% !important;
    height: 42px !important;
    padding: 0 38px 0 38px !important;
    border-radius: 14px !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    background: rgba(255, 255, 255, 0.11) !important;
    color: #FFFFFF !important;
    font-size: 13.5px !important;
    font-weight: 500 !important;
    outline: none !important;
  }

  #idrak-tk-search::placeholder {
    color: rgba(203, 213, 225, 0.72) !important;
  }

  #idrak-tk-search-clear {
    position: absolute !important;
    right: 10px !important;
    width: 24px !important;
    height: 24px !important;
    border-radius: 50% !important;
    border: none !important;
    background: rgba(255, 255, 255, 0.2) !important;
    color: #FFFFFF !important;
    font-size: 12px !important;
    display: none !important;
    align-items: center !important;
    justify-content: center !important;
    cursor: pointer !important;
  }

  #idrak-tk-search-clear.visible {
    display: inline-flex !important;
  }

  /* =========================================================
     COLLAPSIBLE FILTER AREA (MOBILE POLISHED)
     ========================================================= */
  .page-content.idrak-tk-page .filter-area {
    display: none !important;
    margin: 0 0 12px 0 !important;
    border-radius: 18px !important;
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 4px 16px rgba(15, 23, 42, 0.05) !important;
    padding: 12px !important;
  }

  .page-content.idrak-tk-page .filter-area.itk-filter-open {
    display: block !important;
  }

  .page-content.idrak-tk-page .filter-area .form-control,
  .page-content.idrak-tk-page .filter-area .form-select,
  .page-content.idrak-tk-page .filter-area .select2-selection--single {
    min-height: 40px !important;
    border-radius: 11px !important;
    font-size: 13px !important;
    border-color: #E2E8F0 !important;
  }

  .page-content.idrak-tk-page .filter-area .btn {
    min-height: 40px !important;
    border-radius: 11px !important;
    font-weight: 700 !important;
    font-size: 13px !important;
  }

  /* Hide raw desktop DataTable wrapper once mobile cards are active */
  .page-content.idrak-tk-list-active .card:has(table.dataTable),
  .page-content.idrak-tk-list-active .dataTables_wrapper {
    position: absolute !important;
    left: -99999px !important;
    top: 0 !important;
    width: 1px !important;
    height: 1px !important;
    overflow: hidden !important;
    opacity: 0 !important;
    pointer-events: none !important;
  }

  /* =========================================================
     MOBILE TICKET & CATEGORY CARDS
     ========================================================= */
  #idrak-tk-cards-wrap {
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
    padding: 0 0 10px 0 !important;
  }

  .itk-card {
    background: #FFFFFF !important;
    border-radius: 18px !important;
    border: 1px solid rgba(15, 23, 42, 0.065) !important;
    box-shadow: 0 4px 14px rgba(15, 23, 42, 0.045) !important;
    padding: 13px 14px 13px 17px !important;
    position: relative !important;
    overflow: hidden !important;
    cursor: pointer !important;
    transition: transform 0.12s ease, box-shadow 0.15s ease !important;
  }

  .itk-card:active {
    transform: scale(0.985) !important;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06) !important;
  }

  .itk-card-accent {
    position: absolute !important;
    left: 0 !important;
    top: 0 !important;
    bottom: 0 !important;
    width: 4.5px !important;
    background: #2563EB !important;
  }

  .itk-card-accent.tone-danger { background: #EF4444 !important; }
  .itk-card-accent.tone-warning { background: #F59E0B !important; }
  .itk-card-accent.tone-success { background: #10B981 !important; }
  .itk-card-accent.tone-info { background: #0EA5E9 !important; }
  .itk-card-accent.tone-muted { background: #64748B !important; }

  .itk-card-top {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
    margin-bottom: 7px !important;
  }

  .itk-code-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 4px !important;
    padding: 3px 8px !important;
    border-radius: 8px !important;
    background: #EFF6FF !important;
    color: #1D4ED8 !important;
    font-size: 11px !important;
    font-weight: 800 !important;
    letter-spacing: 0.2px !important;
  }

  .itk-badges-row {
    display: flex !important;
    align-items: center !important;
    gap: 5px !important;
    flex-wrap: wrap !important;
    justify-content: flex-end !important;
  }

  .itk-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 4px !important;
    padding: 3px 8px !important;
    border-radius: 999px !important;
    font-size: 10.5px !important;
    font-weight: 700 !important;
    line-height: 1.2 !important;
    white-space: nowrap !important;
  }

  .itk-pill.tone-primary { background: #DBEAFE !important; color: #1D4ED8 !important; }
  .itk-pill.tone-info { background: #E0F2FE !important; color: #0369A1 !important; }
  .itk-pill.tone-success { background: #DCFCE7 !important; color: #15803D !important; }
  .itk-pill.tone-warning { background: #FEF3C7 !important; color: #B45309 !important; }
  .itk-pill.tone-danger { background: #FEE2E2 !important; color: #B91C1C !important; }
  .itk-pill.tone-muted { background: #F1F5F9 !important; color: #475569 !important; }

  .itk-card-subject {
    font-size: 15px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.32 !important;
    margin-bottom: 8px !important;
    display: -webkit-box !important;
    -webkit-line-clamp: 2 !important;
    -webkit-box-orient: vertical !important;
    overflow: hidden !important;
  }

  .itk-card-meta {
    display: flex !important;
    flex-wrap: wrap !important;
    align-items: center !important;
    gap: 6px 10px !important;
    font-size: 11.5px !important;
    color: #64748B !important;
    font-weight: 600 !important;
  }

  .itk-meta-item {
    display: inline-flex !important;
    align-items: center !important;
    gap: 4px !important;
    max-width: 100% !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    white-space: nowrap !important;
  }

  .itk-card-foot {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
    margin-top: 10px !important;
    padding-top: 9px !important;
    border-top: 1px solid #F1F5F9 !important;
  }

  .itk-card-date {
    font-size: 11px !important;
    font-weight: 600 !important;
    color: #94A3B8 !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 4px !important;
  }

  .itk-card-cta-row {
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
  }

  .itk-mini-btn {
    display: inline-flex !important;
    align-items: center !important;
    gap: 4px !important;
    padding: 5px 10px !important;
    border-radius: 10px !important;
    border: none !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    background: #EFF6FF !important;
    color: #1D4ED8 !important;
    cursor: pointer !important;
  }

  .itk-mini-btn.secondary {
    background: #F1F5F9 !important;
    color: #334155 !important;
  }

  /* Empty State */
  .itk-empty {
    background: #FFFFFF !important;
    border-radius: 20px !important;
    padding: 36px 20px !important;
    text-align: center !important;
    border: 1px solid rgba(15, 23, 42, 0.055) !important;
    box-shadow: 0 4px 14px rgba(15, 23, 42, 0.035) !important;
  }

  .itk-empty-ico {
    width: 56px !important;
    height: 56px !important;
    border-radius: 18px !important;
    background: #EFF6FF !important;
    color: #2563EB !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 24px !important;
    margin-bottom: 12px !important;
  }

  .itk-empty-title {
    font-size: 15.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    margin-bottom: 4px !important;
  }

  .itk-empty-sub {
    font-size: 12.5px !important;
    color: #64748B !important;
    line-height: 1.45 !important;
  }

  /* Mobile Native Pager */
  #idrak-tk-pager {
    display: none !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 10px !important;
    background: #FFFFFF !important;
    border-radius: 16px !important;
    padding: 10px 12px !important;
    margin-top: 8px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 3px 10px rgba(15, 23, 42, 0.035) !important;
  }

  #idrak-tk-pager.visible {
    display: flex !important;
  }

  .itk-pg-btn {
    height: 36px !important;
    padding: 0 14px !important;
    border-radius: 11px !important;
    border: 1px solid #E2E8F0 !important;
    background: #F8FAFC !important;
    color: #0F172A !important;
    font-size: 12.5px !important;
    font-weight: 700 !important;
    cursor: pointer !important;
  }

  .itk-pg-btn:disabled {
    opacity: 0.4 !important;
    pointer-events: none !important;
  }

  .itk-pg-info {
    font-size: 12.5px !important;
    font-weight: 700 !important;
    color: #475569 !important;
  }

  /* =========================================================
     DETAIL + ACTIONS BOTTOM SHEET
     ========================================================= */
  #idrak-tk-sheet-backdrop {
    position: fixed !important;
    inset: 0 !important;
    background: rgba(8, 16, 40, 0.56) !important;
    backdrop-filter: blur(4px) !important;
    z-index: 99990 !important;
    display: none !important;
    align-items: flex-end !important;
    justify-content: center !important;
  }

  #idrak-tk-sheet-backdrop.open {
    display: flex !important;
  }

  #idrak-tk-sheet {
    width: 100% !important;
    max-height: 86vh !important;
    background: #FFFFFF !important;
    border-radius: 26px 26px 0 0 !important;
    overflow: hidden !important;
    display: flex !important;
    flex-direction: column !important;
    box-shadow: 0 -10px 36px rgba(8, 16, 40, 0.28) !important;
  }

  .itk-sheet-hdr {
    background: linear-gradient(155deg, #081028 0%, #10204A 100%) !important;
    color: #FFFFFF !important;
    padding: 16px 16px 14px 16px !important;
    display: flex !important;
    align-items: flex-start !important;
    justify-content: space-between !important;
    gap: 10px !important;
  }

  .itk-sheet-title {
    font-size: 16px !important;
    font-weight: 800 !important;
    line-height: 1.3 !important;
    color: #FFFFFF !important;
  }

  .itk-sheet-sub {
    font-size: 11.5px !important;
    color: rgba(191, 219, 254, 0.9) !important;
    margin-top: 2px !important;
  }

  .itk-sheet-close {
    width: 32px !important;
    height: 32px !important;
    border-radius: 10px !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    background: rgba(255, 255, 255, 0.1) !important;
    color: #FFFFFF !important;
    font-size: 16px !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    flex-shrink: 0 !important;
    cursor: pointer !important;
  }

  .itk-sheet-body {
    padding: 14px 16px 24px 16px !important;
    overflow-y: auto !important;
    -webkit-overflow-scrolling: touch !important;
  }

  .itk-kv-grid {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 8px !important;
    margin-bottom: 14px !important;
  }

  .itk-kv-item {
    background: #F8FAFC !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 12px !important;
    padding: 9px 10px !important;
  }

  .itk-kv-item.full {
    grid-column: 1 / -1 !important;
  }

  .itk-kv-k {
    font-size: 10.5px !important;
    font-weight: 700 !important;
    text-transform: uppercase !important;
    letter-spacing: 0.35px !important;
    color: #64748B !important;
    margin-bottom: 2px !important;
  }

  .itk-kv-v {
    font-size: 13px !important;
    font-weight: 700 !important;
    color: #0F172A !important;
    word-break: break-word !important;
  }

  .itk-sheet-actions {
    display: flex !important;
    flex-direction: column !important;
    gap: 8px !important;
  }

  .itk-act-btn {
    width: 100% !important;
    min-height: 44px !important;
    border-radius: 14px !important;
    border: 1px solid #E2E8F0 !important;
    background: #F8FAFC !important;
    color: #0F172A !important;
    font-size: 13.5px !important;
    font-weight: 700 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 8px !important;
    cursor: pointer !important;
  }

  .itk-act-btn.primary {
    background: linear-gradient(135deg, #1D4ED8 0%, #2563EB 100%) !important;
    border-color: transparent !important;
    color: #FFFFFF !important;
    box-shadow: 0 6px 16px rgba(37, 99, 235, 0.25) !important;
  }

  .itk-act-btn.danger {
    background: #FEF2F2 !important;
    border-color: #FECACA !important;
    color: #DC2626 !important;
  }

  /* =========================================================
     TICKET DETAIL & RESPONSES SCREENS (/panel/tickets/:id)
     ========================================================= */
  .itk-hero-pills {
    display: flex !important;
    flex-wrap: wrap !important;
    align-items: center !important;
    gap: 6px !important;
    margin-bottom: 10px !important;
    position: relative !important;
    z-index: 2 !important;
  }

  .itk-hero-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    padding: 4px 10px !important;
    border-radius: 999px !important;
    font-size: 11px !important;
    font-weight: 700 !important;
    background: rgba(255, 255, 255, 0.13) !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    color: #FFFFFF !important;
  }

  .itk-hero-pill.tone-danger { background: rgba(239, 68, 68, 0.28) !important; border-color: rgba(252, 165, 165, 0.4) !important; }
  .itk-hero-pill.tone-warning { background: rgba(245, 158, 11, 0.28) !important; border-color: rgba(252, 211, 77, 0.4) !important; }
  .itk-hero-pill.tone-success { background: rgba(16, 185, 129, 0.28) !important; border-color: rgba(110, 231, 183, 0.4) !important; }
  .itk-hero-pill.tone-info { background: rgba(14, 165, 233, 0.28) !important; border-color: rgba(125, 211, 252, 0.4) !important; }
  .itk-hero-pill.tone-primary { background: rgba(59, 130, 246, 0.32) !important; border-color: rgba(147, 197, 253, 0.45) !important; }

  .itk-hero-subject {
    font-size: 18.5px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    line-height: 1.3 !important;
    letter-spacing: -0.25px !important;
    margin: 0 0 10px 0 !important;
    position: relative !important;
    z-index: 2 !important;
  }

  .itk-hero-meta-row {
    display: flex !important;
    flex-wrap: wrap !important;
    gap: 10px !important;
    font-size: 11.5px !important;
    color: rgba(203, 213, 225, 0.9) !important;
    margin-bottom: 12px !important;
    position: relative !important;
    z-index: 2 !important;
  }

  .itk-hero-cta-row {
    display: flex !important;
    flex-wrap: wrap !important;
    gap: 8px !important;
    position: relative !important;
    z-index: 2 !important;
  }

  /* Sub-ticket parent alert banner -> Mobile friendly stack */
  .page-content.idrak-tk-detail-page .alert.alert-info {
    border-radius: 18px !important;
    background: #EFF6FF !important;
    border: 1px solid #BFDBFE !important;
    flex-direction: column !important;
    align-items: stretch !important;
    gap: 10px !important;
    padding: 13px 14px !important;
  }

  .page-content.idrak-tk-detail-page .alert.alert-info a.btn {
    width: 100% !important;
    border-radius: 12px !important;
    min-height: 38px !important;
    font-weight: 700 !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
  }

  /* Detail Cards Polish */
  .page-content.idrak-tk-detail-page .card {
    border-radius: 18px !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    box-shadow: 0 4px 14px rgba(15, 23, 42, 0.04) !important;
    margin-bottom: 12px !important;
    overflow: hidden !important;
  }

  .page-content.idrak-tk-detail-page .card-header {
    padding: 12px 14px !important;
    background: #FFFFFF !important;
    border-bottom: 1px solid #F1F5F9 !important;
    flex-wrap: wrap !important;
    gap: 8px !important;
  }

  .page-content.idrak-tk-detail-page .card-body {
    padding: 14px !important;
  }

  /* Hide duplicate subject/badge header inside first description card since hero displays it */
  .page-content.idrak-tk-detail-page .itk-desc-dup-hdr {
    display: none !important;
  }

  /* Description box */
  .page-content.idrak-tk-detail-page .bg-light.rounded.text-dark {
    background: #F8FAFC !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 14px !important;
    padding: 13px 14px !important;
    font-size: 14px !important;
    line-height: 1.55 !important;
    color: #1E293B !important;
    margin-bottom: 0 !important;
    word-break: break-word !important;
  }

  .page-content.idrak-tk-detail-page .bg-light.rounded.text-dark img,
  .page-content.idrak-tk-detail-page img {
    max-width: 100% !important;
    height: auto !important;
    border-radius: 12px !important;
  }

  /* Sub-tickets desktop table hidden on mobile when cards rendered */
  .page-content.idrak-tk-detail-page .itk-sub-table-hidden {
    display: none !important;
  }

  .itk-sub-cards {
    display: flex !important;
    flex-direction: column !important;
    gap: 8px !important;
  }

  .itk-sub-card {
    display: block !important;
    background: #F8FAFC !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 14px !important;
    padding: 11px 12px !important;
    text-decoration: none !important;
    color: #0F172A !important;
  }

  /* Metadata Sidebar Table -> Clean Mobile Key-Value List */
  .page-content.idrak-tk-detail-page table.table-borderless {
    width: 100% !important;
    border-collapse: separate !important;
    border-spacing: 0 !important;
  }

  .page-content.idrak-tk-detail-page table.table-borderless tr {
    display: flex !important;
    align-items: flex-start !important;
    justify-content: space-between !important;
    gap: 10px !important;
    padding: 8px 0 !important;
    border-bottom: 1px solid #F1F5F9 !important;
  }

  .page-content.idrak-tk-detail-page table.table-borderless tr:last-child {
    border-bottom: none !important;
  }

  .page-content.idrak-tk-detail-page table.table-borderless th {
    font-size: 12px !important;
    font-weight: 700 !important;
    color: #64748B !important;
    padding: 0 !important;
    flex-shrink: 0 !important;
    max-width: 44% !important;
  }

  .page-content.idrak-tk-detail-page table.table-borderless td {
    font-size: 12.5px !important;
    font-weight: 700 !important;
    color: #0F172A !important;
    padding: 0 !important;
    text-align: right !important;
    word-break: break-word !important;
  }

  /* Operations Forms (Status / Priority / Claim) */
  .page-content.idrak-tk-detail-page .input-group {
    display: flex !important;
    gap: 6px !important;
    flex-wrap: nowrap !important;
  }

  .page-content.idrak-tk-detail-page .input-group .form-select {
    min-height: 42px !important;
    border-radius: 12px !important;
    border-color: #CBD5E1 !important;
    font-size: 13.5px !important;
    font-weight: 600 !important;
    flex: 1 !important;
  }

  .page-content.idrak-tk-detail-page .input-group .btn {
    min-height: 42px !important;
    border-radius: 12px !important;
    padding: 0 16px !important;
    font-weight: 700 !important;
    font-size: 13px !important;
  }

  .page-content.idrak-tk-detail-page .col-lg-4 .btn.w-100 {
    min-height: 42px !important;
    border-radius: 12px !important;
    font-weight: 700 !important;
    font-size: 13.5px !important;
  }

  /* =========================================================
     CHAT / MESSAGING BUBBLES (#resp-*) & COMPOSER
     ========================================================= */
  .page-content.idrak-tk-detail-page [id^="resp-"] {
    background: #F8FAFC !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 16px !important;
    padding: 12px 13px !important;
    margin-bottom: 10px !important;
    border-bottom: 1px solid #E2E8F0 !important;
    gap: 10px !important;
  }

  .page-content.idrak-tk-detail-page [id^="resp-"] .me-3 {
    margin-right: 0 !important;
  }

  .page-content.idrak-tk-detail-page [id^="resp-"] .avatar-title {
    width: 34px !important;
    height: 34px !important;
    border-radius: 12px !important;
    background: linear-gradient(135deg, #DBEAFE 0%, #EFF6FF 100%) !important;
    color: #1D4ED8 !important;
    font-weight: 800 !important;
    font-size: 13px !important;
  }

  .page-content.idrak-tk-detail-page [id^="resp-"] h6 {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    flex-wrap: wrap !important;
    gap: 4px !important;
    font-size: 13.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    margin-bottom: 5px !important;
  }

  .page-content.idrak-tk-detail-page [id^="resp-"] h6 small.float-end {
    float: none !important;
    font-size: 11px !important;
    font-weight: 600 !important;
    color: #94A3B8 !important;
  }

  .page-content.idrak-tk-detail-page [id^="resp-"] p.text-muted,
  .page-content.idrak-tk-detail-page [id^="resp-"] .text-muted {
    color: #334155 !important;
    font-size: 13.5px !important;
    line-height: 1.5 !important;
    word-break: break-word !important;
  }

  .page-content.idrak-tk-detail-page .reply-toggle {
    border-radius: 10px !important;
    padding: 5px 11px !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    background: #EFF6FF !important;
    color: #1D4ED8 !important;
    border: none !important;
  }

  /* Tighten nested replies on narrow mobile screens */
  .page-content.idrak-tk-detail-page div[style*="margin-left: 35px"],
  .page-content.idrak-tk-detail-page div[style*="margin-left:35px"] {
    margin-left: 14px !important;
    padding-left: 10px !important;
    border-left: 2px solid #CBD5E1 !important;
  }

  /* Fix double-boxed .form-control wrapping textarea in response_element.blade.php */
  .page-content.idrak-tk-detail-page [id^="reply-box-"] div.form-control {
    border: none !important;
    padding: 0 !important;
    background: transparent !important;
    box-shadow: none !important;
  }

  .page-content.idrak-tk-detail-page [id^="reply-box-"] {
    background: #FFFFFF !important;
    border: 1px solid #CBD5E1 !important;
    border-radius: 14px !important;
    padding: 11px !important;
    margin-top: 10px !important;
  }

  /* Composer Textareas & File Inputs & Submit CTAs */
  .page-content.idrak-tk-detail-page textarea.form-control {
    border-radius: 14px !important;
    border: 1.5px solid #CBD5E1 !important;
    background: #F8FAFC !important;
    padding: 11px 13px !important;
    font-size: 14px !important;
    min-height: 92px !important;
  }

  .page-content.idrak-tk-detail-page textarea.form-control:focus {
    background: #FFFFFF !important;
    border-color: #2563EB !important;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.14) !important;
  }

  .page-content.idrak-tk-detail-page input[type="file"].form-control {
    border-radius: 12px !important;
    border: 1.5px dashed #94A3B8 !important;
    background: #F8FAFC !important;
    padding: 10px 12px !important;
    font-size: 13px !important;
  }

  .page-content.idrak-tk-detail-page form[action*="responses"] button[type="submit"] {
    min-height: 44px !important;
    width: 100% !important;
    border-radius: 13px !important;
    font-size: 14px !important;
    font-weight: 800 !important;
    background: linear-gradient(135deg, #059669 0%, #10B981 100%) !important;
    border: none !important;
    color: #FFFFFF !important;
    box-shadow: 0 6px 14px rgba(16, 185, 129, 0.25) !important;
    margin-top: 6px !important;
  }

  .page-content.idrak-tk-detail-page [id^="reply-box-"] .reply-cancel {
    width: 100% !important;
    min-height: 38px !important;
    border-radius: 11px !important;
    margin-top: 6px !important;
    font-weight: 700 !important;
  }

  /* =========================================================
     DARK-HEADER BOTTOM-SHEET MODALS (CREATE TICKET / SUB-TICKET)
     ========================================================= */
  html.idrak-tickets-route .modal .modal-dialog {
    margin: 0 !important;
    position: fixed !important;
    left: 0 !important;
    right: 0 !important;
    bottom: 0 !important;
    top: auto !important;
    width: 100% !important;
    max-width: 100% !important;
    transform: none !important;
  }

  html.idrak-tickets-route .modal .modal-content {
    border-radius: 26px 26px 0 0 !important;
    border: none !important;
    max-height: 90vh !important;
    display: flex !important;
    flex-direction: column !important;
    overflow: hidden !important;
    box-shadow: 0 -10px 36px rgba(8, 16, 40, 0.3) !important;
  }

  html.idrak-tickets-route .modal .modal-header {
    background: linear-gradient(155deg, #081028 0%, #10204A 100%) !important;
    color: #FFFFFF !important;
    padding: 16px 18px !important;
    border-bottom: none !important;
  }

  html.idrak-tickets-route .modal .modal-header .modal-title,
  html.idrak-tickets-route .modal .modal-header h5 {
    color: #FFFFFF !important;
    font-size: 16px !important;
    font-weight: 800 !important;
  }

  html.idrak-tickets-route .modal .modal-header .btn-close {
    filter: invert(1) brightness(2) !important;
    opacity: 0.9 !important;
  }

  html.idrak-tickets-route .modal .modal-body {
    padding: 16px 16px 28px 16px !important;
    overflow-y: auto !important;
    -webkit-overflow-scrolling: touch !important;
    max-height: 70vh !important;
  }

  html.idrak-tickets-route .modal .form-control,
  html.idrak-tickets-route .modal .form-select,
  html.idrak-tickets-route .modal .select2-selection--single,
  html.idrak-tickets-route .modal .select2-selection--multiple {
    min-height: 42px !important;
    border-radius: 12px !important;
    border-color: #CBD5E1 !important;
    font-size: 14px !important;
  }

  html.idrak-tickets-route .modal .modal-footer {
    padding: 12px 16px 20px 16px !important;
    border-top: 1px solid #F1F5F9 !important;
    background: #FFFFFF !important;
    display: flex !important;
    gap: 8px !important;
  }

  html.idrak-tickets-route .modal .modal-footer .btn {
    flex: 1 !important;
    min-height: 44px !important;
    border-radius: 13px !important;
    font-weight: 800 !important;
    font-size: 14px !important;
  }
`;

export const TICKETS_MOBILE_JS = `
  (function initTicketsMobileModule() {
    try {
      var path = (window.location.pathname || '').toLowerCase();
      if (path.indexOf('/tickets') === -1) return;

      document.documentElement.classList.add('idrak-tickets-route');
      if (document.body) document.body.classList.add('idrak-tickets-page');

      var pageContent = document.querySelector('.page-content');
      if (!pageContent) return;
      pageContent.classList.add('idrak-tk-page');

      var container = pageContent.querySelector(':scope > .container-fluid') || pageContent;

      function escHtml(str) {
        return String(str == null ? '' : str)
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;');
      }

      function cleanText(el) {
        return el ? (el.textContent || '').replace(/\\s+/g, ' ').trim() : '';
      }

      function detectTone(txt) {
        var s = (txt || '').toLowerCase();
        if (s.indexOf('təcili') !== -1 || s.indexOf('tecili') !== -1 || s.indexOf('urgent') !== -1 || s.indexOf('yüksək') !== -1 || s.indexOf('yuksek') !== -1 || s.indexOf('high') !== -1) return 'danger';
        if (s.indexOf('orta') !== -1 || s.indexOf('medium') !== -1 || s.indexOf('gözlə') !== -1 || s.indexOf('pending') !== -1) return 'warning';
        if (s.indexOf('həll') !== -1 || s.indexOf('hell') !== -1 || s.indexOf('resolved') !== -1 || s.indexOf('aşağı') !== -1 || s.indexOf('asagi') !== -1 || s.indexOf('low') !== -1 || s.indexOf('aktiv') !== -1) return 'success';
        if (s.indexOf('icra') !== -1 || s.indexOf('progress') !== -1 || s.indexOf('proses') !== -1) return 'info';
        if (s.indexOf('bağlı') !== -1 || s.indexOf('bagli') !== -1 || s.indexOf('closed') !== -1 || s.indexOf('deaktiv') !== -1) return 'muted';
        return 'primary';
      }

      var isCategories = path.indexOf('/tickets/categories') !== -1;
      var isResponses = /\\/tickets\\/tickets\\/\\d+\\/responses/.test(path) || path.indexOf('/responses') !== -1;
      var isShowDetail = !isCategories && !isResponses && /\\/tickets\\/\\d+/.test(path);
      var isListScreen = isCategories || (!isShowDetail && !isResponses);

      /* ===============================================================
         MODE A: LIST SCREENS (/panel/tickets & /panel/tickets/categories)
         =============================================================== */
      if (isListScreen) {
        var dtTable = document.getElementById(isCategories ? 'categories' : 'tickets') || document.querySelector('table.dataTable') || document.querySelector('.page-content table');
        if (!dtTable) return;

        pageContent.classList.add('idrak-tk-list-active');

        var hasCreate = !!document.getElementById('open-create-modal');
        var filterArea = document.querySelector('.filter-area');
        var hasFilter = !!filterArea;

        if (!document.getElementById('idrak-tk-dark-header')) {
          var hdr = document.createElement('div');
          hdr.id = 'idrak-tk-dark-header';
          hdr.innerHTML =
            '<div class="itk-hdr-top">' +
              '<div class="itk-hdr-title-wrap">' +
                '<div class="itk-hdr-eyebrow">' + (isCategories ? 'Dəstək Sistemi' : 'Dəstək Mərkəzi') + '</div>' +
                '<h1 class="itk-hdr-title">' + (isCategories ? 'Bilet Kateqoriyaları' : 'Dəstək Biletləri') + '</h1>' +
              '</div>' +
              '<div class="itk-hdr-actions">' +
                (hasFilter ? '<button type="button" class="itk-hdr-btn itk-btn-icon" id="itk-filter-toggle" aria-label="Filtr"><i class="fas fa-sliders-h"></i></button>' : '') +
                '<button type="button" class="itk-hdr-btn itk-btn-icon" id="itk-refresh-btn" aria-label="Yenilə"><i class="fas fa-sync-alt"></i></button>' +
                (hasCreate ? '<button type="button" class="itk-hdr-btn itk-btn-primary" id="itk-create-btn"><i class="fas fa-plus"></i> Yeni</button>' : '') +
              '</div>' +
            '</div>' +
            '<div class="itk-kpi-row">' +
              '<div class="itk-kpi-box"><div class="itk-kpi-val" id="itk-kpi-total">-</div><div class="itk-kpi-lbl">Cəmi</div></div>' +
              '<div class="itk-kpi-box"><div class="itk-kpi-val" id="itk-kpi-shown">-</div><div class="itk-kpi-lbl">Səhifədə</div></div>' +
              '<div class="itk-kpi-box"><div class="itk-kpi-val" id="itk-kpi-page">1/1</div><div class="itk-kpi-lbl">Səhifə</div></div>' +
            '</div>' +
            '<div class="itk-search-wrap">' +
              '<i class="fas fa-search itk-search-ico"></i>' +
              '<input type="search" id="idrak-tk-search" placeholder="' + (isCategories ? 'Kateqoriya axtar...' : 'Bilet mövzusu, kod və ya müəllif axtar...') + '" autocomplete="off" />' +
              '<button type="button" id="idrak-tk-search-clear" aria-label="Təmizlə">&times;</button>' +
            '</div>';
          pageContent.insertBefore(hdr, pageContent.firstChild);
        }

        // Create mobile cards container & pager
        var cardsWrap = document.getElementById('idrak-tk-cards-wrap');
        if (!cardsWrap) {
          cardsWrap = document.createElement('div');
          cardsWrap.id = 'idrak-tk-cards-wrap';
          container.appendChild(cardsWrap);
        }

        var pagerEl = document.getElementById('idrak-tk-pager');
        if (!pagerEl) {
          pagerEl = document.createElement('div');
          pagerEl.id = 'idrak-tk-pager';
          pagerEl.innerHTML =
            '<button type="button" class="itk-pg-btn" id="itk-pg-prev"><i class="fas fa-chevron-left"></i> Əvvəlki</button>' +
            '<span class="itk-pg-info" id="itk-pg-info">1 / 1</span>' +
            '<button type="button" class="itk-pg-btn" id="itk-pg-next">Növbəti <i class="fas fa-chevron-right"></i></button>';
          container.appendChild(pagerEl);
        }

        // Create Detail + Actions Bottom Sheet
        var sheetBackdrop = document.getElementById('idrak-tk-sheet-backdrop');
        if (!sheetBackdrop) {
          sheetBackdrop = document.createElement('div');
          sheetBackdrop.id = 'idrak-tk-sheet-backdrop';
          sheetBackdrop.innerHTML =
            '<div id="idrak-tk-sheet">' +
              '<div class="itk-sheet-hdr">' +
                '<div style="min-width:0;flex:1;">' +
                  '<div class="itk-sheet-title" id="itk-sheet-title">Bilet</div>' +
                  '<div class="itk-sheet-sub" id="itk-sheet-sub"></div>' +
                '</div>' +
                '<button type="button" class="itk-sheet-close" id="itk-sheet-close">&times;</button>' +
              '</div>' +
              '<div class="itk-sheet-body" id="itk-sheet-body"></div>' +
            '</div>';
          document.body.appendChild(sheetBackdrop);

          sheetBackdrop.addEventListener('click', function(ev) {
            if (ev.target === sheetBackdrop) sheetBackdrop.classList.remove('open');
          });
          var closeBtn = document.getElementById('itk-sheet-close');
          if (closeBtn) closeBtn.addEventListener('click', function() {
            sheetBackdrop.classList.remove('open');
          });
        }

        // Wire Header Buttons
        var createBtn = document.getElementById('itk-create-btn');
        if (createBtn && !createBtn.__bound) {
          createBtn.__bound = true;
          createBtn.addEventListener('click', function() {
            var realCreate = document.getElementById('open-create-modal');
            if (realCreate) realCreate.click();
          });
        }

        var filterBtn = document.getElementById('itk-filter-toggle');
        if (filterBtn && !filterBtn.__bound) {
          filterBtn.__bound = true;
          filterBtn.addEventListener('click', function() {
            if (!filterArea) return;
            var isOpen = filterArea.classList.toggle('itk-filter-open');
            filterBtn.classList.toggle('active', isOpen);
          });
        }

        function getDtApi() {
          try {
            if (window.jQuery && window.jQuery.fn && window.jQuery.fn.DataTable && window.jQuery.fn.DataTable.isDataTable(dtTable)) {
              return window.jQuery(dtTable).DataTable();
            }
          } catch (e) {}
          return null;
        }

        var refreshBtn = document.getElementById('itk-refresh-btn');
        if (refreshBtn && !refreshBtn.__bound) {
          refreshBtn.__bound = true;
          refreshBtn.addEventListener('click', function() {
            var api = getDtApi();
            if (api && api.ajax && typeof api.ajax.reload === 'function') {
              api.ajax.reload(null, false);
            } else {
              window.location.reload();
            }
          });
        }

        // Wire Search
        var searchInp = document.getElementById('idrak-tk-search');
        var clearBtn = document.getElementById('idrak-tk-search-clear');
        var searchTimer = null;
        if (searchInp && !searchInp.__bound) {
          searchInp.__bound = true;
          searchInp.addEventListener('input', function() {
            var val = searchInp.value || '';
            if (clearBtn) clearBtn.classList.toggle('visible', val.length > 0);
            clearTimeout(searchTimer);
            searchTimer = setTimeout(function() {
              var api = getDtApi();
              if (api) {
                api.search(val).draw();
              } else {
                var nativeSearch = document.querySelector('.dataTables_filter input');
                if (nativeSearch) {
                  nativeSearch.value = val;
                  nativeSearch.dispatchEvent(new Event('input', { bubbles: true }));
                }
              }
            }, 220);
          });
        }
        if (clearBtn && !clearBtn.__bound) {
          clearBtn.__bound = true;
          clearBtn.addEventListener('click', function() {
            if (searchInp) {
              searchInp.value = '';
              searchInp.dispatchEvent(new Event('input', { bubbles: true }));
            }
          });
        }

        // Wire Pager
        var pgPrev = document.getElementById('itk-pg-prev');
        var pgNext = document.getElementById('itk-pg-next');
        if (pgPrev && !pgPrev.__bound) {
          pgPrev.__bound = true;
          pgPrev.addEventListener('click', function() {
            var api = getDtApi();
            if (api) api.page('previous').draw('page');
          });
        }
        if (pgNext && !pgNext.__bound) {
          pgNext.__bound = true;
          pgNext.addEventListener('click', function() {
            var api = getDtApi();
            if (api) api.page('next').draw('page');
          });
        }

        function openRowSheet(rowData, rowEl) {
          var titleEl = document.getElementById('itk-sheet-title');
          var subEl = document.getElementById('itk-sheet-sub');
          var bodyEl = document.getElementById('itk-sheet-body');
          if (!bodyEl) return;

          if (titleEl) titleEl.textContent = rowData.subject || rowData.code || 'Bilet';
          if (subEl) subEl.textContent = [rowData.code, rowData.date].filter(Boolean).join(' • ');

          var kvHtml = '<div class="itk-kv-grid">';
          for (var i = 0; i < rowData.fields.length; i++) {
            var f = rowData.fields[i];
            if (!f.val) continue;
            var isWide = f.val.length > 26;
            kvHtml +=
              '<div class="itk-kv-item' + (isWide ? ' full' : '') + '">' +
                '<div class="itk-kv-k">' + escHtml(f.label) + '</div>' +
                '<div class="itk-kv-v">' + escHtml(f.val) + '</div>' +
              '</div>';
          }
          kvHtml += '</div>';

          // Collect real action buttons/links from the row
          var actions = [];
          var seenAct = {};
          var rowLinks = rowEl.querySelectorAll('a, button');
          for (var a = 0; a < rowLinks.length; a++) {
            var el = rowLinks[a];
            if (el.closest('.dropdown-menu') === null && el.classList.contains('dropdown-toggle')) continue;
            var href = el.getAttribute('href') || '';
            var txt = cleanText(el) || el.getAttribute('title') || el.getAttribute('data-bs-original-title') || '';
            var cls = (el.className || '').toLowerCase();
            var isDel = cls.indexOf('delete') !== -1 || cls.indexOf('danger') !== -1 || txt.toLowerCase().indexOf('sil') !== -1;
            var isEdit = cls.indexOf('edit') !== -1 || txt.toLowerCase().indexOf('düzəliş') !== -1 || txt.toLowerCase().indexOf('redaktə') !== -1;
            var isResp = href.indexOf('/responses') !== -1 || txt.toLowerCase().indexOf('cavab') !== -1;
            var isShow = !isResp && /\\/tickets\\/\\d+$/.test(href);
            if (!txt) {
              if (isShow) txt = 'Biletə Bax';
              else if (isResp) txt = 'Cavablar';
              else if (isEdit) txt = 'Düzəliş et';
              else if (isDel) txt = 'Sil';
              else continue;
            }
            var key = txt + '|' + href;
            if (seenAct[key]) continue;
            seenAct[key] = true;
            actions.push({
              el: el,
              label: isShow ? 'Biletə Bax' : txt,
              href: href,
              isPrimary: isShow,
              isDanger: isDel,
              icon: isShow ? 'fa-eye' : (isResp ? 'fa-comments' : (isEdit ? 'fa-pen' : (isDel ? 'fa-trash' : 'fa-arrow-right')))
            });
          }

          // Sort primary (Show) first, delete last
          actions.sort(function(x, y) {
            if (x.isPrimary && !y.isPrimary) return -1;
            if (!x.isPrimary && y.isPrimary) return 1;
            if (x.isDanger && !y.isDanger) return 1;
            if (!x.isDanger && y.isDanger) return -1;
            return 0;
          });

          var actHtml = '<div class="itk-sheet-actions">';
          for (var j = 0; j < actions.length; j++) {
            var act = actions[j];
            var btnCls = 'itk-act-btn' + (act.isPrimary ? ' primary' : (act.isDanger ? ' danger' : ''));
            actHtml += '<button type="button" class="' + btnCls + '" data-act-idx="' + j + '"><i class="fas ' + act.icon + '"></i> ' + escHtml(act.label) + '</button>';
          }
          actHtml += '</div>';

          bodyEl.innerHTML = kvHtml + actHtml;

          var sheetBtns = bodyEl.querySelectorAll('[data-act-idx]');
          for (var b = 0; b < sheetBtns.length; b++) {
            (function(btn) {
              btn.addEventListener('click', function() {
                var idx = parseInt(btn.getAttribute('data-act-idx'), 10);
                var target = actions[idx];
                sheetBackdrop.classList.remove('open');
                if (!target) return;
                if (target.href && target.href !== '#' && target.href.indexOf('javascript:') !== 0 && !target.isDanger && !target.el.hasAttribute('data-route')) {
                  window.location.href = target.href;
                } else {
                  target.el.click();
                }
              });
            })(sheetBtns[b]);
          }

          sheetBackdrop.classList.add('open');
        }

        var lastRenderSig = '';
        function renderMobileCards() {
          try {
            var headers = [];
            var ths = dtTable.querySelectorAll('thead th');
            for (var h = 0; h < ths.length; h++) {
              headers.push(cleanText(ths[h]));
            }

            var tbody = dtTable.querySelector('tbody');
            if (!tbody) return;
            var rows = tbody.querySelectorAll('tr');

            // Update KPIs & Pager
            var api = getDtApi();
            var totalCount = 0;
            var shownCount = 0;
            var pageIdx = 1;
            var pageTotal = 1;
            if (api && typeof api.page === 'function' && typeof api.page.info === 'function') {
              var info = api.page.info();
              totalCount = info.recordsDisplay || 0;
              shownCount = Math.max(0, (info.end || 0) - (info.start || 0));
              pageIdx = (info.page || 0) + 1;
              pageTotal = Math.max(1, info.pages || 1);
            } else {
              var isEmptyRow = rows.length === 1 && rows[0].querySelector('.dataTables_empty');
              shownCount = isEmptyRow ? 0 : rows.length;
              totalCount = shownCount;
            }

            var kTotal = document.getElementById('itk-kpi-total');
            var kShown = document.getElementById('itk-kpi-shown');
            var kPage = document.getElementById('itk-kpi-page');
            if (kTotal) kTotal.textContent = String(totalCount);
            if (kShown) kShown.textContent = String(shownCount);
            if (kPage) kPage.textContent = pageIdx + '/' + pageTotal;

            if (pagerEl) {
              pagerEl.classList.toggle('visible', pageTotal > 1);
              var pgInfo = document.getElementById('itk-pg-info');
              if (pgInfo) pgInfo.textContent = pageIdx + ' / ' + pageTotal;
              if (pgPrev) pgPrev.disabled = pageIdx <= 1;
              if (pgNext) pgNext.disabled = pageIdx >= pageTotal;
            }

            // Build signature to avoid redundant DOM rebuilds
            var sig = totalCount + '|' + pageIdx + '|' + rows.length + '|' + (rows[0] ? cleanText(rows[0]).slice(0, 80) : '');
            if (sig === lastRenderSig) return;
            lastRenderSig = sig;

            if (!rows.length || (rows.length === 1 && rows[0].querySelector('.dataTables_empty'))) {
              cardsWrap.innerHTML =
                '<div class="itk-empty">' +
                  '<div class="itk-empty-ico"><i class="fas fa-ticket-alt"></i></div>' +
                  '<div class="itk-empty-title">' + (isCategories ? 'Kateqoriya tapılmadı' : 'Dəstək bileti tapılmadı') + '</div>' +
                  '<div class="itk-empty-sub">Axtarış və ya filtr parametrlərinə uyğun nəticə yoxdur.</div>' +
                '</div>';
              return;
            }

            var frag = document.createDocumentFragment();

            for (var r = 0; r < rows.length; r++) {
              var tr = rows[r];
              var tds = tr.querySelectorAll('td');
              if (!tds.length) continue;

              var code = '';
              var subject = '';
              var category = '';
              var priority = '';
              var status = '';
              var author = '';
              var assignee = '';
              var dateStr = '';
              var fields = [];

              for (var c = 0; c < tds.length; c++) {
                var lbl = (headers[c] || '').toLowerCase();
                var val = cleanText(tds[c]);
                if (!val || lbl.indexOf('əməliyyat') !== -1 || lbl.indexOf('action') !== -1 || lbl === '#') {
                  if (lbl === '#' && val && !code) code = '#' + val.replace(/^#/, '');
                  continue;
                }
                fields.push({ label: headers[c] || ('Sütun ' + (c + 1)), val: val });

                if (!code && (lbl.indexOf('kod') !== -1 || lbl.indexOf('code') !== -1 || lbl === 'id')) {
                  code = val.indexOf('#') === 0 ? val : ('#' + val);
                } else if (!subject && (lbl.indexOf('mövzu') !== -1 || lbl.indexOf('subject') !== -1 || lbl.indexOf('başlıq') !== -1 || lbl.indexOf('ad') !== -1 || lbl.indexOf('title') !== -1)) {
                  subject = val;
                } else if (!category && (lbl.indexOf('kateqoriya') !== -1 || lbl.indexOf('category') !== -1 || lbl.indexOf('departament') !== -1 || lbl.indexOf('struktur') !== -1)) {
                  category = val;
                } else if (!priority && (lbl.indexOf('prioritet') !== -1 || lbl.indexOf('priority') !== -1 || lbl.indexOf('vacib') !== -1)) {
                  priority = val;
                } else if (!status && (lbl.indexOf('status') !== -1 || lbl.indexOf('vəziyyət') !== -1)) {
                  status = val;
                } else if (!author && (lbl.indexOf('müəllif') !== -1 || lbl.indexOf('yaradan') !== -1 || lbl.indexOf('author') !== -1)) {
                  author = val;
                } else if (!assignee && (lbl.indexOf('icraçı') !== -1 || lbl.indexOf('təyin') !== -1 || lbl.indexOf('rəhbər') !== -1 || lbl.indexOf('employee') !== -1)) {
                  assignee = val;
                } else if (!dateStr && (lbl.indexOf('tarix') !== -1 || lbl.indexOf('date') !== -1 || /\\d{2}\\.\\d{2}\\.\\d{4}/.test(val))) {
                  dateStr = val;
                }
              }

              if (!subject && fields.length > 0) subject = fields[0].val;
              var showLinkEl = tr.querySelector('a[href*="/tickets/"]:not([href*="/responses"]):not([href*="/categories"])');
              var showHref = showLinkEl ? showLinkEl.getAttribute('href') : '';
              var respLinkEl = tr.querySelector('a[href*="/responses"]');
              var respHref = respLinkEl ? respLinkEl.getAttribute('href') : '';

              var prioTone = priority ? detectTone(priority) : '';
              var statTone = status ? detectTone(status) : 'primary';
              var accentTone = prioTone === 'danger' ? 'danger' : statTone;

              var card = document.createElement('div');
              card.className = 'itk-card';
              card.innerHTML =
                '<div class="itk-card-accent tone-' + accentTone + '"></div>' +
                '<div class="itk-card-top">' +
                  '<span class="itk-code-pill">' + escHtml(code || ('#' + (r + 1))) + '</span>' +
                  '<div class="itk-badges-row">' +
                    (priority ? '<span class="itk-pill tone-' + prioTone + '">' + escHtml(priority) + '</span>' : '') +
                    (status ? '<span class="itk-pill tone-' + statTone + '">' + escHtml(status) + '</span>' : '') +
                  '</div>' +
                '</div>' +
                '<div class="itk-card-subject">' + escHtml(subject) + '</div>' +
                '<div class="itk-card-meta">' +
                  (category ? '<span class="itk-meta-item"><i class="fas fa-tag"></i> ' + escHtml(category) + '</span>' : '') +
                  (author ? '<span class="itk-meta-item"><i class="fas fa-user"></i> ' + escHtml(author) + '</span>' : '') +
                  (assignee ? '<span class="itk-meta-item"><i class="fas fa-user-check"></i> ' + escHtml(assignee) + '</span>' : '') +
                '</div>' +
                '<div class="itk-card-foot">' +
                  '<span class="itk-card-date">' + (dateStr ? '<i class="far fa-clock"></i> ' + escHtml(dateStr) : '') + '</span>' +
                  '<div class="itk-card-cta-row">' +
                    (respHref ? '<button type="button" class="itk-mini-btn secondary itk-go-resp"><i class="fas fa-comments"></i> Cavablar</button>' : '') +
                    (showHref ? '<button type="button" class="itk-mini-btn itk-go-show">Bax <i class="fas fa-chevron-right"></i></button>' : '<button type="button" class="itk-mini-btn secondary">Ətraflı <i class="fas fa-chevron-right"></i></button>') +
                  '</div>' +
                '</div>';

              (function(rowObj, rowDom, sHref, rHref) {
                var goShow = card.querySelector('.itk-go-show');
                if (goShow && sHref) {
                  goShow.addEventListener('click', function(ev) {
                    ev.stopPropagation();
                    window.location.href = sHref;
                  });
                }
                var goResp = card.querySelector('.itk-go-resp');
                if (goResp && rHref) {
                  goResp.addEventListener('click', function(ev) {
                    ev.stopPropagation();
                    window.location.href = rHref;
                  });
                }
                card.addEventListener('click', function() {
                  openRowSheet(rowObj, rowDom);
                });
              })({ code: code, subject: subject, date: dateStr, fields: fields }, tr, showHref, respHref);

              frag.appendChild(card);
            }

            cardsWrap.innerHTML = '';
            cardsWrap.appendChild(frag);
          } catch (e) {}
        }

        // Hook DataTables draw event + light fallback
        if (window.jQuery) {
          window.jQuery(dtTable).off('draw.dt.idrakTk').on('draw.dt.idrakTk', function() {
            setTimeout(renderMobileCards, 40);
          });
        }
        renderMobileCards();
        setTimeout(renderMobileCards, 450);
        setTimeout(renderMobileCards, 1200);
        return;
      }

      /* ===============================================================
         MODE B: TICKET DETAILS (/panel/tickets/:id) & RESPONSES PAGE
         =============================================================== */
      if (isShowDetail || isResponses) {
        pageContent.classList.add('idrak-tk-detail-page');

        // Extract hero info from page DOM
        var titleBoxH4 = document.querySelector('.page-title-box h4');
        var rawTitle = cleanText(titleBoxH4);
        var idMatch = rawTitle.match(/#(\\d+)/);
        var ticketIdStr = idMatch ? ('#' + idMatch[1]) : '#Bilet';

        var subjectText = '';
        var categoryText = '';
        var priorityText = '';
        var statusText = '';
        var createdText = '';

        // Try reading from first description card on Show page
        var firstCard = container.querySelector('.col-lg-8 .card');
        if (isShowDetail && firstCard) {
          var subjEl = firstCard.querySelector('.card-title');
          if (subjEl) subjectText = cleanText(subjEl);

          var hdrFlex = firstCard.querySelector('.d-flex.justify-content-between.align-items-start');
          if (hdrFlex) {
            hdrFlex.classList.add('itk-desc-dup-hdr');
            var badges = hdrFlex.querySelectorAll('.badge');
            if (badges[0]) categoryText = cleanText(badges[0]);
            if (badges[1]) priorityText = cleanText(badges[1]);
            if (badges[2]) statusText = cleanText(badges[2]);
            var dtEl = hdrFlex.querySelector('.text-muted');
            if (dtEl) createdText = cleanText(dtEl);
          }
        }

        // Fallback from sidebar metadata table (works on both Show & Responses)
        var metaRows = container.querySelectorAll('.col-lg-4 table tr');
        for (var mr = 0; mr < metaRows.length; mr++) {
          var th = cleanText(metaRows[mr].querySelector('th')).toLowerCase();
          var td = cleanText(metaRows[mr].querySelector('td'));
          if (!td) continue;
          if ((th === 'id' || th.indexOf('kod') !== -1) && td.indexOf('#') !== -1) ticketIdStr = td;
          if (!subjectText && (th.indexOf('mövzu') !== -1 || th.indexOf('subject') !== -1)) subjectText = td;
          if (!categoryText && (th.indexOf('kateqoriya') !== -1 || th.indexOf('category') !== -1)) categoryText = td;
          if (!priorityText && (th.indexOf('prioritet') !== -1 || th.indexOf('priority') !== -1)) priorityText = td;
          if (!statusText && (th.indexOf('status') !== -1)) statusText = td;
          if (!createdText && (th.indexOf('yaradıl') !== -1 || th.indexOf('tarix') !== -1 || th.indexOf('created') !== -1)) createdText = td;
        }

        if (!subjectText) subjectText = rawTitle || 'Dəstək Bileti';

        // Build Seamless Dark Navy Hero
        if (!document.getElementById('idrak-tk-detail-hero')) {
          var hasSubModal = !!document.getElementById('createSubTicketModal');
          var replyForm = container.querySelector('form[action*="responses"]');

          var hero = document.createElement('div');
          hero.id = 'idrak-tk-detail-hero';
          hero.innerHTML =
            '<div class="itk-hero-pills">' +
              '<span class="itk-hero-pill"><i class="fas fa-ticket-alt"></i> ' + escHtml(ticketIdStr) + '</span>' +
              (statusText ? '<span class="itk-hero-pill tone-' + detectTone(statusText) + '">' + escHtml(statusText) + '</span>' : '') +
              (priorityText ? '<span class="itk-hero-pill tone-' + detectTone(priorityText) + '">' + escHtml(priorityText) + '</span>' : '') +
            '</div>' +
            '<h1 class="itk-hero-subject">' + escHtml(isResponses ? (subjectText + ' — Cavablar') : subjectText) + '</h1>' +
            '<div class="itk-hero-meta-row">' +
              (categoryText ? '<span><i class="fas fa-tag"></i> ' + escHtml(categoryText) + '</span>' : '') +
              (createdText ? '<span><i class="far fa-calendar-alt"></i> ' + escHtml(createdText) + '</span>' : '') +
            '</div>' +
            '<div class="itk-hero-cta-row">' +
              (replyForm ? '<button type="button" class="itk-hdr-btn itk-btn-primary" id="itk-scroll-reply"><i class="fas fa-reply"></i> Cavab yaz</button>' : '') +
              (hasSubModal ? '<button type="button" class="itk-hdr-btn" id="itk-open-submodal"><i class="fas fa-sitemap"></i> Alt Ticket Yarat</button>' : '') +
            '</div>';

          pageContent.insertBefore(hero, pageContent.firstChild);

          var scrollReplyBtn = document.getElementById('itk-scroll-reply');
          if (scrollReplyBtn && replyForm) {
            scrollReplyBtn.addEventListener('click', function() {
              replyForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
              var ta = replyForm.querySelector('textarea');
              if (ta) setTimeout(function() { ta.focus(); }, 350);
            });
          }

          var openSubBtn = document.getElementById('itk-open-submodal');
          if (openSubBtn) {
            openSubBtn.addEventListener('click', function() {
              var realTrigger = document.querySelector('[data-bs-target="#createSubTicketModal"]');
              if (realTrigger) realTrigger.click();
            });
          }
        }

        // Convert Sub-tickets Desktop Table into Responsive Mobile Cards
        var subTableWrap = container.querySelector('.col-lg-8 .table-responsive');
        if (subTableWrap && !(subTableWrap.nextElementSibling && subTableWrap.nextElementSibling.classList && subTableWrap.nextElementSibling.classList.contains('itk-sub-cards'))) {
          var subRows = subTableWrap.querySelectorAll('tbody tr');
          if (subRows.length > 0) {
            subTableWrap.classList.add('itk-sub-table-hidden');
            var subCards = document.createElement('div');
            subCards.className = 'itk-sub-cards';
            for (var s = 0; s < subRows.length; s++) {
              var stds = subRows[s].querySelectorAll('td');
              if (stds.length < 5) continue;
              var sCode = cleanText(stds[0]);
              var sSubj = cleanText(stds[1]);
              var sEmp = cleanText(stds[2]);
              var sPrio = cleanText(stds[3]);
              var sStat = cleanText(stds[4]);
              var sDate = stds[5] ? cleanText(stds[5]) : '';
              var sLink = subRows[s].querySelector('a');
              var sHref = sLink ? sLink.getAttribute('href') : '#';

              var sc = document.createElement('a');
              sc.className = 'itk-sub-card';
              sc.setAttribute('href', sHref);
              sc.innerHTML =
                '<div class="itk-card-top">' +
                  '<span class="itk-code-pill">' + escHtml(sCode) + '</span>' +
                  '<div class="itk-badges-row">' +
                    '<span class="itk-pill tone-' + detectTone(sPrio) + '">' + escHtml(sPrio) + '</span>' +
                    '<span class="itk-pill tone-' + detectTone(sStat) + '">' + escHtml(sStat) + '</span>' +
                  '</div>' +
                '</div>' +
                '<div class="itk-card-subject" style="font-size:14px;margin-bottom:5px;">' + escHtml(sSubj) + '</div>' +
                '<div class="itk-card-meta">' +
                  (sEmp ? '<span class="itk-meta-item"><i class="fas fa-user"></i> ' + escHtml(sEmp) + '</span>' : '') +
                  (sDate ? '<span class="itk-meta-item"><i class="far fa-clock"></i> ' + escHtml(sDate) + '</span>' : '') +
                '</div>';
              subCards.appendChild(sc);
            }
            subTableWrap.parentNode.insertBefore(subCards, subTableWrap.nextSibling);
          }
        }
      }
    } catch (e) {}
  })();
`;
