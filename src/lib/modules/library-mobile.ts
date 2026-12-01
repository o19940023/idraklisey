/**
 * Kitabxana — 2026–2027 Flagship Mobile Module (ALL 4 Pages + Subpages + ALL Modals)
 *  1) /panel/academic/library/books             (Kitablar + Create/Edit Modal)
 *  2) /panel/academic/library/loans             (İcarələr / Mənim Kitablarım + Create/Return Modals)
 *  3) /panel/academic/library/book-reservations (Rezervasiyalar + Create Page + Approve Modal)
 *  4) /panel/academic/library/categories        (Kateqoriyalar + Create/Edit Modal)
 *
 * 100% Mobile-Only — Supports ALL Roles (Student, Parent, Teacher, Librarian, Admin)
 * Follows MOBILE_DESIGN_STANDARDS.md:
 *  - Dedicated non-.card Deep Midnight Navy curved header (#081028 -> #10204A)
 *  - Permission-safe sub-page tabs (reads real #side-menu links only)
 *  - Live DataTable -> 2026 elevated native mobile cards with real proxied action buttons
 */

export const LIBRARY_MOBILE_CSS = `
  /* =========================================================
     KİTABXANA (4 SƏHİFƏ + MODALLAR) — 2026–2027 MOBILE DESIGN
     ========================================================= */
  body.idrak-library-mobile {
    background: #F4F7FC !important;
    overflow-x: hidden !important;
  }

  body.idrak-library-mobile .page-content {
    padding: 0 12px 104px 12px !important;
    margin-top: 0 !important;
    background: #F4F7FC !important;
  }

  body.idrak-library-mobile .page-content > .container-fluid {
    padding: 0 !important;
  }

  /* Hide web page-title-box (replaced by #idrak-lib-dark-header) */
  body.idrak-library-mobile .page-title-box {
    display: none !important;
  }

  /* 1. DEDICATED SEAMLESS DEEP MIDNIGHT NAVY CURVED HEADER (Never overridden by .card!) */
  #idrak-lib-dark-header {
    background: linear-gradient(180deg, #081028 0%, #0C1838 62%, #10204A 100%) !important;
    background-color: #081028 !important;
    margin: 0 -12px 12px -12px !important;
    padding: 4px 14px 18px 14px !important;
    border-bottom-left-radius: 26px !important;
    border-bottom-right-radius: 26px !important;
    box-shadow: 0 12px 28px rgba(8, 16, 40, 0.24) !important;
    color: #FFFFFF !important;
  }

  .idrak-lib-top-row {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
    margin-bottom: 10px !important;
  }

  .idrak-lib-count-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    background: rgba(255, 255, 255, 0.08) !important;
    border: 1px solid rgba(255, 255, 255, 0.14) !important;
    color: #E2E8F0 !important;
    border-radius: 999px !important;
    padding: 5px 11px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
  }

  .idrak-lib-cta-btn {
    background: linear-gradient(135deg, #2563EB 0%, #3B82F6 100%) !important;
    border: 1px solid rgba(147, 197, 253, 0.5) !important;
    color: #FFFFFF !important;
    border-radius: 12px !important;
    padding: 7px 13px !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    box-shadow: 0 6px 16px rgba(37, 99, 235, 0.42) !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    text-decoration: none !important;
    cursor: pointer !important;
  }

  .idrak-lib-cta-btn:active {
    transform: scale(0.96) !important;
  }

  .idrak-lib-toolbar {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
  }

  .idrak-lib-search-wrap {
    flex: 1 !important;
    position: relative !important;
    display: flex !important;
    align-items: center !important;
  }

  .idrak-lib-search-wrap i {
    position: absolute !important;
    left: 12px !important;
    color: rgba(148, 163, 184, 0.9) !important;
    font-size: 13px !important;
    pointer-events: none !important;
  }

  .idrak-lib-search-input {
    width: 100% !important;
    height: 38px !important;
    padding: 0 12px 0 34px !important;
    border-radius: 13px !important;
    border: 1px solid rgba(255, 255, 255, 0.14) !important;
    background: rgba(255, 255, 255, 0.09) !important;
    color: #FFFFFF !important;
    font-size: 13px !important;
    font-weight: 500 !important;
    outline: none !important;
  }

  .idrak-lib-search-input::placeholder {
    color: rgba(148, 163, 184, 0.85) !important;
  }

  .idrak-lib-filter-btn {
    height: 38px !important;
    padding: 0 12px !important;
    border-radius: 13px !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    background: rgba(255, 255, 255, 0.09) !important;
    color: #E2E8F0 !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    cursor: pointer !important;
    flex-shrink: 0 !important;
  }

  .idrak-lib-filter-btn.active {
    background: #2563EB !important;
    border-color: #60A5FA !important;
    color: #FFFFFF !important;
  }

  /* 2. PERMISSION-SAFE LIBRARY SUB-NAV PILLS */
  .idrak-lib-tabs {
    display: flex !important;
    gap: 7px !important;
    overflow-x: auto !important;
    -webkit-overflow-scrolling: touch !important;
    padding: 2px 0 10px 0 !important;
    scrollbar-width: none !important;
  }

  .idrak-lib-tabs::-webkit-scrollbar {
    display: none !important;
  }

  .idrak-lib-tab {
    flex: 0 0 auto !important;
    border-radius: 999px !important;
    padding: 7px 14px !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.08) !important;
    color: #475569 !important;
    box-shadow: 0 2px 6px rgba(15, 23, 42, 0.03) !important;
    text-decoration: none !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    white-space: nowrap !important;
  }

  .idrak-lib-tab.active {
    background: linear-gradient(135deg, #2563EB 0%, #3B82F6 100%) !important;
    border-color: transparent !important;
    color: #FFFFFF !important;
    box-shadow: 0 6px 16px rgba(37, 99, 235, 0.34) !important;
  }

  /* Collapse BOTH .filter-area (Books/Loans/Categories) AND Reservations Filter Card behind Filtr button */
  body.idrak-library-mobile .filter-area,
  body.idrak-library-mobile .card:has(#reservations-filter-form) {
    display: none !important;
    border-radius: 18px !important;
    border: 1px solid rgba(15, 23, 42, 0.07) !important;
    margin-bottom: 12px !important;
  }

  body.idrak-library-mobile.lib-filters-open .filter-area,
  body.idrak-library-mobile.lib-filters-open .card:has(#reservations-filter-form) {
    display: block !important;
  }

  /* Hide raw desktop DataTable chrome when native cards are active */
  body.idrak-library-mobile.lib-cards-active .dataTables_wrapper .dataTables_filter,
  body.idrak-library-mobile.lib-cards-active .dataTables_wrapper .dataTables_length,
  body.idrak-library-mobile.lib-cards-active .dataTables_wrapper .dt-buttons,
  body.idrak-library-mobile.lib-cards-active .dataTables_wrapper .dataTables_scroll,
  body.idrak-library-mobile.lib-cards-active .dataTables_wrapper table.dataTable,
  body.idrak-library-mobile.lib-cards-active .dataTables_wrapper .table-responsive {
    display: none !important;
  }

  body.idrak-library-mobile.lib-cards-active .card:has(.dataTables_wrapper) {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
  }

  body.idrak-library-mobile.lib-cards-active .card:has(.dataTables_wrapper) > .card-body {
    padding: 0 !important;
  }

  /* 3. 2026–2027 ELEVATED LIBRARY CARDS */
  #idrak-lib-cards {
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
    margin-bottom: 12px !important;
  }

  .idrak-lib-card {
    background: #FFFFFF !important;
    border-radius: 18px !important;
    border: 1px solid rgba(15, 23, 42, 0.055) !important;
    padding: 13px 14px 13px 16px !important;
    box-shadow: 0 4px 16px rgba(15, 23, 42, 0.045) !important;
    position: relative !important;
    overflow: hidden !important;
  }

  .idrak-lib-card-accent {
    position: absolute !important;
    left: 0 !important;
    top: 10px !important;
    bottom: 10px !important;
    width: 4px !important;
    border-radius: 0 4px 4px 0 !important;
  }

  .idrak-lib-card-head {
    display: flex !important;
    align-items: flex-start !important;
    justify-content: space-between !important;
    gap: 10px !important;
    margin-bottom: 8px !important;
  }

  .idrak-lib-card-left {
    display: flex !important;
    align-items: center !important;
    gap: 10px !important;
    min-width: 0 !important;
    flex: 1 !important;
  }

  .idrak-lib-ico-box {
    width: 40px !important;
    height: 40px !important;
    border-radius: 12px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 16px !important;
    flex-shrink: 0 !important;
  }

  .idrak-lib-title {
    font-size: 14.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.25 !important;
  }

  .idrak-lib-sub {
    font-size: 11.5px !important;
    font-weight: 600 !important;
    color: #64748B !important;
    margin-top: 2px !important;
  }

  .idrak-lib-meta-grid {
    display: flex !important;
    flex-wrap: wrap !important;
    gap: 6px !important;
    margin-bottom: 8px !important;
  }

  .idrak-lib-meta-chip {
    background: #F8FAFC !important;
    border: 1px solid #E2E8F0 !important;
    color: #334155 !important;
    font-size: 11px !important;
    font-weight: 600 !important;
    padding: 3px 9px !important;
    border-radius: 8px !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 4px !important;
  }

  .idrak-lib-actions {
    display: flex !important;
    flex-wrap: wrap !important;
    gap: 6px !important;
    padding-top: 9px !important;
    border-top: 1px solid #F1F5F9 !important;
  }

  .idrak-lib-action-btn {
    border-radius: 10px !important;
    padding: 6px 11px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    border: 1px solid #E2E8F0 !important;
    background: #F8FAFC !important;
    color: #0F172A !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    cursor: pointer !important;
  }

  .idrak-lib-action-btn.is-primary {
    background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%) !important;
    border-color: transparent !important;
    color: #FFFFFF !important;
  }

  .idrak-lib-action-btn.is-success {
    background: rgba(16, 185, 129, 0.14) !important;
    border-color: rgba(16, 185, 129, 0.35) !important;
    color: #047857 !important;
  }

  .idrak-lib-action-btn.is-danger {
    background: rgba(239, 68, 68, 0.1) !important;
    border-color: rgba(239, 68, 68, 0.25) !important;
    color: #DC2626 !important;
  }

  .idrak-lib-empty {
    background: #FFFFFF !important;
    border-radius: 18px !important;
    padding: 32px 18px !important;
    text-align: center !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
  }

  /* Clean Pagination Bar */
  body.idrak-library-mobile .dataTables_paginate {
    display: flex !important;
    justify-content: center !important;
    margin-top: 6px !important;
  }

  body.idrak-library-mobile .dataTables_info {
    text-align: center !important;
    font-size: 11px !important;
    color: #64748B !important;
    margin-bottom: 6px !important;
  }

  /* 4. RESERVATION CREATE PAGE & ALL LIBRARY MODALS -> 2026 DARK-HEADER BOTTOM SHEETS */
  body.idrak-library-mobile .modal {
    z-index: 100060 !important;
  }

  body.idrak-library-mobile .modal .modal-dialog {
    margin: 0 !important;
    max-width: 100vw !important;
    width: 100vw !important;
    position: fixed !important;
    bottom: 0 !important;
    left: 0 !important;
    right: 0 !important;
    z-index: 100061 !important;
  }

  body.idrak-library-mobile .modal .modal-content {
    border-radius: 26px 26px 0 0 !important;
    border: none !important;
    max-height: 92vh !important;
    display: flex !important;
    flex-direction: column !important;
    overflow: hidden !important;
    box-shadow: 0 -16px 48px rgba(8, 16, 40, 0.35) !important;
  }

  body.idrak-library-mobile .modal .modal-header {
    background: linear-gradient(135deg, #081028 0%, #10204A 100%) !important;
    color: #FFFFFF !important;
    padding: 15px 18px !important;
    border-bottom: none !important;
    flex-shrink: 0 !important;
  }

  body.idrak-library-mobile .modal .modal-header .modal-title {
    color: #FFFFFF !important;
    font-size: 15.5px !important;
    font-weight: 800 !important;
  }

  body.idrak-library-mobile .modal .modal-header .btn-close {
    filter: invert(1) grayscale(100%) brightness(200%) !important;
  }

  body.idrak-library-mobile .modal .modal-body,
  body.idrak-library-mobile #cerate-modal #form-wrap {
    flex: 1 1 auto !important;
    overflow-y: auto !important;
    -webkit-overflow-scrolling: touch !important;
    padding: 14px 16px calc(100px + env(safe-area-inset-bottom, 0px)) 16px !important;
  }

  body.idrak-library-mobile .modal .modal-footer {
    flex-shrink: 0 !important;
    padding: 12px 16px calc(92px + env(safe-area-inset-bottom, 0px)) 16px !important;
    display: flex !important;
    gap: 8px !important;
    background: #FFFFFF !important;
    border-top: 1px solid #E2E8F0 !important;
  }

  body.idrak-library-mobile .modal .modal-footer .btn {
    flex: 1 1 0 !important;
    height: 42px !important;
    border-radius: 12px !important;
    font-size: 13px !important;
    font-weight: 800 !important;
  }

  body.idrak-library-mobile .form-control,
  body.idrak-library-mobile .form-select {
    border-radius: 12px !important;
    border-color: #E2E8F0 !important;
    font-size: 13.5px !important;
  }
`;

