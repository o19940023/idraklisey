/**
 * IDRAK SCHOOL MOBILE — GENERAL LEDGER (Gəlir / Xərc) MODULE
 *
 * Route: /panel/academic/finance/general-ledger
 * Converts the #generalLedger DataTable, filter card, and #cerate-modal form
 * into a native fintech mobile experience with live Mədaxil / Məxaric / Xalis KPIs,
 * instant type filter chips, collapsible filters, transaction cards, and action sheet.
 */

export const GENERAL_LEDGER_MOBILE_CSS = `
  .idrak-ledger-page {
    padding: 8px 10px 92px 10px !important;
    background: #F4F7FC !important;
    min-height: 100vh !important;
  }

  .idrak-ledger-page > .container-fluid {
    padding-left: 2px !important;
    padding-right: 2px !important;
  }

  /* Hide desktop title bar (replaced by native mobile hero) */
  .idrak-ledger-page .page-title-box {
    display: none !important;
  }

  /* Hide raw DataTable on mobile */
  .idrak-ledger-page table#generalLedger,
  .idrak-ledger-page .datatable-header-tools,
  .idrak-ledger-page .dataTables_wrapper > .row:first-child,
  .idrak-ledger-page .dataTables_length,
  .idrak-ledger-page .dataTables_filter,
  .idrak-ledger-page .dt-buttons {
    display: none !important;
  }

  .idrak-ledger-page .datatable-scroll-wrapper,
  .idrak-ledger-page .dataTables_wrapper > .row:nth-child(2) > .col-sm-12 {
    border: none !important;
    max-height: none !important;
    overflow: visible !important;
    background: transparent !important;
  }

  .idrak-ledger-page .idrak-ledger-table-card {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    margin-bottom: 10px !important;
  }

  .idrak-ledger-page .idrak-ledger-table-card > .card-body {
    padding: 0 !important;
    background: transparent !important;
  }

  /* Native Hero + KPI Summary */
  .igl-hero {
    background: linear-gradient(135deg, #0F172A 0%, #1E293B 55%, #0F3460 100%) !important;
    border-radius: 22px !important;
    padding: 16px 16px 14px 16px !important;
    color: #FFFFFF !important;
    margin-bottom: 12px !important;
    box-shadow: 0 10px 28px rgba(15, 23, 42, 0.16) !important;
  }

  .igl-hero-top {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 10px !important;
    margin-bottom: 12px !important;
  }

  .igl-hero-title {
    font-size: 17px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    letter-spacing: -0.25px !important;
    line-height: 1.2 !important;
  }

  .igl-hero-sub {
    font-size: 11.5px !important;
    font-weight: 600 !important;
    color: rgba(226, 232, 240, 0.78) !important;
    margin-top: 2px !important;
  }

  .igl-add-btn {
    height: 38px !important;
    padding: 0 14px !important;
    border-radius: 12px !important;
    border: none !important;
    background: #10B981 !important;
    color: #FFFFFF !important;
    font-size: 12.5px !important;
    font-weight: 800 !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    box-shadow: 0 4px 14px rgba(16, 185, 129, 0.35) !important;
    cursor: pointer !important;
    white-space: nowrap !important;
    flex-shrink: 0 !important;
  }

  .igl-add-btn:active {
    transform: scale(0.96) !important;
  }

  .igl-kpis {
    display: grid !important;
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    gap: 8px !important;
  }

  .igl-kpi {
    background: rgba(255, 255, 255, 0.1) !important;
    border: 1px solid rgba(255, 255, 255, 0.12) !important;
    border-radius: 14px !important;
    padding: 9px 10px !important;
    text-align: center !important;
  }

  .igl-kpi-k {
    font-size: 9.5px !important;
    font-weight: 700 !important;
    color: rgba(226, 232, 240, 0.78) !important;
    text-transform: uppercase !important;
    letter-spacing: 0.3px !important;
  }

  .igl-kpi-v {
    font-size: 12.5px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    margin-top: 3px !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .igl-kpi-v.inc { color: #34D399 !important; }
  .igl-kpi-v.exp { color: #FB7185 !important; }

  /* Quick Type Filter Pills */
  .igl-type-pills {
    display: grid !important;
    grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
    gap: 4px !important;
    background: rgba(15, 23, 42, 0.06) !important;
    border-radius: 14px !important;
    padding: 4px !important;
    margin-bottom: 10px !important;
  }

  .igl-type-pill {
    border: none !important;
    border-radius: 10px !important;
    padding: 8px 4px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    color: #64748B !important;
    background: transparent !important;
    text-align: center !important;
    cursor: pointer !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .igl-type-pill.is-active {
    background: #FFFFFF !important;
    color: #0F172A !important;
    font-weight: 800 !important;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.09) !important;
  }

  /* Search + Filter Toggle Bar */
  .igl-toolbar {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
    margin-bottom: 10px !important;
  }

  .igl-search-box {
    flex: 1 !important;
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
    height: 42px !important;
    padding: 0 12px !important;
    background: #FFFFFF !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 14px !important;
    box-shadow: 0 2px 6px rgba(15, 23, 42, 0.03) !important;
  }

  .igl-search-box input {
    flex: 1 !important;
    border: none !important;
    outline: none !important;
    background: transparent !important;
    font-size: 14px !important;
    font-weight: 600 !important;
    color: #0F172A !important;
    min-width: 0 !important;
  }

  .igl-filter-btn {
    height: 42px !important;
    padding: 0 13px !important;
    border-radius: 14px !important;
    border: 1px solid #E2E8F0 !important;
    background: #FFFFFF !important;
    color: #2563EB !important;
    font-size: 12.5px !important;
    font-weight: 800 !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    box-shadow: 0 2px 6px rgba(15, 23, 42, 0.03) !important;
    cursor: pointer !important;
    white-space: nowrap !important;
  }

  .igl-filter-btn.is-open {
    background: #EFF6FF !important;
    border-color: #93C5FD !important;
    color: #1D4ED8 !important;
  }

  /* Collapsible Filter Card */
  .igl-filter-card {
    border-radius: 18px !important;
    border: 1px solid rgba(15, 23, 42, 0.08) !important;
    background: #FFFFFF !important;
    box-shadow: 0 6px 20px rgba(15, 23, 42, 0.05) !important;
    margin-bottom: 12px !important;
    overflow: visible !important;
  }

  .igl-filter-card.is-collapsed {
    display: none !important;
  }

  .igl-filter-card .card-header {
    display: none !important;
  }

  .igl-filter-card .card-body {
    padding: 14px 12px !important;
    overflow: visible !important;
  }

  .igl-filter-card form .row {
    row-gap: 10px !important;
  }

  .igl-filter-card form .form-control,
  .igl-filter-card form .form-select {
    height: 40px !important;
    min-height: 40px !important;
    border-radius: 11px !important;
    border: 1.5px solid #E2E8F0 !important;
    background: #F8FAFC !important;
    font-size: 13px !important;
    font-weight: 600 !important;
    color: #0F172A !important;
  }

  .igl-filter-card form label {
    font-size: 11px !important;
    font-weight: 700 !important;
    color: #475569 !important;
    margin-bottom: 4px !important;
  }

  .igl-filter-card form button[type="submit"],
  .igl-filter-card form .btn-primary,
  .igl-filter-card form .btn-secondary,
  .igl-filter-card form .btn-light {
    height: 40px !important;
    border-radius: 11px !important;
    font-size: 13px !important;
    font-weight: 800 !important;
  }

  /* Transaction Cards List */
  .igl-cards-list {
    display: flex !important;
    flex-direction: column !important;
    gap: 9px !important;
    padding: 2px 0 10px 0 !important;
  }

  .igl-card {
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    border-radius: 18px !important;
    padding: 13px 14px !important;
    box-shadow: 0 3px 12px rgba(15, 23, 42, 0.035) !important;
    display: flex !important;
    align-items: center !important;
    gap: 11px !important;
    cursor: pointer !important;
    transition: transform 0.12s ease !important;
  }

  .igl-card:active {
    transform: scale(0.985) !important;
  }

  .igl-ico {
    width: 42px !important;
    height: 42px !important;
    border-radius: 14px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 16px !important;
    flex-shrink: 0 !important;
  }

  .igl-ico.income { background: #ECFDF5 !important; color: #059669 !important; }
  .igl-ico.expense { background: #FEF2F2 !important; color: #DC2626 !important; }
  .igl-ico.transfer { background: #EFF6FF !important; color: #2563EB !important; }
  .igl-ico.equity { background: #F5F3FF !important; color: #7C3AED !important; }

  .igl-mid {
    flex: 1 !important;
    min-width: 0 !important;
  }

  .igl-desc {
    font-size: 13.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.3 !important;
    display: -webkit-box !important;
    -webkit-line-clamp: 2 !important;
    -webkit-box-orient: vertical !important;
    overflow: hidden !important;
  }

  .igl-meta {
    display: flex !important;
    align-items: center !important;
    flex-wrap: wrap !important;
    gap: 5px !important;
    margin-top: 5px !important;
  }

  .igl-chip {
    display: inline-flex !important;
    align-items: center !important;
    gap: 4px !important;
    padding: 2px 7px !important;
    border-radius: 7px !important;
    font-size: 10.5px !important;
    font-weight: 700 !important;
    background: #F1F5F9 !important;
    color: #475569 !important;
  }

  .igl-chip.income { background: #ECFDF5 !important; color: #059669 !important; }
  .igl-chip.expense { background: #FEF2F2 !important; color: #DC2626 !important; }
  .igl-chip.transfer { background: #EFF6FF !important; color: #2563EB !important; }
  .igl-chip.equity { background: #F5F3FF !important; color: #7C3AED !important; }

  .igl-right {
    text-align: right !important;
    flex-shrink: 0 !important;
  }

  .igl-amt {
    font-size: 14px !important;
    font-weight: 900 !important;
    letter-spacing: -0.2px !important;
    white-space: nowrap !important;
  }

  .igl-amt.income { color: #059669 !important; }
  .igl-amt.expense { color: #DC2626 !important; }
  .igl-amt.transfer { color: #2563EB !important; }
  .igl-amt.equity { color: #7C3AED !important; }

  .igl-date {
    font-size: 10.5px !important;
    font-weight: 600 !important;
    color: #64748B !important;
    margin-top: 3px !important;
  }

  .idrak-ledger-page .dataTables_info {
    font-size: 11px !important;
    text-align: center !important;
    padding: 8px 10px 4px 10px !important;
    color: #64748B !important;
  }

  .idrak-ledger-page .dataTables_paginate {
    padding: 4px 10px 12px 10px !important;
  }

  .idrak-ledger-page .dataTables_paginate ul.pagination {
    justify-content: center !important;
    flex-wrap: wrap !important;
    gap: 4px !important;
    margin: 0 !important;
  }

  .idrak-ledger-page .dataTables_paginate .page-link {
    border-radius: 10px !important;
    font-size: 12px !important;
    padding: 5px 10px !important;
  }

  /* Bottom Sheet for Ledger Entry Details + Actions */
  #igl-sheet-backdrop {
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

  #igl-sheet {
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

  .igl-sheet-handle {
    width: 40px !important;
    height: 4px !important;
    border-radius: 999px !important;
    background: #CBD5E1 !important;
    margin: 0 auto 12px auto !important;
  }

  .igl-sheet-grid {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 8px !important;
    margin: 12px 0 14px 0 !important;
  }

  .igl-sheet-cell {
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    border-radius: 14px !important;
    padding: 9px 11px !important;
  }

  .igl-sheet-cell.full {
    grid-column: 1 / 3 !important;
  }

  .igl-sheet-k {
    font-size: 9.5px !important;
    font-weight: 800 !important;
    color: #64748B !important;
    text-transform: uppercase !important;
  }

  .igl-sheet-v {
    font-size: 13px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    margin-top: 2px !important;
    word-break: break-word !important;
  }

  .igl-sheet-actions {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 8px !important;
    margin-top: 8px !important;
  }

  .igl-sheet-act {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 8px !important;
    height: 44px !important;
    border-radius: 14px !important;
    border: 1px solid #E2E8F0 !important;
    background: #FFFFFF !important;
    color: #0F172A !important;
    font-size: 12.5px !important;
    font-weight: 800 !important;
    cursor: pointer !important;
  }

  .igl-sheet-act.primary {
    background: #EFF6FF !important;
    border-color: #BFDBFE !important;
    color: #1D4ED8 !important;
  }

  .igl-sheet-act.danger {
    background: #FEF2F2 !important;
    border-color: #FECACA !important;
    color: #DC2626 !important;
  }
`;

