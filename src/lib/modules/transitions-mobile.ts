/**
 * Bölmə Dəyişiklikləri və Şagird Köçürmələri — Native Mobile Redesign
 * (/panel/academic/transitions/exceptions)
 *
 * 100% real data, tabs, search, new exception form, stage modal (İmtahan/Tibbi/Psixoloq),
 * Approve / Reject / Delete endpoints and permissions preserved intact.
 */

export const TRANSITIONS_MOBILE_CSS = `
  /* =========================================================
     BÖLMƏ DƏYİŞİKLİKLƏRİ — NATIVE MOBILE REDESIGN
     ========================================================= */
  body.idrak-transitions-mobile .page-content {
    padding: 8px 12px 92px 12px !important;
  }

  /* Hide heavy desktop table wrapper & desktop tabs card (replaced by mobile shell) */
  body.idrak-transitions-mobile #exceptionTabs,
  body.idrak-transitions-mobile .txm-hidden-desktop {
    display: none !important;
  }

  body.idrak-transitions-mobile #transition_exception_wrapper {
    display: none !important;
  }

  /* ── Top Hero / Action Card ── */
  .txm-header-card {
    background: linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%);
    border-radius: 20px;
    padding: 14px 16px;
    margin-bottom: 10px;
    color: #FFFFFF;
    box-shadow: 0 8px 22px rgba(37, 99, 235, 0.22);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }
  .txm-header-left {
    display: flex;
    align-items: center;
    gap: 11px;
    min-width: 0;
  }
  .txm-header-icon {
    width: 40px;
    height: 40px;
    border-radius: 13px;
    background: rgba(255, 255, 255, 0.18);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 17px;
    color: #FFFFFF;
    flex-shrink: 0;
  }
  .txm-header-title {
    font-size: 15.5px;
    font-weight: 800;
    line-height: 1.2;
    color: #FFFFFF;
    margin: 0;
  }
  .txm-header-sub {
    font-size: 11.5px;
    color: rgba(255, 255, 255, 0.82);
    margin-top: 2px;
  }
  .txm-add-btn {
    background: #FFFFFF;
    color: #1D4ED8;
    border: none;
    border-radius: 12px;
    padding: 8px 12px;
    font-size: 12px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    white-space: nowrap;
    flex-shrink: 0;
    box-shadow: 0 3px 10px rgba(15, 23, 42, 0.14);
  }
  .txm-add-btn:active {
    transform: scale(0.97);
  }

  /* ── Mobile Form Card (#addExceptionCard) ── */
  body.idrak-transitions-mobile #addExceptionCard {
    margin-bottom: 12px !important;
  }
  body.idrak-transitions-mobile #addExceptionCard > .card {
    border-radius: 20px !important;
    border: 1px solid rgba(37, 99, 235, 0.18) !important;
    box-shadow: 0 10px 28px rgba(15, 23, 42, 0.08) !important;
    overflow: hidden !important;
  }
  body.idrak-transitions-mobile #addExceptionCard .card-header {
    background: linear-gradient(135deg, #1E40AF, #2563EB) !important;
    padding: 12px 14px !important;
    border-radius: 0 !important;
  }
  body.idrak-transitions-mobile #addExceptionCard .card-body {
    padding: 14px !important;
  }
  body.idrak-transitions-mobile #addExceptionCard .form-label {
    font-size: 12px !important;
    font-weight: 700 !important;
    color: #334155 !important;
    margin-bottom: 4px !important;
  }
  body.idrak-transitions-mobile #addExceptionCard .form-control,
  body.idrak-transitions-mobile #addExceptionCard .form-select,
  body.idrak-transitions-mobile #addExceptionCard .select2-container--default .select2-selection--single {
    min-height: 42px !important;
    border-radius: 11px !important;
    border: 1px solid #CBD5E1 !important;
    font-size: 13.5px !important;
    background-color: #F8FAFC !important;
  }
  body.idrak-transitions-mobile #addExceptionCard .row > [class*="col-"] {
    margin-bottom: 10px !important;
  }
  body.idrak-transitions-mobile #addExceptionCard .d-flex.justify-content-end {
    display: grid !important;
    grid-template-columns: 1fr 1.6fr !important;
    gap: 8px !important;
  }
  body.idrak-transitions-mobile #addExceptionCard .d-flex.justify-content-end .btn {
    min-height: 42px !important;
    border-radius: 12px !important;
    font-weight: 700 !important;
    font-size: 13px !important;
  }

  /* ── Search Bar ── */
  .txm-search-wrap {
    position: relative;
    margin-bottom: 10px;
  }
  .txm-search-icon {
    position: absolute;
    left: 13px;
    top: 50%;
    transform: translateY(-50%);
    color: #94A3B8;
    font-size: 13px;
    pointer-events: none;
  }
  .txm-search-input {
    width: 100%;
    height: 42px;
    background: #FFFFFF;
    border: 1px solid #E2E8F0;
    border-radius: 14px;
    padding: 0 36px 0 36px;
    font-size: 13.5px;
    color: #0F172A;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.03);
    outline: none;
  }
  .txm-search-input:focus {
    border-color: #3B82F6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.12);
  }
  .txm-search-clear {
    position: absolute;
    right: 8px;
    top: 50%;
    transform: translateY(-50%);
    width: 26px;
    height: 26px;
    border-radius: 50%;
    border: none;
    background: #F1F5F9;
    color: #64748B;
    font-size: 12px;
    display: none;
    align-items: center;
    justify-content: center;
  }
  .txm-search-clear.visible {
    display: flex;
  }

  /* ── Horizontal Scrollable Tab Pills ── */
  .txm-tabs-strip {
    display: flex;
    align-items: center;
    gap: 7px;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    padding: 2px 1px 10px 1px;
    margin-bottom: 4px;
    scrollbar-width: none;
  }
  .txm-tabs-strip::-webkit-scrollbar {
    display: none;
  }
  .txm-tab-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 7px 12px;
    border-radius: 20px;
    background: #FFFFFF;
    border: 1px solid #E2E8F0;
    color: #475569;
    font-size: 12px;
    font-weight: 600;
    white-space: nowrap;
    flex-shrink: 0;
    transition: all 0.14s ease;
  }
  .txm-tab-pill.active {
    background: #2563EB;
    border-color: #2563EB;
    color: #FFFFFF;
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.24);
  }
  .txm-tab-pill .txm-tab-count {
    font-size: 10.5px;
    font-weight: 700;
    padding: 1px 6px;
    border-radius: 10px;
    background: #F1F5F9;
    color: #475569;
  }
  .txm-tab-pill.active .txm-tab-count {
    background: rgba(255, 255, 255, 0.24);
    color: #FFFFFF;
  }

  /* ── List Meta Bar ── */
  .txm-meta-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 2px 4px 8px 4px;
    font-size: 11.5px;
    color: #64748B;
    font-weight: 600;
  }

  /* ── Transition Student Cards ── */
  .txm-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .txm-card {
    background: #FFFFFF;
    border-radius: 18px;
    border: 1px solid rgba(15, 23, 42, 0.06);
    box-shadow: 0 4px 14px rgba(15, 23, 42, 0.04);
    padding: 13px 14px;
    transition: transform 0.12s ease;
  }
  .txm-card-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 9px;
  }
  .txm-student-row {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }
  .txm-avatar {
    width: 38px;
    height: 38px;
    border-radius: 12px;
    background: linear-gradient(135deg, #DBEAFE 0%, #EFF6FF 100%);
    color: #1D4ED8;
    font-size: 13.5px;
    font-weight: 800;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    border: 1px solid rgba(37, 99, 235, 0.14);
  }
  .txm-name {
    font-size: 14px;
    font-weight: 800;
    color: #0F172A;
    line-height: 1.25;
    word-break: break-word;
  }
  .txm-fin {
    font-size: 11px;
    color: #64748B;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    margin-top: 2px;
  }
  .txm-status-pill {
    font-size: 10.5px;
    font-weight: 700;
    padding: 4px 8px;
    border-radius: 10px;
    white-space: nowrap;
    flex-shrink: 0;
  }
  .txm-status-pending { background: #FEF3C7; color: #B45309; }
  .txm-status-approved { background: #DCFCE7; color: #15803D; }
  .txm-status-rejected { background: #FEE2E2; color: #B91C1C; }
  .txm-status-default { background: #F1F5F9; color: #475569; }

  /* ── Type & Route Strip ── */
  .txm-route-strip {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    background: #F8FAFC;
    border: 1px solid #EEF2F6;
    border-radius: 11px;
    padding: 7px 10px;
    margin-bottom: 10px;
  }
  .txm-type-badge {
    font-size: 11px;
    font-weight: 700;
    color: #1E40AF;
    background: #EFF6FF;
    padding: 3px 8px;
    border-radius: 8px;
  }
  .txm-route-flow {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 11.5px;
    font-weight: 700;
    color: #334155;
  }
  .txm-route-from {
    background: #E2E8F0;
    color: #334155;
    padding: 2px 7px;
    border-radius: 7px;
  }
  .txm-route-to {
    background: #DCFCE7;
    color: #15803D;
    padding: 2px 7px;
    border-radius: 7px;
  }

  /* ── 3 Interactive Stage Chips (İmtahan / Tibbi / Psixoloq) ── */
  .txm-stages-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 6px;
    margin-bottom: 10px;
  }
  .txm-stage-chip {
    border: 1px solid #E2E8F0;
    border-radius: 12px;
    padding: 7px 6px;
    background: #F8FAFC;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
    text-align: center;
    cursor: pointer;
    transition: all 0.12s ease;
  }
  .txm-stage-chip:active {
    transform: scale(0.96);
  }
  .txm-stage-label {
    font-size: 10px;
    font-weight: 700;
    color: #64748B;
    text-transform: uppercase;
    letter-spacing: 0.2px;
  }
  .txm-stage-val {
    font-size: 11px;
    font-weight: 700;
    line-height: 1.2;
  }
  .txm-stage-passed { background: #ECFDF5; border-color: #A7F3D0; }
  .txm-stage-passed .txm-stage-val { color: #059669; }
  .txm-stage-scored { background: #EFF6FF; border-color: #BFDBFE; }
  .txm-stage-scored .txm-stage-val { color: #1D4ED8; }
  .txm-stage-pending { background: #FFFBEB; border-color: #FDE68A; }
  .txm-stage-pending .txm-stage-val { color: #B45309; }
  .txm-stage-failed { background: #FEF2F2; border-color: #FECACA; }
  .txm-stage-failed .txm-stage-val { color: #DC2626; }
  .txm-stage-exempt { background: #F1F5F9; border-color: #CBD5E1; }
  .txm-stage-exempt .txm-stage-val { color: #475569; }

  /* ── Card Footer Actions ── */
  .txm-card-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    padding-top: 9px;
    border-top: 1px solid #F1F5F9;
  }
  .txm-btn-detail {
    background: #F1F5F9;
    color: #334155;
    border: none;
    border-radius: 10px;
    padding: 6px 11px;
    font-size: 11.5px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }
  .txm-quick-actions {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .txm-act-btn {
    border: none;
    border-radius: 10px;
    padding: 6px 10px;
    font-size: 11.5px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }
  .txm-act-approve { background: #16A34A; color: #FFFFFF; }
  .txm-act-reject { background: #FEF3C7; color: #B45309; }
  .txm-act-delete { background: #FEE2E2; color: #DC2626; padding: 6px 9px; }

  /* ── Empty State & Pagination ── */
  .txm-empty {
    background: #FFFFFF;
    border-radius: 18px;
    padding: 34px 20px;
    text-align: center;
    color: #64748B;
    border: 1px dashed #CBD5E1;
  }
  .txm-empty i {
    font-size: 28px;
    color: #94A3B8;
    margin-bottom: 8px;
    display: block;
  }
  .txm-pagination {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-top: 12px;
    padding: 8px 4px;
  }
  .txm-page-btn {
    background: #FFFFFF;
    border: 1px solid #E2E8F0;
    border-radius: 11px;
    padding: 8px 14px;
    font-size: 12px;
    font-weight: 700;
    color: #1E293B;
  }
  .txm-page-btn:disabled {
    opacity: 0.45;
  }
  .txm-page-info {
    font-size: 12px;
    font-weight: 700;
    color: #64748B;
  }

  /* ── Detail Bottom Sheet ── */
  .txm-sheet-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(15, 23, 42, 0.5);
    z-index: 1060;
    display: none;
    align-items: flex-end;
    justify-content: center;
  }
  .txm-sheet-backdrop.open {
    display: flex;
  }
  .txm-sheet {
    width: 100%;
    max-width: 520px;
    max-height: 84vh;
    background: #FFFFFF;
    border-top-left-radius: 24px;
    border-top-right-radius: 24px;
    padding: 12px 16px 26px 16px;
    overflow-y: auto;
    box-shadow: 0 -10px 30px rgba(15, 23, 42, 0.2);
  }
  .txm-sheet-handle {
    width: 38px;
    height: 4px;
    border-radius: 4px;
    background: #CBD5E1;
    margin: 0 auto 12px auto;
  }
  .txm-sheet-stage-box {
    background: #F8FAFC;
    border: 1px solid #E2E8F0;
    border-radius: 13px;
    padding: 10px 12px;
    margin-bottom: 8px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }

  /* ── Stage Modal Mobile Polish ── */
  body.idrak-transitions-mobile #stageModal .modal-content {
    border-radius: 20px !important;
    overflow: hidden !important;
    border: none !important;
  }
  body.idrak-transitions-mobile #stageModal .form-control,
  body.idrak-transitions-mobile #stageModal .form-select {
    min-height: 42px !important;
    border-radius: 11px !important;
    font-size: 13.5px !important;
  }
`;

