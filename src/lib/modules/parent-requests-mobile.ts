/**
 * Valideyn Müraciətləri və Çıxış İcazələri — 2026–2027 Native Mobile Module
 * Covers BOTH:
 *  1) Parent side: /panel/parent/requests (Create signed petition + My Requests)
 *  2) Staff / Specialist / Leader / Admin side: /panel/parent-requests (Review, Approve, Reject)
 *
 * 100% Mobile-Only — Keeps all real Laravel routes, CSRF, signature pad, and review AJAX intact.
 */

export const PARENT_REQUESTS_MOBILE_CSS = `
  /* =========================================================
     SHARED BASE — VALİDEYN MÜRACİƏTLƏRİ (PARENT + STAFF)
     ========================================================= */
  body.idrak-prq-parent-mobile,
  body.idrak-prq-staff-mobile {
    background: #F4F7FC !important;
    overflow-x: hidden !important;
  }

  body.idrak-prq-parent-mobile .page-content,
  body.idrak-prq-staff-mobile .page-content {
    padding: 0 12px var(--idrak-page-bottom, 108px) 12px !important;
    margin-top: 0 !important;
    background: #F4F7FC !important;
  }

  body.idrak-prq-parent-mobile .page-content > .container-fluid,
  body.idrak-prq-staff-mobile .page-content > .container-fluid {
    padding: 0 !important;
  }

  /* Hide redundant desktop page headers */
  body.idrak-prq-parent-mobile .page-content > .container-fluid > .row:first-of-type,
  body.idrak-prq-staff-mobile .page-content > .container-fluid > .row:first-of-type {
    display: none !important;
  }

  /* =========================================================
     DEDICATED DEEP MIDNIGHT NAVY CURVED HEADER
     ========================================================= */
  #idrak-prq-hero {
    background: linear-gradient(180deg, #081028 0%, #0C1838 62%, #10204A 100%) !important;
    background-color: #081028 !important;
    margin: 0 -12px 14px -12px !important;
    padding: 8px 14px 18px 14px !important;
    border-bottom-left-radius: 26px !important;
    border-bottom-right-radius: 26px !important;
    box-shadow: 0 12px 28px rgba(8, 16, 40, 0.24) !important;
    color: #FFFFFF !important;
  }

  .idrak-prq-hero-top {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
    margin-bottom: 10px !important;
  }

  .idrak-prq-hero-badge {
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    background: rgba(255, 255, 255, 0.09) !important;
    border: 1px solid rgba(255, 255, 255, 0.14) !important;
    color: #E2E8F0 !important;
    border-radius: 999px !important;
    padding: 5px 11px !important;
    font-size: 11px !important;
    font-weight: 700 !important;
    letter-spacing: 0.2px !important;
  }

  .idrak-prq-hero-title {
    font-size: 18px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    margin: 0 0 4px 0 !important;
    line-height: 1.25 !important;
  }

  .idrak-prq-hero-sub {
    font-size: 12px !important;
    color: #94A3B8 !important;
    margin: 0 0 13px 0 !important;
    line-height: 1.4 !important;
  }

  /* Dark-Glass KPI Grid */
  .idrak-prq-kpi-grid {
    display: grid !important;
    grid-template-columns: repeat(3, 1fr) !important;
    gap: 8px !important;
    margin-bottom: 12px !important;
  }

  .idrak-prq-kpi-grid.cols-4 {
    grid-template-columns: repeat(4, 1fr) !important;
    gap: 6px !important;
  }

  .idrak-prq-kpi-tile {
    display: flex !important;
    flex-direction: column !important;
    align-items: flex-start !important;
    justify-content: center !important;
    background: rgba(255, 255, 255, 0.07) !important;
    border: 1px solid rgba(255, 255, 255, 0.11) !important;
    border-radius: 14px !important;
    padding: 9px 10px !important;
    text-decoration: none !important;
    color: #FFFFFF !important;
    transition: transform .15s ease, background .15s ease !important;
  }

  .idrak-prq-kpi-tile.active {
    background: rgba(59, 130, 246, 0.28) !important;
    border-color: rgba(96, 165, 250, 0.65) !important;
  }

  .idrak-prq-kpi-tile:active {
    transform: scale(0.97) !important;
  }

  .idrak-prq-kpi-val {
    font-size: 18px !important;
    font-weight: 800 !important;
    line-height: 1.15 !important;
    color: #FFFFFF !important;
  }

  .idrak-prq-kpi-val.amber { color: #FBBF24 !important; }
  .idrak-prq-kpi-val.emerald { color: #34D399 !important; }
  .idrak-prq-kpi-val.blue { color: #60A5FA !important; }
  .idrak-prq-kpi-val.rose { color: #FB7185 !important; }

  .idrak-prq-kpi-lbl {
    font-size: 10px !important;
    font-weight: 600 !important;
    color: #CBD5E1 !important;
    margin-top: 2px !important;
    line-height: 1.2 !important;
  }

  /* Native Segmented Switch (Parent mode) */
  .idrak-prq-seg {
    display: grid !important;
    grid-template-columns: 1fr 1fr !important;
    gap: 6px !important;
    background: rgba(255, 255, 255, 0.08) !important;
    border: 1px solid rgba(255, 255, 255, 0.12) !important;
    border-radius: 14px !important;
    padding: 4px !important;
  }

  .idrak-prq-seg-btn {
    border: none !important;
    background: transparent !important;
    color: #CBD5E1 !important;
    font-size: 12.5px !important;
    font-weight: 700 !important;
    padding: 9px 10px !important;
    border-radius: 10px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 6px !important;
    cursor: pointer !important;
    transition: all .18s ease !important;
  }

  .idrak-prq-seg-btn.active {
    background: #FFFFFF !important;
    color: #0F172A !important;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.18) !important;
  }

  .idrak-prq-seg-count {
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    min-width: 20px !important;
    height: 18px !important;
    padding: 0 6px !important;
    border-radius: 999px !important;
    font-size: 10.5px !important;
    font-weight: 800 !important;
    background: rgba(37, 99, 235, 0.14) !important;
    color: #2563EB !important;
  }

  .idrak-prq-seg-btn:not(.active) .idrak-prq-seg-count {
    background: rgba(255, 255, 255, 0.16) !important;
    color: #FFFFFF !important;
  }

  /* =========================================================
     MODE A: PARENT PAGE (/panel/parent/requests)
     ========================================================= */
  body.idrak-prq-parent-mobile .idrak-prq-hidden-tab {
    display: none !important;
  }

  body.idrak-prq-parent-mobile .card {
    background: #FFFFFF !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 20px !important;
    box-shadow: 0 6px 20px rgba(15, 23, 42, 0.05) !important;
    margin-bottom: 14px !important;
  }

  body.idrak-prq-parent-mobile .card-body {
    padding: 16px 14px !important;
  }

  /* 2-col touch tiles for petition types */
  body.idrak-prq-parent-mobile .prq-type-grid {
    display: grid !important;
    grid-template-columns: repeat(2, 1fr) !important;
    gap: 9px !important;
    margin-bottom: 16px !important;
  }

  body.idrak-prq-parent-mobile .prq-type-card {
    border: 1.5px solid #E2E8F0 !important;
    border-radius: 16px !important;
    padding: 12px 9px !important;
    background: #F8FAFC !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: center !important;
    min-height: 92px !important;
    transition: all .15s ease !important;
  }

  body.idrak-prq-parent-mobile .prq-type-card.active {
    border-color: #2563EB !important;
    background: #EFF6FF !important;
    box-shadow: 0 6px 16px rgba(37, 99, 235, 0.16) !important;
    transform: translateY(-1px) !important;
  }

  body.idrak-prq-parent-mobile .prq-type-ico {
    width: 40px !important;
    height: 40px !important;
    border-radius: 12px !important;
    font-size: 17px !important;
    margin-bottom: 7px !important;
  }

  body.idrak-prq-parent-mobile .prq-type-title {
    font-size: 12px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.25 !important;
  }

  /* Prevent iOS zoom on inputs & give native rounded look */
  body.idrak-prq-parent-mobile input.form-control,
  body.idrak-prq-parent-mobile select.form-select,
  body.idrak-prq-parent-mobile textarea.form-control {
    font-size: 15px !important;
    min-height: 44px !important;
    border-radius: 12px !important;
    border: 1.5px solid #CBD5E1 !important;
    background: #F8FAFC !important;
    padding: 10px 12px !important;
    color: #0F172A !important;
  }

  body.idrak-prq-parent-mobile input.form-control:focus,
  body.idrak-prq-parent-mobile textarea.form-control:focus {
    background: #FFFFFF !important;
    border-color: #2563EB !important;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.14) !important;
  }

  body.idrak-prq-parent-mobile .prq-child-pill {
    width: 100% !important;
    justify-content: flex-start !important;
    border-radius: 14px !important;
    padding: 11px 14px !important;
    font-size: 13.5px !important;
  }

  /* Collapsible Formal Preview wrapper */
  .idrak-prq-preview-toggle {
    width: 100% !important;
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    background: #F1F5F9 !important;
    border: 1px solid #CBD5E1 !important;
    border-radius: 14px !important;
    padding: 11px 14px !important;
    font-size: 13px !important;
    font-weight: 700 !important;
    color: #1E293B !important;
    margin-bottom: 8px !important;
    cursor: pointer !important;
  }

  body.idrak-prq-parent-mobile .prq-formal-preview {
    border-radius: 14px !important;
    padding: 14px !important;
    font-size: 13px !important;
    background: #FFFDF8 !important;
  }

  body.idrak-prq-parent-mobile .prq-sig-wrap {
    border-radius: 16px !important;
    border: 2px dashed #94A3B8 !important;
    background: #FFFFFF !important;
  }

  body.idrak-prq-parent-mobile #prq_submit_btn {
    width: 100% !important;
    min-height: 50px !important;
    border-radius: 15px !important;
    font-size: 15px !important;
    font-weight: 800 !important;
    background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%) !important;
    border: none !important;
    box-shadow: 0 10px 22px rgba(37, 99, 235, 0.28) !important;
  }

  /* Parent submitted request cards */
  body.idrak-prq-parent-mobile .prq-req-card {
    border-radius: 18px !important;
    border: 1px solid #E2E8F0 !important;
    border-left: 4px solid #F59E0B !important;
    padding: 14px !important;
    margin-bottom: 11px !important;
    background: #FFFFFF !important;
    box-shadow: 0 4px 14px rgba(15, 23, 42, 0.04) !important;
  }

  body.idrak-prq-parent-mobile .prq-req-card.idrak-st-approved {
    border-left-color: #10B981 !important;
  }

  body.idrak-prq-parent-mobile .prq-req-card.idrak-st-rejected {
    border-left-color: #EF4444 !important;
  }

  body.idrak-prq-parent-mobile .prq-req-card .btn-outline-primary {
    width: 100% !important;
    margin-top: 10px !important;
    border-radius: 12px !important;
    padding: 9px 12px !important;
    font-weight: 700 !important;
    font-size: 13px !important;
  }

  /* =========================================================
     MODE B: STAFF / SPECIALIST / ADMIN (/panel/parent-requests)
     ========================================================= */
  /* Hide desktop KPI row, filter card, and raw HTML table */
  body.idrak-prq-staff-mobile .page-content > .container-fluid > .row.g-3,
  body.idrak-prq-staff-mobile .page-content > .container-fluid > .card:has(form[action*="parent-requests"]),
  body.idrak-prq-staff-mobile .table-responsive {
    display: none !important;
  }

  body.idrak-prq-staff-mobile .page-content > .container-fluid > .card:has(.table-responsive) {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    margin: 0 !important;
  }

  /* Glass search bar inside hero */
  .idrak-prq-search-wrap {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
    background: rgba(255, 255, 255, 0.10) !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    border-radius: 14px !important;
    padding: 4px 6px 4px 12px !important;
    margin-bottom: 10px !important;
  }

  .idrak-prq-search-input {
    flex: 1 !important;
    background: transparent !important;
    border: none !important;
    outline: none !important;
    color: #FFFFFF !important;
    font-size: 14px !important;
    height: 36px !important;
  }

  .idrak-prq-search-input::placeholder {
    color: #94A3B8 !important;
  }

  .idrak-prq-search-btn {
    border: none !important;
    background: #2563EB !important;
    color: #FFFFFF !important;
    border-radius: 10px !important;
    height: 34px !important;
    padding: 0 13px !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    cursor: pointer !important;
  }

  /* Horizontal filter pills */
  .idrak-prq-pills-row {
    display: flex !important;
    gap: 7px !important;
    overflow-x: auto !important;
    padding-bottom: 2px !important;
    scrollbar-width: none !important;
    -webkit-overflow-scrolling: touch !important;
  }
  .idrak-prq-pills-row::-webkit-scrollbar { display: none !important; }

  .idrak-prq-pill {
    flex: 0 0 auto !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    padding: 6px 12px !important;
    border-radius: 999px !important;
    background: rgba(255, 255, 255, 0.08) !important;
    border: 1px solid rgba(255, 255, 255, 0.14) !important;
    color: #E2E8F0 !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    text-decoration: none !important;
    white-space: nowrap !important;
  }

  .idrak-prq-pill.active {
    background: #FFFFFF !important;
    color: #0F172A !important;
    border-color: #FFFFFF !important;
  }

  /* Staff native request cards */
  #idrak-prq-staff-cards {
    display: flex !important;
    flex-direction: column !important;
    gap: 11px !important;
  }

  .idrak-prq-staff-card {
    background: #FFFFFF !important;
    border: 1px solid #E2E8F0 !important;
    border-left: 4px solid #F59E0B !important;
    border-radius: 18px !important;
    padding: 14px !important;
    box-shadow: 0 5px 16px rgba(15, 23, 42, 0.05) !important;
  }

  .idrak-prq-staff-card.st-approved { border-left-color: #10B981 !important; }
  .idrak-prq-staff-card.st-rejected { border-left-color: #EF4444 !important; }

  .idrak-prq-sc-top {
    display: flex !important;
    align-items: flex-start !important;
    justify-content: space-between !important;
    gap: 8px !important;
    margin-bottom: 8px !important;
  }

  .idrak-prq-sc-type {
    font-size: 13.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.3 !important;
  }

  .idrak-prq-sc-status {
    flex: 0 0 auto !important;
    font-size: 11px !important;
    font-weight: 800 !important;
    padding: 4px 10px !important;
    border-radius: 999px !important;
  }

  .idrak-prq-sc-status.pending { background: #FEF3C7 !important; color: #92400E !important; }
  .idrak-prq-sc-status.approved { background: #D1FAE5 !important; color: #065F46 !important; }
  .idrak-prq-sc-status.rejected { background: #FEE2E2 !important; color: #991B1B !important; }

  .idrak-prq-sc-people {
    display: flex !important;
    flex-direction: column !important;
    gap: 5px !important;
    background: #F8FAFC !important;
    border: 1px solid #EEF2F7 !important;
    border-radius: 12px !important;
    padding: 9px 11px !important;
    margin-bottom: 9px !important;
  }

  .idrak-prq-sc-row {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
    font-size: 12.5px !important;
    color: #334155 !important;
  }

  .idrak-prq-sc-row strong {
    color: #0F172A !important;
    font-weight: 700 !important;
  }

  .idrak-prq-sc-class {
    background: #EFF6FF !important;
    color: #1D4ED8 !important;
    border: 1px solid #BFDBFE !important;
    border-radius: 8px !important;
    padding: 2px 8px !important;
    font-size: 11px !important;
    font-weight: 800 !important;
  }

  .idrak-prq-sc-meta {
    display: flex !important;
    flex-wrap: wrap !important;
    gap: 8px !important;
    font-size: 11.5px !important;
    color: #64748B !important;
    margin-bottom: 11px !important;
  }

  .idrak-prq-sc-actions {
    display: grid !important;
    grid-template-columns: 1fr auto !important;
    gap: 8px !important;
  }

  .idrak-prq-btn-review {
    border: none !important;
    background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%) !important;
    color: #FFFFFF !important;
    border-radius: 12px !important;
    min-height: 40px !important;
    font-size: 13px !important;
    font-weight: 700 !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 6px !important;
    cursor: pointer !important;
  }

  .idrak-prq-btn-doc {
    border: 1.5px solid #CBD5E1 !important;
    background: #FFFFFF !important;
    color: #334155 !important;
    border-radius: 12px !important;
    min-height: 40px !important;
    padding: 0 14px !important;
    font-size: 12.5px !important;
    font-weight: 700 !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 5px !important;
    text-decoration: none !important;
  }

  /* Native Mobile Review Modal */
  body.idrak-prq-staff-mobile #prqReviewModal .modal-dialog {
    margin: 10px !important;
    max-width: calc(100% - 20px) !important;
  }

  body.idrak-prq-staff-mobile #prqReviewModal .modal-content {
    border-radius: 22px !important;
    border: none !important;
    overflow: hidden !important;
    box-shadow: 0 24px 56px rgba(8, 16, 40, 0.32) !important;
  }

  body.idrak-prq-staff-mobile #prqReviewModal .modal-header {
    background: #0B1533 !important;
    color: #FFFFFF !important;
    border-bottom: none !important;
    padding: 14px 16px !important;
  }

  body.idrak-prq-staff-mobile #prqReviewModal .modal-title {
    font-size: 14px !important;
    color: #FFFFFF !important;
  }

  body.idrak-prq-staff-mobile #prqReviewModal .btn-close {
    filter: invert(1) grayscale(100%) brightness(200%) !important;
  }

  body.idrak-prq-staff-mobile #prqReviewModal #prqReviewNote {
    font-size: 15px !important;
    border-radius: 12px !important;
    padding: 10px 12px !important;
  }

  body.idrak-prq-staff-mobile #prqReviewModal #prqModalActions .d-flex {
    display: grid !important;
    grid-template-columns: 1fr 1fr !important;
    gap: 10px !important;
  }

  body.idrak-prq-staff-mobile #prqReviewModal #prqBtnReject,
  body.idrak-prq-staff-mobile #prqReviewModal #prqBtnApprove {
    min-height: 46px !important;
    border-radius: 13px !important;
    font-size: 14px !important;
    font-weight: 800 !important;
  }
`;