export const GENERAL_LEDGER_MOBILE_JS = `
  try {
    var glTable = document.getElementById('generalLedger');
    if (glTable && !window.__idrakGeneralLedgerBound) {
      window.__idrakGeneralLedgerBound = true;

      var pageEl = document.querySelector('.page-content');
      if (pageEl) pageEl.classList.add('idrak-ledger-page');

      var glCard = glTable.closest ? glTable.closest('.card') : null;
      if (glCard) glCard.classList.add('idrak-ledger-table-card');

      // Hoist create/edit modal to document.body
      var glModal = document.getElementById('cerate-modal');
      if (glModal && glModal.parentNode && glModal.parentNode !== document.body) {
        document.body.appendChild(glModal);
      }

      var escG = function(s) {
        return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
      };
      var cleanG = function(el) { return el ? (el.textContent || '').replace(/\\s+/g, ' ').trim() : ''; };

      var parseAmt = function(txt) {
        var cleaned = String(txt || '').replace(/[^0-9.,-]/g, '').replace(/,/g, '');
        var v = parseFloat(cleaned);
        return isNaN(v) ? 0 : Math.abs(v);
      };

      var fmtAzn = function(n) {
        var sign = n < 0 ? '-' : '';
        var abs = Math.abs(n || 0);
        return sign + abs.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ₼';
      };

      var classifyType = function(typeText) {
        var t = String(typeText || '').toLowerCase();
        if (t.indexOf('mədaxil') !== -1 || t.indexOf('medaxil') !== -1 || t.indexOf('gəlir') !== -1 || t.indexOf('gelir') !== -1 || t.indexOf('income') !== -1) {
          return { key: 'income', label: typeText || 'Mədaxil', icon: 'fas fa-arrow-down', sign: '+' };
        }
        if (t.indexOf('transfer') !== -1) {
          return { key: 'transfer', label: typeText || 'Transfer', icon: 'fas fa-exchange-alt', sign: '' };
        }
        if (t.indexOf('təsisçi') !== -1 || t.indexOf('tesisci') !== -1 || t.indexOf('kapital') !== -1 || t.indexOf('equity') !== -1) {
          return { key: 'equity', label: typeText || 'Kapital', icon: 'fas fa-landmark', sign: '+' };
        }
        return { key: 'expense', label: typeText || 'Məxaric', icon: 'fas fa-arrow-up', sign: '-' };
      };

      // Locate filter card if present
      var filterForm = document.querySelector('.page-content form[action*="filter"], .page-content form.filter-form, .page-content #filter-form');
      var filterCard = filterForm && filterForm.closest ? filterForm.closest('.card') : null;
      if (filterCard === glCard) filterCard = null;
      if (filterCard) {
        filterCard.classList.add('igl-filter-card', 'is-collapsed');
      }

      var origAddBtn = document.getElementById('open-create-modal');
      var container = document.querySelector('.page-content > .container-fluid') || pageEl;

      // Build Native Hero + Type Pills + Toolbar
      var hero = document.createElement('div');
      hero.id = 'igl-mobile-hero';
      hero.className = 'igl-hero';
      hero.innerHTML = '<div class="igl-hero-top">'
        +   '<div>'
        +     '<div class="igl-hero-title">Gəlir / Xərc Jurnalı</div>'
        +     '<div class="igl-hero-sub" id="igl-hero-count">Əməliyyatlar yüklənir...</div>'
        +   '</div>'
        +   (origAddBtn ? '<button type="button" class="igl-add-btn" id="igl-add-btn"><i class="fas fa-plus"></i><span>Əlavə et</span></button>' : '')
        + '</div>'
        + '<div class="igl-kpis">'
        +   '<div class="igl-kpi"><div class="igl-kpi-k">Mədaxil</div><div class="igl-kpi-v inc" id="igl-kpi-inc">0.00 ₼</div></div>'
        +   '<div class="igl-kpi"><div class="igl-kpi-k">Məxaric</div><div class="igl-kpi-v exp" id="igl-kpi-exp">0.00 ₼</div></div>'
        +   '<div class="igl-kpi"><div class="igl-kpi-k">Xalis</div><div class="igl-kpi-v" id="igl-kpi-net">0.00 ₼</div></div>'
        + '</div>';

      var pills = document.createElement('div');
      pills.className = 'igl-type-pills';
      pills.innerHTML = '<button type="button" class="igl-type-pill is-active" data-filter="all">Hamısı</button>'
        + '<button type="button" class="igl-type-pill" data-filter="income">Mədaxil</button>'
        + '<button type="button" class="igl-type-pill" data-filter="expense">Məxaric</button>'
        + '<button type="button" class="igl-type-pill" data-filter="transfer">Transfer</button>';

      var toolbar = document.createElement('div');
      toolbar.className = 'igl-toolbar';
      toolbar.innerHTML = '<div class="igl-search-box">'
        +   '<i class="fas fa-search" style="color:#94A3B8;font-size:13px;"></i>'
        +   '<input type="text" id="igl-search-input" placeholder="Açıqlama, tarix, məbləğ axtar..." />'
        + '</div>'
        + (filterCard ? '<button type="button" class="igl-filter-btn" id="igl-filter-toggle"><i class="fas fa-sliders-h"></i><span>Filtrlər</span></button>' : '');

      if (container) {
        var anchor = filterCard || (glCard && glCard.closest('.row')) || container.firstChild;
        if (anchor && anchor.parentNode) {
          anchor.parentNode.insertBefore(hero, anchor);
          anchor.parentNode.insertBefore(pills, anchor);
          anchor.parentNode.insertBefore(toolbar, anchor);
        }
      }

      var addBtn = document.getElementById('igl-add-btn');
      if (addBtn && origAddBtn) {
        addBtn.addEventListener('click', function() {
          if (window.jQuery) window.jQuery(origAddBtn).trigger('click');
          else origAddBtn.click();
        });
      }

      var filterToggle = document.getElementById('igl-filter-toggle');
      if (filterToggle && filterCard) {
        filterToggle.addEventListener('click', function() {
          var collapsed = filterCard.classList.toggle('is-collapsed');
          filterToggle.classList.toggle('is-open', !collapsed);
        });
      }

      var activeTypeFilter = 'all';
      var activeSearch = '';

      var pillBtns = pills.querySelectorAll('.igl-type-pill');
      for (var pi = 0; pi < pillBtns.length; pi++) {
        pillBtns[pi].addEventListener('click', function() {
          for (var pj = 0; pj < pillBtns.length; pj++) pillBtns[pj].classList.remove('is-active');
          this.classList.add('is-active');
          activeTypeFilter = this.getAttribute('data-filter') || 'all';
          applyCardFilters();
        });
      }

      var searchInput = document.getElementById('igl-search-input');
      var searchTimer = null;
      if (searchInput) {
        searchInput.addEventListener('input', function() {
          activeSearch = (searchInput.value || '').trim().toLowerCase();
          applyCardFilters();
          clearTimeout(searchTimer);
          searchTimer = setTimeout(function() {
            if (window.jQuery && window.jQuery.fn && window.jQuery.fn.DataTable && window.jQuery.fn.DataTable.isDataTable(glTable)) {
              try {
                window.jQuery(glTable).DataTable().search((searchInput.value || '').trim()).draw();
              } catch (se) {}
            }
          }, 320);
        });
      }

      var parentBox = glTable.closest('.table-responsive') || glTable.parentNode;
      var cardsWrap = document.createElement('div');
      cardsWrap.id = 'idrak-ledger-cards-list';
      cardsWrap.className = 'igl-cards-list';
      if (parentBox && parentBox.parentNode) {
        parentBox.parentNode.insertBefore(cardsWrap, parentBox);
      }

      var openLedgerSheet = function(item) {
        var old = document.getElementById('igl-sheet-backdrop');
        if (old && old.parentNode) old.parentNode.removeChild(old);

        var bd = document.createElement('div');
        bd.id = 'igl-sheet-backdrop';
        bd.innerHTML = '<div id="igl-sheet">'
          + '<div class="igl-sheet-handle"></div>'
          + '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">'
          +   '<div style="flex:1;min-width:0;">'
          +     '<div style="font-size:16px;font-weight:900;color:#0F172A;line-height:1.25;">' + escG(item.desc || 'Maliyyə əməliyyatı') + '</div>'
          +     '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">'
          +       '<span class="igl-chip ' + escG(item.kind.key) + '">' + escG(item.kind.label) + '</span>'
          +       (item.date ? '<span class="igl-chip"><i class="far fa-calendar-alt"></i>' + escG(item.date) + '</span>' : '')
          +     '</div>'
          +   '</div>'
          +   '<button type="button" id="igl-sheet-close" style="width:32px;height:32px;border-radius:16px;border:none;background:#F1F5F9;color:#475569;font-size:18px;font-weight:700;">×</button>'
          + '</div>'
          + '<div class="igl-sheet-grid">'
          +   '<div class="igl-sheet-cell"><div class="igl-sheet-k">Məbləğ</div><div class="igl-sheet-v" style="color:' + (item.kind.key === 'income' ? '#059669' : (item.kind.key === 'expense' ? '#DC2626' : '#2563EB')) + ';">' + escG(item.kind.sign + item.amountText) + '</div></div>'
          +   '<div class="igl-sheet-cell"><div class="igl-sheet-k">Tarix</div><div class="igl-sheet-v">' + escG(item.date || '-') + '</div></div>'
          +   (item.warehouse && item.warehouse !== '-' ? '<div class="igl-sheet-cell full"><div class="igl-sheet-k">Anbar məhsulu</div><div class="igl-sheet-v">' + escG(item.warehouse) + '</div></div>' : '')
          +   '<div class="igl-sheet-cell full"><div class="igl-sheet-k">Açıqlama</div><div class="igl-sheet-v">' + escG(item.desc || '-') + '</div></div>'
          + '</div>'
          + '<div id="igl-sheet-actions" class="igl-sheet-actions"></div>'
          + '</div>';
        document.body.appendChild(bd);

        var closeSheet = function() {
          if (bd && bd.parentNode) bd.parentNode.removeChild(bd);
        };
        bd.addEventListener('click', function(ev) {
          if (ev.target === bd || (ev.target && ev.target.id === 'igl-sheet-close')) closeSheet();
        });

        var actWrap = document.getElementById('igl-sheet-actions');
        var rawBtns = item.actionCol ? item.actionCol.querySelectorAll('a, button') : [];
        if (actWrap) {
          for (var bi = 0; bi < rawBtns.length; bi++) {
            (function(origBtn) {
              var cls = origBtn.className || '';
              var ico = origBtn.querySelector('i') ? origBtn.querySelector('i').className : 'fas fa-bolt';
              var lbl = (origBtn.getAttribute('data-title') || origBtn.getAttribute('data-bs-original-title') || origBtn.getAttribute('title') || cleanG(origBtn) || '').trim();
              if (!lbl) {
                if (ico.indexOf('fa-trash') !== -1 || cls.indexOf('delete') !== -1) lbl = 'Sil';
                else if (ico.indexOf('fa-pen') !== -1 || ico.indexOf('fa-edit') !== -1 || cls.indexOf('edit') !== -1) lbl = 'Düzəliş et';
                else if (ico.indexOf('fa-eye') !== -1) lbl = 'Bax';
                else if (ico.indexOf('fa-print') !== -1) lbl = 'Çap et';
                else lbl = 'Əməliyyat';
              }
              var isDanger = cls.indexOf('danger') !== -1 || ico.indexOf('fa-trash') !== -1;
              var isPrimary = cls.indexOf('primary') !== -1 || cls.indexOf('info') !== -1 || cls.indexOf('edit') !== -1;
              var btn = document.createElement('button');
              btn.type = 'button';
              btn.className = 'igl-sheet-act' + (isDanger ? ' danger' : (isPrimary ? ' primary' : ''));
              btn.innerHTML = '<i class="' + escG(ico) + '"></i><span>' + escG(lbl) + '</span>';
              btn.addEventListener('click', function(ev) {
                ev.preventDefault();
                ev.stopPropagation();
                closeSheet();
                setTimeout(function() {
                  var href = origBtn.getAttribute('href') || '';
                  var isPlain = origBtn.tagName === 'A' && href && href !== '#' && href.indexOf('javascript:') !== 0 && !origBtn.classList.contains('edit') && !origBtn.classList.contains('delete-item');
                  if (isPlain) { origBtn.click(); return; }
                  if (window.jQuery) window.jQuery(origBtn).trigger('click');
                  else origBtn.click();
                }, 60);
              });
              actWrap.appendChild(btn);
            })(rawBtns[bi]);
          }
        }
      };

      var applyCardFilters = function() {
        var cards = cardsWrap.querySelectorAll('.igl-card');
        var shown = 0;
        for (var ci = 0; ci < cards.length; ci++) {
          var cType = cards[ci].getAttribute('data-type') || '';
          var cTxt = (cards[ci].textContent || '').toLowerCase();
          var matchType = activeTypeFilter === 'all' || cType === activeTypeFilter;
          var matchSearch = !activeSearch || cTxt.indexOf(activeSearch) !== -1;
          var ok = matchType && matchSearch;
          cards[ci].style.display = ok ? '' : 'none';
          if (ok) shown++;
        }
        var cntEl = document.getElementById('igl-hero-count');
        if (cntEl) cntEl.textContent = shown + ' əməliyyat göstərilir';
      };

      var renderLedgerCards = function() {
        var tbody = glTable.querySelector('tbody');
        if (!tbody) return;
        var ths = glTable.querySelectorAll('thead > tr > th');
        var headers = [];
        for (var h = 0; h < ths.length; h++) {
          headers.push({ txt: cleanG(ths[h]).toLowerCase(), cls: (ths[h].className || '').toLowerCase() });
        }

        var rows = [];
        for (var r = 0; r < tbody.children.length; r++) {
          var tr = tbody.children[r];
          if (tr.tagName === 'TR' && !tr.classList.contains('child')) rows.push(tr);
        }

        cardsWrap.innerHTML = '';
        if (!rows.length || tbody.querySelector('.dataTables_empty')) {
          cardsWrap.innerHTML = '<div style="text-align:center;padding:28px 14px;color:#64748B;font-size:13px;font-weight:700;background:#FFFFFF;border-radius:16px;">Əməliyyat tapılmadı</div>';
          var incEl0 = document.getElementById('igl-kpi-inc');
          var expEl0 = document.getElementById('igl-kpi-exp');
          var netEl0 = document.getElementById('igl-kpi-net');
          var cntEl0 = document.getElementById('igl-hero-count');
          if (incEl0) incEl0.textContent = '0.00 ₼';
          if (expEl0) expEl0.textContent = '0.00 ₼';
          if (netEl0) netEl0.textContent = '0.00 ₼';
          if (cntEl0) cntEl0.textContent = '0 əməliyyat';
          return;
        }

        var totalInc = 0;
        var totalExp = 0;

        for (var i = 0; i < rows.length; i++) {
          (function(row) {
            var tds = [];
            for (var c = 0; c < row.children.length; c++) {
              if (row.children[c].tagName === 'TD') tds.push(row.children[c]);
            }
            if (tds.length < 3) return;

            var findCol = function(matchers, fallbackIdx) {
              for (var hi = 0; hi < headers.length && hi < tds.length; hi++) {
                for (var mi = 0; mi < matchers.length; mi++) {
                  if (headers[hi].cls.indexOf(matchers[mi]) !== -1 || headers[hi].txt.indexOf(matchers[mi]) !== -1) {
                    return tds[hi];
                  }
                }
              }
              return typeof fallbackIdx === 'number' && tds[fallbackIdx] ? tds[fallbackIdx] : null;
            };

            var hasCb = tds[0] && (tds[0].classList.contains('col-checkbox') || !!tds[0].querySelector('input[type="checkbox"]'));
            var off = hasCb ? 1 : 0;

            var dateText = cleanG(findCol(['col-date', 'tarix'], off));
            var descText = cleanG(findCol(['col-description', 'açıqlama', 'qeyd', 'təsvir'], off + 1)) || 'Əməliyyat';
            var typeText = cleanG(findCol(['col-type', 'növ'], off + 2));
            var amountText = cleanG(findCol(['col-amount', 'məbləğ'], off + 3)) || '0.00 AZN';
            var warehouseText = cleanG(findCol(['warehouse', 'anbar'], off + 4));
            var actionCol = null;
            for (var ai = 0; ai < tds.length; ai++) {
              if (tds[ai].classList.contains('actions-column')) { actionCol = tds[ai]; break; }
            }
            if (!actionCol) actionCol = tds[tds.length - 1];

            var kind = classifyType(typeText);
            var numVal = parseAmt(amountText);
            if (kind.key === 'income' || kind.key === 'equity') totalInc += numVal;
            else if (kind.key === 'expense') totalExp += numVal;

            var card = document.createElement('div');
            card.className = 'igl-card';
            card.setAttribute('data-type', kind.key);
            card.innerHTML = '<div class="igl-ico ' + escG(kind.key) + '"><i class="' + escG(kind.icon) + '"></i></div>'
              + '<div class="igl-mid">'
              +   '<div class="igl-desc">' + escG(descText) + '</div>'
              +   '<div class="igl-meta">'
              +     '<span class="igl-chip ' + escG(kind.key) + '">' + escG(kind.label) + '</span>'
              +     (warehouseText && warehouseText !== '-' ? '<span class="igl-chip"><i class="fas fa-box"></i>' + escG(warehouseText) + '</span>' : '')
              +   '</div>'
              + '</div>'
              + '<div class="igl-right">'
              +   '<div class="igl-amt ' + escG(kind.key) + '">' + escG(kind.sign + amountText) + '</div>'
              +   '<div class="igl-date">' + escG(dateText) + '</div>'
              + '</div>';

            card.addEventListener('click', function() {
              openLedgerSheet({
                date: dateText,
                desc: descText,
                kind: kind,
                amountText: amountText,
                warehouse: warehouseText,
                actionCol: actionCol
              });
            });
            cardsWrap.appendChild(card);
          })(rows[i]);
        }

        var incEl = document.getElementById('igl-kpi-inc');
        var expEl = document.getElementById('igl-kpi-exp');
        var netEl = document.getElementById('igl-kpi-net');
        if (incEl) incEl.textContent = '+' + fmtAzn(totalInc);
        if (expEl) expEl.textContent = '-' + fmtAzn(totalExp);
        if (netEl) netEl.textContent = fmtAzn(totalInc - totalExp);

        applyCardFilters();
      };

      renderLedgerCards();
      var tb = glTable.querySelector('tbody');
      if (tb && typeof MutationObserver !== 'undefined') {
        var glObs = new MutationObserver(function() { renderLedgerCards(); });
        glObs.observe(tb, { childList: true, subtree: true });
      }
      if (window.jQuery) {
        window.jQuery(glTable).on('draw.dt', function() { renderLedgerCards(); });
      }
    }
  } catch (gle) {}
`;