export const TRANSITIONS_MOBILE_JS = `
  (function initTransitionsMobile() {
    var path = (window.location.pathname || '').replace(/\\/+$/, '');
    var isTransitionsPage = /^\\/(?:panel|gopanel)\\/academic\\/transitions\\/exceptions$/.test(path);
    if (!isTransitionsPage) return;

    document.body.classList.add('idrak-transitions-mobile');

    var table = document.getElementById('transition_exception');
    if (!table) return;

    // Hide the desktop tab card & table card chrome cleanly
    var tabsEl = document.getElementById('exceptionTabs');
    if (tabsEl) {
      var tabsCard = tabsEl.closest('.card');
      if (tabsCard) tabsCard.classList.add('txm-hidden-desktop');
    }
    var tableCard = table.closest('.card');
    if (tableCard) tableCard.classList.add('txm-hidden-desktop');

    // Create mobile shell once
    var shell = document.getElementById('txm-mobile-shell');
    if (!shell) {
      shell = document.createElement('div');
      shell.id = 'txm-mobile-shell';
      shell.innerHTML =
        '<div class="txm-header-card">' +
          '<div class="txm-header-left">' +
            '<div class="txm-header-icon"><i class="fas fa-exchange-alt"></i></div>' +
            '<div>' +
              '<h4 class="txm-header-title">Bölmə Dəyişiklikləri</h4>' +
              '<div class="txm-header-sub" id="txm-total-sub">Şagird köçürmə və keçid müraciətləri</div>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="txm-add-btn" id="txm-open-add-btn">' +
            '<i class="fas fa-plus"></i> Yeni' +
          '</button>' +
        '</div>' +
        '<div class="txm-search-wrap">' +
          '<i class="fas fa-search txm-search-icon"></i>' +
          '<input type="search" class="txm-search-input" id="txm-search-input" placeholder="Şagird adı, soyadı və ya FİN ilə axtar...">' +
          '<button type="button" class="txm-search-clear" id="txm-search-clear"><i class="fas fa-times"></i></button>' +
        '</div>' +
        '<div class="txm-tabs-strip" id="txm-tabs-strip"></div>' +
        '<div class="txm-meta-bar"><span id="txm-meta-count">Yüklənir...</span><span id="txm-meta-hint">Mərhələyə basaraq yeniləyin</span></div>' +
        '<div class="txm-list" id="txm-list"></div>' +
        '<div class="txm-pagination" id="txm-pagination" style="display:none;">' +
          '<button type="button" class="txm-page-btn" id="txm-prev-btn"><i class="fas fa-chevron-left me-1"></i>Əvvəlki</button>' +
          '<span class="txm-page-info" id="txm-page-info">1 / 1</span>' +
          '<button type="button" class="txm-page-btn" id="txm-next-btn">Növbəti<i class="fas fa-chevron-right ms-1"></i></button>' +
        '</div>';

      var addCard = document.getElementById('addExceptionCard');
      if (addCard && addCard.parentNode) {
        addCard.parentNode.insertBefore(shell, addCard);
        // Move addExceptionCard right below the header card so opening "+ Yeni" appears right under the button!
        var headerCard = shell.querySelector('.txm-header-card');
        if (headerCard && headerCard.nextSibling) {
          shell.insertBefore(addCard, headerCard.nextSibling);
        }
      } else if (tableCard && tableCard.parentNode) {
        tableCard.parentNode.insertBefore(shell, tableCard);
      }
    }

    // Create Detail Bottom Sheet once
    var sheetBackdrop = document.getElementById('txm-sheet-backdrop');
    if (!sheetBackdrop) {
      sheetBackdrop = document.createElement('div');
      sheetBackdrop.id = 'txm-sheet-backdrop';
      sheetBackdrop.className = 'txm-sheet-backdrop';
      sheetBackdrop.innerHTML =
        '<div class="txm-sheet" id="txm-sheet-content"></div>';
      document.body.appendChild(sheetBackdrop);
      sheetBackdrop.addEventListener('click', function(e) {
        if (e.target === sheetBackdrop) {
          sheetBackdrop.classList.remove('open');
        }
      });
    }

    function esc(s) {
      return String(s || '').replace(/[&<>"']/g, function(ch) {
        return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch] || ch;
      });
    }

    // Wire "+ Yeni" button to toggle #addExceptionCard
    var openAddBtn = document.getElementById('txm-open-add-btn');
    if (openAddBtn && !openAddBtn.dataset.bound) {
      openAddBtn.dataset.bound = '1';
      openAddBtn.addEventListener('click', function() {
        var addCardEl = document.getElementById('addExceptionCard');
        if (!addCardEl) return;
        if (window.bootstrap && window.bootstrap.Collapse) {
          var inst = window.bootstrap.Collapse.getOrCreateInstance(addCardEl);
          inst.toggle();
        } else {
          addCardEl.classList.toggle('show');
        }
      });
    }

    // Build horizontal mobile tabs from real #exceptionTabs
    function renderTabs() {
      var strip = document.getElementById('txm-tabs-strip');
      if (!strip || !tabsEl) return;
      var links = tabsEl.querySelectorAll('.tab-filter-btn');
      var shortLabels = {
        all: 'Hamısı',
        pending: 'Gözləyən',
        exam: 'İmtahan',
        medical: 'Tibbi',
        psychology: 'Psixoloq',
        approved: 'Təsdiqlənmiş',
        rejected: 'İmtina'
      };
      var html = '';
      links.forEach(function(a) {
        var tabKey = a.getAttribute('data-tab') || 'all';
        var isActive = a.classList.contains('active');
        var badge = a.querySelector('.badge');
        var countText = badge ? badge.textContent.trim() : '0';
        var label = shortLabels[tabKey] || a.textContent.replace(countText, '').trim();
        html +=
          '<button type="button" class="txm-tab-pill' + (isActive ? ' active' : '') + '" data-txm-tab="' + esc(tabKey) + '">' +
            '<span>' + esc(label) + '</span>' +
            '<span class="txm-tab-count">' + esc(countText) + '</span>' +
          '</button>';
      });
      strip.innerHTML = html;
      strip.querySelectorAll('.txm-tab-pill').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var key = btn.getAttribute('data-txm-tab');
          var orig = tabsEl.querySelector('.tab-filter-btn[data-tab="' + key + '"]');
          if (orig) orig.click();
          setTimeout(renderTabs, 40);
        });
      });
    }
    renderTabs();

    // Wire Search Input to DataTable
    var searchInput = document.getElementById('txm-search-input');
    var searchClear = document.getElementById('txm-search-clear');
    var searchTimer = null;
    if (searchInput && !searchInput.dataset.bound) {
      searchInput.dataset.bound = '1';
      searchInput.addEventListener('input', function() {
        var val = searchInput.value || '';
        if (searchClear) searchClear.classList.toggle('visible', val.length > 0);
        clearTimeout(searchTimer);
        searchTimer = setTimeout(function() {
          if (window.$ && window.$.fn && window.$.fn.DataTable && window.$.fn.DataTable.isDataTable('#transition_exception')) {
            window.$('#transition_exception').DataTable().search(val).draw();
          }
        }, 250);
      });
      if (searchClear) {
        searchClear.addEventListener('click', function() {
          searchInput.value = '';
          searchClear.classList.remove('visible');
          if (window.$ && window.$.fn && window.$.fn.DataTable && window.$.fn.DataTable.isDataTable('#transition_exception')) {
            window.$('#transition_exception').DataTable().search('').draw();
          }
        });
      }
    }

    function getStageTone(btn) {
      if (!btn) return 'pending';
      var st = (btn.getAttribute('data-status') || '').toLowerCase();
      var score = (btn.getAttribute('data-score') || '').trim();
      if (st === 'exempt') return 'exempt';
      if (st === 'failed') return 'failed';
      if (btn.getAttribute('data-stage') === 'exam' && (score !== '' || st === 'passed')) return 'scored';
      if (st === 'passed') return 'passed';
      return 'pending';
    }

    function getStatusTone(text) {
      var t = (text || '').toLowerCase();
      if (t.indexOf('təsdiq') !== -1 || t.indexOf('tamam') !== -1 || t.indexOf('icra') !== -1) return 'txm-status-approved';
      if (t.indexOf('imtina') !== -1 || t.indexOf('ləğv') !== -1 || t.indexOf('rədd') !== -1) return 'txm-status-rejected';
      if (t.indexOf('gözlə') !== -1) return 'txm-status-pending';
      return 'txm-status-default';
    }

    function parseRowData(tr) {
      var tds = tr.querySelectorAll('td');
      if (!tds || tds.length < 6) return null;

      // Handle optional checkbox column at index 0
      var offset = tds[0].querySelector('input[type="checkbox"]') ? 1 : 0;
      var firstName = (tds[offset + 1] ? tds[offset + 1].textContent : '').trim();
      var lastName = (tds[offset + 2] ? tds[offset + 2].textContent : '').trim();
      var finCode = (tds[offset + 3] ? tds[offset + 3].textContent : '').trim();
      var typeText = (tds[offset + 4] ? tds[offset + 4].textContent : '').trim();

      var routeTd = tds[offset + 5];
      var routeBadges = routeTd ? routeTd.querySelectorAll('.badge') : [];
      var fromText = routeBadges[0] ? routeBadges[0].textContent.trim() : '-';
      var toText = routeBadges[1] ? routeBadges[1].textContent.trim() : '-';

      var examBtn = tr.querySelector('.btn-update-stage[data-stage="exam"]');
      var medicalBtn = tr.querySelector('.btn-update-stage[data-stage="medical"]');
      var psychBtn = tr.querySelector('.btn-update-stage[data-stage="psychology"]');

      var overallTd = tds[tds.length - 2];
      var overallStatus = overallTd ? overallTd.textContent.trim() : '';

      var approveBtn = tr.querySelector('.btn-approve-transition');
      var rejectBtn = tr.querySelector('.btn-reject-transition');
      var deleteBtn = tr.querySelector('.btn-delete-exception');

      var fullName = (firstName + ' ' + lastName).trim() || 'Şagird';
      var initials = ((firstName[0] || '') + (lastName[0] || '')).toUpperCase() || 'Ş';

      return {
        tr: tr,
        fullName: fullName,
        initials: initials,
        finCode: finCode && finCode !== '-' ? finCode : '',
        typeText: typeText || 'Keçid müraciəti',
        fromText: fromText,
        toText: toText,
        examBtn: examBtn,
        medicalBtn: medicalBtn,
        psychBtn: psychBtn,
        overallStatus: overallStatus || 'Gözləyir',
        approveBtn: approveBtn,
        rejectBtn: rejectBtn,
        deleteBtn: deleteBtn
      };
    }

    function openDetailSheet(row) {
      var content = document.getElementById('txm-sheet-content');
      if (!content) return;

      function stageRowHtml(title, icon, btn) {
        if (!btn) return '';
        var label = btn.textContent.trim();
        var date = btn.getAttribute('data-date') || '';
        var note = btn.getAttribute('data-note') || '';
        var score = btn.getAttribute('data-score') || '';
        var sub = [];
        if (score) sub.push('Bal: ' + score);
        if (date) sub.push('Tarix: ' + date);
        if (note) sub.push(note);
        return (
          '<div class="txm-sheet-stage-box">' +
            '<div style="min-width:0;">' +
              '<div style="font-size:12.5px;font-weight:700;color:#0F172A;"><i class="' + icon + ' me-1 text-primary"></i>' + esc(title) + ' — <span style="color:#2563EB;">' + esc(label) + '</span></div>' +
              (sub.length ? '<div style="font-size:11.5px;color:#64748B;margin-top:2px;">' + esc(sub.join(' • ')) + '</div>' : '<div style="font-size:11px;color:#94A3B8;margin-top:2px;">Qeyd daxil edilməyib</div>') +
            '</div>' +
            '<button type="button" class="btn btn-sm btn-outline-primary rounded-pill px-3 txm-sheet-edit-stage" data-stage="' + esc(btn.getAttribute('data-stage')) + '" style="font-size:11.5px;font-weight:700;white-space:nowrap;">Yenilə</button>' +
          '</div>'
        );
      }

      content.innerHTML =
        '<div class="txm-sheet-handle"></div>' +
        '<div class="d-flex align-items-center justify-content-between mb-3">' +
          '<div>' +
            '<div style="font-size:16px;font-weight:800;color:#0F172A;">' + esc(row.fullName) + '</div>' +
            '<div style="font-size:12px;color:#64748B;">' + esc(row.typeText) + (row.finCode ? ' • FİN: ' + esc(row.finCode) : '') + '</div>' +
          '</div>' +
          '<span class="txm-status-pill ' + getStatusTone(row.overallStatus) + '">' + esc(row.overallStatus) + '</span>' +
        '</div>' +
        '<div class="txm-route-strip mb-3">' +
          '<span style="font-size:12px;font-weight:600;color:#64748B;">Keçid marşrutu</span>' +
          '<span class="txm-route-flow"><span class="txm-route-from">' + esc(row.fromText) + '</span><i class="fas fa-arrow-right text-muted"></i><span class="txm-route-to">' + esc(row.toText) + '</span></span>' +
        '</div>' +
        stageRowHtml('İmtahan', 'fas fa-graduation-cap', row.examBtn) +
        stageRowHtml('Tibbi Yoxlanış', 'fas fa-heartbeat', row.medicalBtn) +
        stageRowHtml('Psixoloq Rəyi', 'fas fa-brain', row.psychBtn) +
        '<div class="d-flex gap-2 mt-3">' +
          (row.approveBtn ? '<button type="button" class="btn btn-success flex-fill fw-bold rounded-3 py-2" id="txm-sheet-approve"><i class="fas fa-check me-1"></i>Təsdiqlə</button>' : '') +
          (row.rejectBtn ? '<button type="button" class="btn btn-warning text-white flex-fill fw-bold rounded-3 py-2" id="txm-sheet-reject"><i class="fas fa-ban me-1"></i>İmtina</button>' : '') +
          (row.deleteBtn ? '<button type="button" class="btn btn-outline-danger fw-bold rounded-3 py-2 px-3" id="txm-sheet-delete"><i class="fas fa-trash"></i></button>' : '') +
        '</div>';

      content.querySelectorAll('.txm-sheet-edit-stage').forEach(function(b) {
        b.addEventListener('click', function() {
          sheetBackdrop.classList.remove('open');
          var st = b.getAttribute('data-stage');
          var target = st === 'exam' ? row.examBtn : (st === 'medical' ? row.medicalBtn : row.psychBtn);
          if (target) target.click();
        });
      });

      var appEl = document.getElementById('txm-sheet-approve');
      if (appEl && row.approveBtn) appEl.addEventListener('click', function() { sheetBackdrop.classList.remove('open'); row.approveBtn.click(); });
      var rejEl = document.getElementById('txm-sheet-reject');
      if (rejEl && row.rejectBtn) rejEl.addEventListener('click', function() { sheetBackdrop.classList.remove('open'); row.rejectBtn.click(); });
      var delEl = document.getElementById('txm-sheet-delete');
      if (delEl && row.deleteBtn) delEl.addEventListener('click', function() { sheetBackdrop.classList.remove('open'); row.deleteBtn.click(); });

      sheetBackdrop.classList.add('open');
    }

    function renderCards() {
      var list = document.getElementById('txm-list');
      var metaCount = document.getElementById('txm-meta-count');
      var totalSub = document.getElementById('txm-total-sub');
      if (!list) return;

      var rows = table.querySelectorAll('tbody tr');
      var items = [];
      rows.forEach(function(tr) {
        if (tr.querySelector('.dataTables_empty')) return;
        var parsed = parseRowData(tr);
        if (parsed) items.push(parsed);
      });

      if (metaCount) metaCount.textContent = items.length + ' müraciət göstərilir';
      if (totalSub) totalSub.textContent = items.length > 0 ? items.length + ' aktiv siyahı qeydi' : 'Şagird köçürmə və keçid müraciətləri';

      if (items.length === 0) {
        list.innerHTML =
          '<div class="txm-empty">' +
            '<i class="fas fa-exchange-alt"></i>' +
            '<div style="font-size:14px;font-weight:700;color:#334155;">Müraciət tapılmadı</div>' +
            '<div style="font-size:12px;margin-top:4px;">Seçilmiş filtr üzrə bölmə dəyişikliyi qeydi yoxdur.</div>' +
          '</div>';
      } else {
        list.innerHTML = '';
        items.forEach(function(item) {
          var card = document.createElement('div');
          card.className = 'txm-card';

          var examLabel = item.examBtn ? item.examBtn.textContent.trim() : '-';
          var medLabel = item.medicalBtn ? item.medicalBtn.textContent.trim() : '-';
          var psyLabel = item.psychBtn ? item.psychBtn.textContent.trim() : '-';

          card.innerHTML =
            '<div class="txm-card-top">' +
              '<div class="txm-student-row">' +
                '<div class="txm-avatar">' + esc(item.initials) + '</div>' +
                '<div style="min-width:0;">' +
                  '<div class="txm-name">' + esc(item.fullName) + '</div>' +
                  (item.finCode ? '<div class="txm-fin">FİN: ' + esc(item.finCode) + '</div>' : '') +
                '</div>' +
              '</div>' +
              '<span class="txm-status-pill ' + getStatusTone(item.overallStatus) + '">' + esc(item.overallStatus) + '</span>' +
            '</div>' +
            '<div class="txm-route-strip">' +
              '<span class="txm-type-badge">' + esc(item.typeText) + '</span>' +
              '<span class="txm-route-flow">' +
                '<span class="txm-route-from">' + esc(item.fromText) + '</span>' +
                '<i class="fas fa-arrow-right text-muted" style="font-size:10px;"></i>' +
                '<span class="txm-route-to">' + esc(item.toText) + '</span>' +
              '</span>' +
            '</div>' +
            '<div class="txm-stages-grid">' +
              '<button type="button" class="txm-stage-chip txm-stage-' + getStageTone(item.examBtn) + '" data-stage-trigger="exam">' +
                '<span class="txm-stage-label">İmtahan</span>' +
                '<span class="txm-stage-val">' + esc(examLabel) + '</span>' +
              '</button>' +
              '<button type="button" class="txm-stage-chip txm-stage-' + getStageTone(item.medicalBtn) + '" data-stage-trigger="medical">' +
                '<span class="txm-stage-label">Tibbi</span>' +
                '<span class="txm-stage-val">' + esc(medLabel) + '</span>' +
              '</button>' +
              '<button type="button" class="txm-stage-chip txm-stage-' + getStageTone(item.psychBtn) + '" data-stage-trigger="psychology">' +
                '<span class="txm-stage-label">Psixoloq</span>' +
                '<span class="txm-stage-val">' + esc(psyLabel) + '</span>' +
              '</button>' +
            '</div>' +
            '<div class="txm-card-footer">' +
              '<button type="button" class="txm-btn-detail"><i class="fas fa-info-circle"></i> Ətraflı</button>' +
              '<div class="txm-quick-actions">' +
                (item.approveBtn ? '<button type="button" class="txm-act-btn txm-act-approve"><i class="fas fa-check"></i> Təsdiqlə</button>' : '') +
                (item.rejectBtn ? '<button type="button" class="txm-act-btn txm-act-reject"><i class="fas fa-ban"></i> İmtina</button>' : '') +
                (item.deleteBtn ? '<button type="button" class="txm-act-btn txm-act-delete"><i class="fas fa-trash"></i></button>' : '') +
              '</div>' +
            '</div>';

          card.querySelector('[data-stage-trigger="exam"]').addEventListener('click', function() { if (item.examBtn) item.examBtn.click(); });
          card.querySelector('[data-stage-trigger="medical"]').addEventListener('click', function() { if (item.medicalBtn) item.medicalBtn.click(); });
          card.querySelector('[data-stage-trigger="psychology"]').addEventListener('click', function() { if (item.psychBtn) item.psychBtn.click(); });
          card.querySelector('.txm-btn-detail').addEventListener('click', function() { openDetailSheet(item); });

          var qApp = card.querySelector('.txm-act-approve');
          if (qApp && item.approveBtn) qApp.addEventListener('click', function() { item.approveBtn.click(); });
          var qRej = card.querySelector('.txm-act-reject');
          if (qRej && item.rejectBtn) qRej.addEventListener('click', function() { item.rejectBtn.click(); });
          var qDel = card.querySelector('.txm-act-delete');
          if (qDel && item.deleteBtn) qDel.addEventListener('click', function() { item.deleteBtn.click(); });

          list.appendChild(card);
        });
      }

      // Sync pagination
      var pagWrap = document.getElementById('txm-pagination');
      var prevBtn = document.getElementById('txm-prev-btn');
      var nextBtn = document.getElementById('txm-next-btn');
      var pageInfo = document.getElementById('txm-page-info');
      if (pagWrap && window.$ && window.$.fn && window.$.fn.DataTable && window.$.fn.DataTable.isDataTable('#transition_exception')) {
        var dt = window.$('#transition_exception').DataTable();
        var info = dt.page.info();
        if (info && info.pages > 1) {
          pagWrap.style.display = 'flex';
          pageInfo.textContent = (info.page + 1) + ' / ' + info.pages;
          prevBtn.disabled = info.page <= 0;
          nextBtn.disabled = info.page >= info.pages - 1;
          prevBtn.onclick = function() { dt.page('previous').draw('page'); window.scrollTo({ top: 0, behavior: 'smooth' }); };
          nextBtn.onclick = function() { dt.page('next').draw('page'); window.scrollTo({ top: 0, behavior: 'smooth' }); };
        } else {
          pagWrap.style.display = 'none';
        }
      }
    }

    // Re-render on DataTable draw + MutationObserver fallback
    if (window.$) {
      window.$(document).on('draw.dt', '#transition_exception', function() {
        renderCards();
        renderTabs();
      });
    }
    var tbody = table.querySelector('tbody');
    if (tbody) {
      var obs = new MutationObserver(function() {
        renderCards();
      });
      obs.observe(tbody, { childList: true, subtree: true });
    }
    setTimeout(renderCards, 300);
    setTimeout(renderCards, 900);
  })();
`;