export const PARENT_REQUESTS_MOBILE_JS = `
  (function () {
    try {
      var path = window.location.pathname || '';
      var isParentReqs = path.indexOf('/panel/parent/requests') !== -1;
      var isStaffReqs = !isParentReqs && path.indexOf('/panel/parent-requests') !== -1 && path.indexOf('/document') === -1;

      if (!isParentReqs && !isStaffReqs) return;
      if (document.getElementById('idrak-prq-hero')) return;

      var container = document.querySelector('.page-content > .container-fluid');
      if (!container) return;

      // =====================================================
      // MODE A: PARENT SIDE (/panel/parent/requests)
      // =====================================================
      if (isParentReqs) {
        document.body.classList.add('idrak-prq-parent-mobile');

        var cards = Array.from(document.querySelectorAll('.prq-req-card'));
        var total = cards.length;
        var pending = 0;
        var approved = 0;

        cards.forEach(function (card) {
          var badge = card.querySelector('.badge');
          var txt = badge ? (badge.textContent || '').trim().toLowerCase() : '';
          if (txt.indexOf('təsdiq') !== -1) {
            approved++;
            card.classList.add('idrak-st-approved');
          } else if (txt.indexOf('rədd') !== -1) {
            card.classList.add('idrak-st-rejected');
          } else {
            pending++;
          }
        });

        var formEl = document.getElementById('parentRequestForm');
        var formCard = formEl ? formEl.closest('.card') : null;
        var allCards = Array.from(container.querySelectorAll(':scope > .card'));
        var listCard = allCards.find(function (c) { return c !== formCard; }) || null;

        var openParam = (new URLSearchParams(window.location.search || '')).get('open');
        var initialTab = openParam ? 'list' : 'create';

        var hero = document.createElement('div');
        hero.id = 'idrak-prq-hero';
        hero.innerHTML =
          '<div class="idrak-prq-hero-top">' +
            '<span class="idrak-prq-hero-badge"><i class="fas fa-file-signature"></i> Valideyn Portalı</span>' +
            '<span class="idrak-prq-hero-badge" style="color:#93C5FD !important;">Elektron İmza</span>' +
          '</div>' +
          '<h1 class="idrak-prq-hero-title">Müraciətlər və Çıxış İcazələri</h1>' +
          '<p class="idrak-prq-hero-sub">Rəsmi ərizənizi seçin, elektron imzalayın və birbaşa göndərin.</p>' +
          '<div class="idrak-prq-kpi-grid">' +
            '<div class="idrak-prq-kpi-tile"><span class="idrak-prq-kpi-val">' + total + '</span><span class="idrak-prq-kpi-lbl">Ümumi ərizə</span></div>' +
            '<div class="idrak-prq-kpi-tile"><span class="idrak-prq-kpi-val amber">' + pending + '</span><span class="idrak-prq-kpi-lbl">Gözləmədə</span></div>' +
            '<div class="idrak-prq-kpi-tile"><span class="idrak-prq-kpi-val emerald">' + approved + '</span><span class="idrak-prq-kpi-lbl">Təsdiqlənib</span></div>' +
          '</div>' +
          '<div class="idrak-prq-seg">' +
            '<button type="button" class="idrak-prq-seg-btn ' + (initialTab === 'create' ? 'active' : '') + '" data-prq-tab="create">' +
              '<i class="fas fa-pen-nib"></i> Yeni Ərizə' +
            '</button>' +
            '<button type="button" class="idrak-prq-seg-btn ' + (initialTab === 'list' ? 'active' : '') + '" data-prq-tab="list">' +
              '<i class="fas fa-history"></i> Müraciətlərim <span class="idrak-prq-seg-count">' + total + '</span>' +
            '</button>' +
          '</div>';

        container.insertBefore(hero, container.firstChild);

        function switchTab(tab) {
          hero.querySelectorAll('.idrak-prq-seg-btn').forEach(function (b) {
            b.classList.toggle('active', b.getAttribute('data-prq-tab') === tab);
          });
          if (formCard) formCard.classList.toggle('idrak-prq-hidden-tab', tab !== 'create');
          if (listCard) listCard.classList.toggle('idrak-prq-hidden-tab', tab !== 'list');
        }

        hero.querySelectorAll('.idrak-prq-seg-btn').forEach(function (btn) {
          btn.addEventListener('click', function () {
            switchTab(btn.getAttribute('data-prq-tab'));
          });
        });
        switchTab(initialTab);

        // Make official letter preview collapsible on mobile to keep form compact
        var previewBox = document.querySelector('.prq-formal-preview');
        if (previewBox && previewBox.parentElement && !document.getElementById('idrak-prq-prev-toggle')) {
          var prevWrap = previewBox.parentElement;
          var oldLabel = prevWrap.querySelector('label');
          if (oldLabel) oldLabel.style.display = 'none';
          var toggleBtn = document.createElement('button');
          toggleBtn.type = 'button';
          toggleBtn.id = 'idrak-prq-prev-toggle';
          toggleBtn.className = 'idrak-prq-preview-toggle';
          toggleBtn.innerHTML =
            '<span><i class="fas fa-file-alt text-primary me-2"></i>Rəsmi Ərizə Önbaxışı</span>' +
            '<i class="fas fa-chevron-down" id="idrak-prq-prev-chev"></i>';
          prevWrap.insertBefore(toggleBtn, previewBox);
          previewBox.style.display = 'none';
          toggleBtn.addEventListener('click', function () {
            var open = previewBox.style.display !== 'none';
            previewBox.style.display = open ? 'none' : 'block';
            var ch = document.getElementById('idrak-prq-prev-chev');
            if (ch) ch.className = open ? 'fas fa-chevron-down' : 'fas fa-chevron-up';
          });
        }

        if (openParam) {
          var targetCard = document.getElementById('req-card-' + openParam);
          if (targetCard) {
            setTimeout(function () {
              targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 250);
          }
        }
        return;
      }

      // =====================================================
      // MODE B: STAFF / SPECIALIST / LEADER / ADMIN (/panel/parent-requests)
      // =====================================================
      if (isStaffReqs) {
        document.body.classList.add('idrak-prq-staff-mobile');

        // Parse real KPI cards from desktop DOM
        var kpiLinks = Array.from(container.querySelectorAll('.row.g-3 a[href*="parent-requests"]'));
        var kpis = kpiLinks.map(function (a) {
          var h4 = a.querySelector('h4');
          var lbl = a.querySelector('.text-muted');
          var href = a.getAttribute('href') || '';
          var isPending = href.indexOf('status=pending') !== -1;
          var isToday = href.indexOf('status=today_exits') !== -1;
          var isApproved = href.indexOf('status=approved') !== -1;
          var isRejected = href.indexOf('status=rejected') !== -1;
          return {
            href: href,
            val: h4 ? h4.textContent.trim() : '0',
            lbl: isPending ? 'Gözləyən' : (isToday ? 'Bugünkü' : (isApproved ? 'Təsdiqli' : (isRejected ? 'Rədd' : (lbl ? lbl.textContent.trim() : '')))),
            color: isPending ? 'amber' : (isToday ? 'blue' : (isApproved ? 'emerald' : 'rose')),
            statusKey: isPending ? 'pending' : (isToday ? 'today_exits' : (isApproved ? 'approved' : 'rejected'))
          };
        });

        var params = new URLSearchParams(window.location.search || '');
        var curStatus = params.get('status') || 'all';
        var curSearch = params.get('search') || '';
        var curType = params.get('type') || 'all';

        var filterForm = container.querySelector('form[action*="parent-requests"]');
        var baseUrl = filterForm ? (filterForm.getAttribute('action') || '/panel/parent-requests') : '/panel/parent-requests';

        function buildFilterUrl(st) {
          var q = new URLSearchParams();
          if (curSearch) q.set('search', curSearch);
          if (st && st !== 'all') q.set('status', st);
          if (curType && curType !== 'all') q.set('type', curType);
          var qs = q.toString();
          return baseUrl + (qs ? '?' + qs : '');
        }

        var kpiHtml = kpis.map(function (k) {
          var active = curStatus === k.statusKey ? ' active' : '';
          return '<a href="' + k.href + '" class="idrak-prq-kpi-tile' + active + '">' +
            '<span class="idrak-prq-kpi-val ' + k.color + '">' + k.val + '</span>' +
            '<span class="idrak-prq-kpi-lbl">' + k.lbl + '</span>' +
          '</a>';
        }).join('');

        var pills = [
          { key: 'all', label: 'Hamısı' },
          { key: 'pending', label: 'Gözləyir' },
          { key: 'today_exits', label: 'Bugünkü çıxış' },
          { key: 'approved', label: 'Təsdiqləndi' },
          { key: 'rejected', label: 'Rədd edildi' }
        ];

        var pillsHtml = pills.map(function (p) {
          var active = curStatus === p.key ? ' active' : '';
          return '<a href="' + buildFilterUrl(p.key) + '" class="idrak-prq-pill' + active + '">' + p.label + '</a>';
        }).join('');

        var hero = document.createElement('div');
        hero.id = 'idrak-prq-hero';
        hero.innerHTML =
          '<div class="idrak-prq-hero-top">' +
            '<span class="idrak-prq-hero-badge"><i class="fas fa-shield-alt"></i> Valideynlərlə İş</span>' +
            '<span class="idrak-prq-hero-badge" style="color:#FDE68A !important;">Təsdiq Paneli</span>' +
          '</div>' +
          '<h1 class="idrak-prq-hero-title">Valideyn Müraciətləri</h1>' +
          '<p class="idrak-prq-hero-sub">Elektron imzalı ərizələri nəzərdən keçirin, təsdiqləyin və ya rədd edin.</p>' +
          (kpiHtml ? '<div class="idrak-prq-kpi-grid cols-4">' + kpiHtml + '</div>' : '') +
          '<form method="GET" action="' + baseUrl + '" class="idrak-prq-search-wrap">' +
            '<input type="hidden" name="status" value="' + curStatus + '">' +
            '<input type="hidden" name="type" value="' + curType + '">' +
            '<i class="fas fa-search" style="color:#94A3B8;font-size:13px;"></i>' +
            '<input type="text" name="search" class="idrak-prq-search-input" value="' + curSearch.replace(/"/g, '&quot;') + '" placeholder="Valideyn, şagird, sinif, kod...">' +
            '<button type="submit" class="idrak-prq-search-btn">Axtar</button>' +
          '</form>' +
          '<div class="idrak-prq-pills-row">' + pillsHtml + '</div>';

        container.insertBefore(hero, container.firstChild);

        // Convert desktop table rows into native mobile touch cards
        var rows = Array.from(container.querySelectorAll('table tbody tr'));
        var listWrap = document.createElement('div');
        listWrap.id = 'idrak-prq-staff-cards';

        if (rows.length > 0) {
          rows.forEach(function (tr) {
            var openBtn = tr.querySelector('.btn-open-prq');
            if (!openBtn) return;
            var payload = {};
            try { payload = JSON.parse(openBtn.getAttribute('data-payload') || '{}'); } catch (e) {}

            var st = payload.status || 'pending';
            var stClass = st === 'approved' ? 'st-approved' : (st === 'rejected' ? 'st-rejected' : 'st-pending');
            var card = document.createElement('div');
            card.className = 'idrak-prq-staff-card ' + stClass;

            var phoneHtml = payload.parent_phone
              ? '<a href="tel:' + payload.parent_phone.replace(/[^0-9+]/g, '') + '" style="color:#2563EB;text-decoration:none;font-weight:700;font-size:12px;"><i class="fas fa-phone-alt me-1"></i>' + payload.parent_phone + '</a>'
              : '';

            var classHtml = payload.class_name
              ? '<span class="idrak-prq-sc-class">' + payload.class_name + '</span>'
              : '';

            var reviewedHtml = payload.reviewed_by_name
              ? '<span><i class="fas fa-user-check me-1"></i>' + payload.reviewed_by_name + '</span>'
              : '';

            card.innerHTML =
              '<div class="idrak-prq-sc-top">' +
                '<div class="idrak-prq-sc-type">' + (payload.type_label || 'Müraciət') + '</div>' +
                '<span class="idrak-prq-sc-status ' + st + '">' + (payload.status_label || 'Gözləyir') + '</span>' +
              '</div>' +
              '<div class="idrak-prq-sc-people">' +
                '<div class="idrak-prq-sc-row">' +
                  '<span><i class="fas fa-user text-primary me-1"></i> <strong>' + (payload.parent_name || 'Valideyn') + '</strong></span>' +
                  phoneHtml +
                '</div>' +
                '<div class="idrak-prq-sc-row">' +
                  '<span><i class="fas fa-user-graduate text-success me-1"></i> <strong>' + (payload.student_name || 'Şagird') + '</strong></span>' +
                  classHtml +
                '</div>' +
              '</div>' +
              '<div class="idrak-prq-sc-meta">' +
                '<span><i class="fas fa-calendar-alt me-1"></i>' + (payload.request_date || '') + (payload.request_time ? ' • ' + payload.request_time : '') + '</span>' +
                '<span><i class="fas fa-hashtag me-1"></i>' + (payload.code || '') + '</span>' +
                reviewedHtml +
              '</div>' +
              '<div class="idrak-prq-sc-actions">' +
                '<button type="button" class="idrak-prq-btn-review"><i class="fas fa-eye"></i> ' + (st === 'pending' ? 'Bax və Cavabla' : 'Detala Bax') + '</button>' +
                '<a href="' + (payload.document_url || '#') + '" target="_blank" class="idrak-prq-btn-doc"><i class="fas fa-file-pdf text-danger"></i> Ərizə</a>' +
              '</div>';

            var reviewBtn = card.querySelector('.idrak-prq-btn-review');
            if (reviewBtn) {
              reviewBtn.addEventListener('click', function () {
                openBtn.click();
              });
            }

            listWrap.appendChild(card);
          });

          var tableCard = container.querySelector('.card:has(.table-responsive)');
          if (tableCard) {
            tableCard.parentNode.insertBefore(listWrap, tableCard);
          } else {
            container.appendChild(listWrap);
          }
        }
      }
    } catch (e) {}
  })();
`;