export const LIBRARY_MOBILE_JS = `
  (function() {
    try {
      var path = window.location.pathname || '';
      if (path.indexOf('/academic/library') === -1) return;

      document.body.classList.add('idrak-library-mobile');

      // Hoist all modals to document.body so they are never clipped by transformed/hidden containers
      var libModals = document.querySelectorAll('.modal');
      for (var lmi = 0; lmi < libModals.length; lmi++) {
        if (libModals[lmi].parentNode && libModals[lmi].parentNode !== document.body) {
          document.body.appendChild(libModals[lmi]);
        }
      }

      var isBooks = path.indexOf('/library/books') !== -1;
      var isLoans = path.indexOf('/library/loans') !== -1;
      var isReservations = path.indexOf('/library/book-reservations') !== -1;
      var isReservationCreate = path.indexOf('/book-reservations/create') !== -1;
      var isCategories = path.indexOf('/library/categories') !== -1;

      var pageTitle = isBooks ? 'Kitablar'
        : isLoans ? 'İcarələr'
        : isReservationCreate ? 'Yeni Rezervasiya'
        : isReservations ? 'Rezervasiyalar'
        : isCategories ? 'Kateqoriyalar' : 'Kitabxana';

      var accentCol = isBooks ? '#2563EB'
        : isLoans ? '#10B981'
        : isReservations ? '#F59E0B'
        : '#8B5CF6';

      var icoClass = isBooks ? 'fas fa-book'
        : isLoans ? 'fas fa-book-reader'
        : isReservations ? 'fas fa-bookmark'
        : 'fas fa-layer-group';

      var container = document.querySelector('.page-content > .container-fluid');
      if (!container) return;

      // 1. Build Dedicated Seamless Dark Navy Curved Header
      if (!document.getElementById('idrak-lib-dark-header')) {
        var createBtn = document.getElementById('open-create-modal');
        var createLink = document.querySelector('a[href*="/book-reservations/create"]');
        var hasFilterForm = !!document.querySelector('.filter-area') || !!document.getElementById('reservations-filter-form');

        var ctaHtml = '';
        if (createBtn) {
          ctaHtml = '<button type="button" id="idrak-lib-proxy-create" class="idrak-lib-cta-btn"><i class="fas fa-plus"></i> Əlavə et</button>';
        } else if (createLink && !isReservationCreate) {
          ctaHtml = '<a href="' + createLink.getAttribute('href') + '" class="idrak-lib-cta-btn"><i class="fas fa-plus"></i> Yeni Rezerv</a>';
        }

        var headerEl = document.createElement('div');
        headerEl.id = 'idrak-lib-dark-header';
        headerEl.innerHTML =
          '<div class="idrak-lib-top-row">'
          + '<span class="idrak-lib-count-pill"><i class="' + icoClass + '" style="color:#60A5FA;"></i> <span id="idrak-lib-count-txt">' + pageTitle + '</span></span>'
          + ctaHtml
          + '</div>'
          + (!isReservationCreate
            ? '<div class="idrak-lib-toolbar">'
              + '<div class="idrak-lib-search-wrap">'
              + '<i class="fas fa-search"></i>'
              + '<input type="search" id="idrak-lib-live-search" class="idrak-lib-search-input" placeholder="Kitab, müəllif və ya məlumat axtar..." />'
              + '</div>'
              + (hasFilterForm ? '<button type="button" id="idrak-lib-filter-btn" class="idrak-lib-filter-btn"><i class="fas fa-sliders-h"></i> Filtr</button>' : '')
              + '</div>'
            : '');

        // Permission-safe sub-navigation pills (ONLY links actually present in user's #side-menu!)
        var tabDefs = [
          { match: '/library/books', label: 'Kitablar', icon: 'fas fa-book', active: isBooks },
          { match: '/library/loans', label: 'İcarələr', icon: 'fas fa-book-reader', active: isLoans },
          { match: '/library/book-reservations', label: 'Rezervlər', icon: 'fas fa-bookmark', active: isReservations },
          { match: '/library/categories', label: 'Kateqoriyalar', icon: 'fas fa-layer-group', active: isCategories }
        ];
        var sideLinks = document.querySelectorAll('#side-menu a[href*="/academic/library/"]');
        var allowedTabs = [];
        for (var t = 0; t < tabDefs.length; t++) {
          for (var sl = 0; sl < sideLinks.length; sl++) {
            var href = sideLinks[sl].getAttribute('href') || '';
            if (href.indexOf(tabDefs[t].match) !== -1) {
              allowedTabs.push({ url: href, label: tabDefs[t].label, icon: tabDefs[t].icon, active: tabDefs[t].active });
              break;
            }
          }
        }

        if (allowedTabs.length > 1) {
          var tabsEl = document.createElement('div');
          tabsEl.className = 'idrak-lib-tabs';
          var tHtml = '';
          for (var ai = 0; ai < allowedTabs.length; ai++) {
            tHtml += '<a href="' + allowedTabs[ai].url + '" class="idrak-lib-tab ' + (allowedTabs[ai].active ? 'active' : '') + '">'
              + '<i class="' + allowedTabs[ai].icon + '"></i> ' + allowedTabs[ai].label + '</a>';
          }
          tabsEl.innerHTML = tHtml;
          container.insertBefore(tabsEl, container.firstChild);
        }

        container.insertBefore(headerEl, container.firstChild);

        var proxyCreate = document.getElementById('idrak-lib-proxy-create');
        if (proxyCreate && createBtn) {
          proxyCreate.addEventListener('click', function(ev) {
            ev.preventDefault();
            ev.stopPropagation();
            if (window.jQuery) window.jQuery(createBtn).trigger('click');
            else createBtn.click();
          });
        }

        var filterBtn = document.getElementById('idrak-lib-filter-btn');
        if (filterBtn) {
          filterBtn.addEventListener('click', function() {
            var open = document.body.classList.toggle('lib-filters-open');
            filterBtn.classList.toggle('active', open);
          });
        }

        var searchInput = document.getElementById('idrak-lib-live-search');
        var searchTimer = null;
        if (searchInput) {
          searchInput.addEventListener('input', function() {
            var val = searchInput.value || '';
            clearTimeout(searchTimer);
            searchTimer = setTimeout(function() {
              var dtInput = document.querySelector('.dataTables_filter input[type="search"], .dataTables_filter input');
              if (dtInput) {
                dtInput.value = val;
                if (window.jQuery) {
                  window.jQuery(dtInput).trigger('keyup').trigger('input');
                } else {
                  dtInput.dispatchEvent(new Event('input', { bubbles: true }));
                }
              }
            }, 320);
          });
        }
      }

      if (isReservationCreate) return;

      // 2. Live DataTable -> 2026 Native Mobile Cards Renderer
      var esc = function(s) {
        return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      };

      var rebuildTimer = null;
      var renderLibraryCards = function() {
        var wrapper = document.querySelector('.dataTables_wrapper');
        var bodyTable = (wrapper && wrapper.querySelector('.dataTables_scrollBody table'))
          || (wrapper && wrapper.querySelector('table.dataTable:has(tbody tr)'))
          || document.querySelector('table.dataTable');
        if (!bodyTable) return;
        if (!wrapper) wrapper = bodyTable.parentElement;
        if (!wrapper) return;

        document.body.classList.add('lib-cards-active');

        var cardsRoot = document.getElementById('idrak-lib-cards');
        if (!cardsRoot) {
          cardsRoot = document.createElement('div');
          cardsRoot.id = 'idrak-lib-cards';
          wrapper.insertBefore(cardsRoot, wrapper.firstChild);
        }

        var headTable = wrapper.querySelector('.dataTables_scrollHead table') || bodyTable;
        var ths = [];
        headTable.querySelectorAll('thead th').forEach(function(th) {
          ths.push((th.textContent || '').replace(/\\s+/g, ' ').trim());
        });

        var rows = bodyTable.querySelectorAll('tbody tr');
        var validRows = [];
        rows.forEach(function(tr) {
          if (tr.querySelector('.dataTables_empty')) return;
          if (tr.querySelectorAll('td').length < 2) return;
          validRows.push(tr);
        });

        var countEl = document.getElementById('idrak-lib-count-txt');
        if (countEl) {
          var infoEl = wrapper.querySelector('.dataTables_info');
          var infoTxt = infoEl ? (infoEl.textContent || '') : '';
          var totMatch = infoTxt.match(/(\\d+)\\s*Nəticədən/i) || infoTxt.match(/of\\s+(\\d+)/i);
          var displayTotal = totMatch ? totMatch[1] : String(validRows.length);
          countEl.textContent = pageTitle + ' • ' + displayTotal + ' nəticə';
        }

        if (validRows.length === 0) {
          cardsRoot.innerHTML =
            '<div class="idrak-lib-empty">'
            + '<div style="font-size:28px;color:#94A3B8;margin-bottom:8px;"><i class="' + icoClass + '"></i></div>'
            + '<div style="font-size:14.5px;font-weight:800;color:#0F172A;">Məlumat tapılmadı</div>'
            + '<div style="font-size:12px;color:#64748B;margin-top:3px;">Axtarış sözünü dəyişin və ya yeni qeyd əlavə edin</div>'
            + '</div>';
          return;
        }

        var html = '';
        var actionMap = [];

        validRows.forEach(function(tr, rIdx) {
          var tds = tr.querySelectorAll('td');
          var title = '';
          var subtitle = '';
          var statusBadgeHtml = '';
          var metaChips = [];
          var rowActions = [];

          tds.forEach(function(td, cIdx) {
            var hName = (ths[cIdx] || '').toLowerCase();
            var txt = (td.textContent || '').replace(/\\s+/g, ' ').trim();
            var btns = td.querySelectorAll('a.btn, button.btn, button[onclick], a[onclick], .edit, .delete, .basedelete, .delete-item, .btn-return, .btn-approve, .btn-reject, button[type="submit"]');

            if (btns.length > 0 || hName.indexOf('əməliyyat') !== -1 || hName.indexOf('action') !== -1) {
              btns.forEach(function(b) {
                var bTxt = (b.textContent || '').replace(/\\s+/g, ' ').trim()
                  || b.getAttribute('data-bs-original-title')
                  || b.getAttribute('data-original-title')
                  || b.getAttribute('title')
                  || '';
                var bCls = (b.className || '').toLowerCase();
                var iconEl = b.querySelector('i');
                var iconHtml = iconEl ? iconEl.outerHTML : '';
                if (!bTxt && (bCls.indexOf('edit') !== -1 || (iconEl && iconEl.className.indexOf('fa-pen') !== -1) || (iconEl && iconEl.className.indexOf('fa-edit') !== -1))) bTxt = 'Redaktə';
                if (!bTxt && (bCls.indexOf('delete') !== -1 || bCls.indexOf('danger') !== -1 || (iconEl && iconEl.className.indexOf('fa-trash') !== -1))) bTxt = 'Sil';
                if (!bTxt && (bCls.indexOf('return') !== -1 || (iconEl && iconEl.className.indexOf('fa-undo') !== -1))) bTxt = 'Qaytar';
                if (!bTxt && (bCls.indexOf('approve') !== -1 || (iconEl && iconEl.className.indexOf('fa-check') !== -1))) bTxt = 'Təsdiqlə';
                if (!bTxt && (bCls.indexOf('reject') !== -1 || (iconEl && iconEl.className.indexOf('fa-times') !== -1))) bTxt = 'İmtina';
                if (!bTxt) bTxt = 'Bax';

                var variant = '';
                if (bCls.indexOf('btn-danger') !== -1 || bCls.indexOf('delete') !== -1 || bCls.indexOf('reject') !== -1) variant = 'is-danger';
                else if (bCls.indexOf('btn-success') !== -1 || bCls.indexOf('approve') !== -1 || bCls.indexOf('return') !== -1) variant = 'is-success';
                else if (bCls.indexOf('btn-primary') !== -1 || bCls.indexOf('edit') !== -1) variant = 'is-primary';

                var aid = actionMap.length;
                actionMap.push(b);
                rowActions.push('<button type="button" class="idrak-lib-action-btn ' + variant + '" data-lib-aid="' + aid + '">' + iconHtml + ' ' + esc(bTxt) + '</button>');
              });
              return;
            }

            if (cIdx === 0 && /^\\d+$/.test(txt)) return; // skip row index #
            if (!txt || txt === '-') return;

            var badge = td.querySelector('.badge');
            if (badge && !statusBadgeHtml && (hName.indexOf('status') !== -1 || hName.indexOf('vəziyyət') !== -1 || hName.indexOf('hal') !== -1)) {
              statusBadgeHtml = badge.outerHTML;
              return;
            }

            if (!title) {
              title = txt;
            } else if (!subtitle && (hName.indexOf('müəllif') !== -1 || hName.indexOf('author') !== -1 || hName.indexOf('şagird') !== -1 || hName.indexOf('istifadəçi') !== -1 || hName.indexOf('kateqoriya') !== -1)) {
              subtitle = txt;
            } else {
              var lbl = ths[cIdx] ? '<span style="color:#94A3B8;font-weight:700;">' + esc(ths[cIdx]) + ':</span> ' : '';
              metaChips.push('<span class="idrak-lib-meta-chip">' + lbl + esc(txt) + '</span>');
            }
          });

          html +=
            '<div class="idrak-lib-card">'
            + '<div class="idrak-lib-card-accent" style="background:' + accentCol + ';"></div>'
            + '<div class="idrak-lib-card-head">'
            + '<div class="idrak-lib-card-left">'
            + '<div class="idrak-lib-ico-box" style="background:' + accentCol + '18;color:' + accentCol + ';"><i class="' + icoClass + '"></i></div>'
            + '<div style="min-width:0;flex:1;">'
            + '<div class="idrak-lib-title">' + esc(title || pageTitle) + '</div>'
            + (subtitle ? '<div class="idrak-lib-sub">' + esc(subtitle) + '</div>' : '')
            + '</div>'
            + '</div>'
            + (statusBadgeHtml ? '<div style="flex-shrink:0;">' + statusBadgeHtml + '</div>' : '')
            + '</div>'
            + (metaChips.length > 0 ? '<div class="idrak-lib-meta-grid">' + metaChips.join('') + '</div>' : '')
            + (rowActions.length > 0 ? '<div class="idrak-lib-actions">' + rowActions.join('') + '</div>' : '')
            + '</div>';
        });

        cardsRoot.innerHTML = html;

        // Proxy clicks directly to real underlying DataTable buttons/links
        // NEVER navigate via window.location.href for AJAX/modal buttons (.edit, .basedelete, get-form, return-form, etc.)!
        cardsRoot.querySelectorAll('[data-lib-aid]').forEach(function(btn) {
          btn.addEventListener('click', function(ev) {
            ev.preventDefault();
            ev.stopPropagation();
            var aid = parseInt(btn.getAttribute('data-lib-aid'), 10);
            var target = actionMap[aid];
            if (!target) return;

            var tHref = (target.getAttribute('href') || '').trim();
            var tCls = (target.className || '').toLowerCase();
            var isAjaxOrModal = tCls.indexOf('edit') !== -1
              || tCls.indexOf('delete') !== -1
              || tCls.indexOf('return') !== -1
              || tCls.indexOf('approve') !== -1
              || tCls.indexOf('reject') !== -1
              || tCls.indexOf('reserve') !== -1
              || !!target.getAttribute('data-route')
              || !!target.getAttribute('data-url')
              || !!target.getAttribute('data-bs-toggle')
              || !!target.getAttribute('onclick')
              || tHref.indexOf('get-form') !== -1
              || tHref.indexOf('get/form') !== -1
              || tHref.indexOf('return-form') !== -1;

            if (!isAjaxOrModal && target.tagName === 'A' && tHref && tHref !== '#' && tHref.indexOf('javascript:') !== 0) {
              window.location.href = tHref;
              return;
            }
            if (window.jQuery) {
              window.jQuery(target).trigger('click');
            } else {
              target.click();
            }
          });
        });
      };

      var scheduleRender = function() {
        clearTimeout(rebuildTimer);
        rebuildTimer = setTimeout(renderLibraryCards, 120);
      };

      scheduleRender();
      setTimeout(renderLibraryCards, 500);
      setTimeout(renderLibraryCards, 1300);

      if (window.jQuery) {
        window.jQuery(document).on('draw.dt xhr.dt', function() {
          scheduleRender();
        });
      }

      var obsTarget = document.querySelector('.page-content');
      if (obsTarget) {
        var obs = new MutationObserver(function(muts) {
          for (var i = 0; i < muts.length; i++) {
            if (muts[i].target && muts[i].target.id !== 'idrak-lib-cards' && !(muts[i].target.closest && muts[i].target.closest('#idrak-lib-cards'))) {
              scheduleRender();
              break;
            }
          }
        });
        obs.observe(obsTarget, { childList: true, subtree: true });
      }
    } catch (e) {}
  })();
`;
