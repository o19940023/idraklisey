/**
 * IDRAK SCHOOL MOBILE — ACADEMIC FOUNDATIONS MODULE
 * Routes:
 *   1) /panel/academic/foundations/academic-years  (#academicYears)
 *   2) /panel/academic/foundations/subjects        (#subjects)
 *
 * Converts both DataTables, filter forms, and all action modals
 * (#cerate-modal, #cloneInfrastructureModal, #subjectAssignmentsModal,
 *  #classSubjectAssignmentsModal, #cancelSubjectModal, #transferModal)
 * into native mobile cards + bottom sheets with safe bottom-bar clearance.
 */

export const ACADEMIC_FOUNDATIONS_MOBILE_CSS = `
  .idrak-found-page {
    padding: 8px 10px 98px 10px !important;
    background: #F4F7FC !important;
    min-height: 100vh !important;
  }

  .idrak-found-page > .container-fluid {
    padding-left: 2px !important;
    padding-right: 2px !important;
  }

  .idrak-found-page .page-title-box {
    display: none !important;
  }

  /* Hide raw desktop DataTables */
  .idrak-found-page table#academicYears,
  .idrak-found-page table#subjects,
  .idrak-found-page .datatable-header-tools,
  .idrak-found-page .dataTables_wrapper > .row:first-child,
  .idrak-found-page .dataTables_length,
  .idrak-found-page .dataTables_filter,
  .idrak-found-page .dt-buttons {
    display: none !important;
  }

  .idrak-found-page .datatable-scroll-wrapper,
  .idrak-found-page .dataTables_wrapper > .row:nth-child(2) > .col-sm-12 {
    border: none !important;
    max-height: none !important;
    overflow: visible !important;
    background: transparent !important;
  }

  .idrak-found-page .ifd-table-card {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
  }

  .idrak-found-page .ifd-table-card > .card-body {
    padding: 0 !important;
    background: transparent !important;
  }

  /* Hero */
  .ifd-hero {
    background: linear-gradient(135deg, #0B1437 0%, #1E293B 52%, #2563EB 100%) !important;
    border-radius: 22px !important;
    padding: 16px !important;
    color: #FFFFFF !important;
    margin-bottom: 12px !important;
    box-shadow: 0 10px 26px rgba(11, 20, 55, 0.2) !important;
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 10px !important;
  }

  .ifd-hero.is-subjects {
    background: linear-gradient(135deg, #1E1B4B 0%, #312E81 52%, #0D9488 100%) !important;
  }

  .ifd-hero-title {
    font-size: 17.5px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    line-height: 1.2 !important;
  }

  .ifd-hero-sub {
    font-size: 11.5px !important;
    font-weight: 600 !important;
    color: rgba(226, 232, 240, 0.84) !important;
    margin-top: 3px !important;
  }

  .ifd-add-btn {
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

  /* Toolbar */
  .ifd-toolbar {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
    margin-bottom: 10px !important;
  }

  .ifd-search-box {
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

  .ifd-search-box input {
    flex: 1 !important;
    border: none !important;
    outline: none !important;
    background: transparent !important;
    font-size: 14px !important;
    font-weight: 600 !important;
    color: #0F172A !important;
  }

  .ifd-filter-btn {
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
    cursor: pointer !important;
    white-space: nowrap !important;
  }

  .ifd-filter-btn.is-open {
    background: #EFF6FF !important;
    border-color: #93C5FD !important;
    color: #1D4ED8 !important;
  }

  .ifd-filter-card {
    border-radius: 18px !important;
    border: 1px solid rgba(15, 23, 42, 0.08) !important;
    background: #FFFFFF !important;
    margin-bottom: 12px !important;
    overflow: visible !important;
  }

  .ifd-filter-card.is-collapsed {
    display: none !important;
  }

  .ifd-filter-card .card-header {
    display: none !important;
  }

  .ifd-filter-card .card-body {
    padding: 14px 12px !important;
    overflow: visible !important;
  }

  .ifd-filter-card form .form-control,
  .ifd-filter-card form .form-select {
    height: 40px !important;
    border-radius: 11px !important;
    border: 1.5px solid #E2E8F0 !important;
    background: #F8FAFC !important;
    font-size: 13px !important;
    font-weight: 600 !important;
  }

  /* Cards */
  .ifd-cards-list {
    display: flex !important;
    flex-direction: column !important;
    gap: 10px !important;
    padding: 2px 0 12px 0 !important;
  }

  .ifd-card {
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    border-radius: 18px !important;
    padding: 13px 14px !important;
    box-shadow: 0 3px 12px rgba(15, 23, 42, 0.04) !important;
    cursor: pointer !important;
  }

  .ifd-card-top {
    display: flex !important;
    align-items: flex-start !important;
    justify-content: space-between !important;
    gap: 10px !important;
  }

  .ifd-card-title {
    font-size: 15px !important;
    font-weight: 900 !important;
    color: #0F172A !important;
    line-height: 1.25 !important;
  }

  .ifd-chips {
    display: flex !important;
    flex-wrap: wrap !important;
    gap: 5px !important;
    margin-top: 7px !important;
  }

  .ifd-chip {
    display: inline-flex !important;
    align-items: center !important;
    gap: 4px !important;
    padding: 3px 8px !important;
    border-radius: 8px !important;
    font-size: 10.5px !important;
    font-weight: 700 !important;
    background: #F1F5F9 !important;
    color: #475569 !important;
  }

  .ifd-chip.green { background: #ECFDF5 !important; color: #059669 !important; }
  .ifd-chip.blue { background: #EFF6FF !important; color: #1D4ED8 !important; }
  .ifd-chip.amber { background: #FEF3C7 !important; color: #B45309 !important; }
  .ifd-chip.red { background: #FEF2F2 !important; color: #DC2626 !important; }

  .ifd-foot {
    display: flex !important;
    gap: 8px !important;
    margin-top: 10px !important;
    padding-top: 9px !important;
    border-top: 1px solid #F1F5F9 !important;
  }

  .ifd-foot-btn {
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
  }

  .ifd-foot-btn.primary {
    background: #EFF6FF !important;
    border-color: #BFDBFE !important;
    color: #1D4ED8 !important;
  }

  /* Bottom Sheet */
  #ifd-sheet-backdrop {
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

  #ifd-sheet {
    width: 100% !important;
    max-height: 88vh !important;
    background: #F8FAFC !important;
    border-top-left-radius: 26px !important;
    border-top-right-radius: 26px !important;
    padding: 12px 16px calc(108px + env(safe-area-inset-bottom, 0px)) 16px !important;
    overflow-y: auto !important;
    -webkit-overflow-scrolling: touch !important;
    box-shadow: 0 -14px 44px rgba(15, 23, 42, 0.32) !important;
  }

  .ifd-sheet-handle {
    width: 40px !important;
    height: 4px !important;
    border-radius: 999px !important;
    background: #CBD5E1 !important;
    margin: 0 auto 12px auto !important;
  }

  .ifd-sheet-actions {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 8px !important;
    margin-top: 12px !important;
  }

  .ifd-sheet-act {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 7px !important;
    min-height: 44px !important;
    padding: 8px 10px !important;
    border-radius: 14px !important;
    border: 1px solid #E2E8F0 !important;
    background: #FFFFFF !important;
    color: #0F172A !important;
    font-size: 12px !important;
    font-weight: 800 !important;
    cursor: pointer !important;
    text-align: center !important;
  }

  .ifd-sheet-act.primary {
    background: #EFF6FF !important;
    border-color: #BFDBFE !important;
    color: #1D4ED8 !important;
  }

  .ifd-sheet-act.danger {
    background: #FEF2F2 !important;
    border-color: #FECACA !important;
    color: #DC2626 !important;
  }

  /* Modals -> Mobile Bottom Sheets */
  #cloneInfrastructureModal,
  #subjectAssignmentsModal,
  #classSubjectAssignmentsModal,
  #cancelSubjectModal,
  #transferModal {
    z-index: 100070 !important;
  }

  #cloneInfrastructureModal .modal-dialog,
  #subjectAssignmentsModal .modal-dialog,
  #classSubjectAssignmentsModal .modal-dialog,
  #cancelSubjectModal .modal-dialog,
  #transferModal .modal-dialog {
    margin: 0 !important;
    max-width: 100vw !important;
    width: 100vw !important;
    position: fixed !important;
    bottom: 0 !important;
    left: 0 !important;
    right: 0 !important;
    z-index: 100071 !important;
  }

  #cloneInfrastructureModal .modal-content,
  #subjectAssignmentsModal .modal-content,
  #classSubjectAssignmentsModal .modal-content,
  #cancelSubjectModal .modal-content,
  #transferModal .modal-content {
    border-radius: 26px 26px 0 0 !important;
    max-height: 92vh !important;
    overflow: hidden !important;
  }

  #cloneInfrastructureModal .modal-body,
  #subjectAssignmentsModal .modal-body,
  #classSubjectAssignmentsModal .modal-body,
  #cancelSubjectModal .modal-body,
  #transferModal .modal-body {
    overflow-y: auto !important;
    max-height: calc(92vh - 150px) !important;
    -webkit-overflow-scrolling: touch !important;
  }

  .idrak-found-page .dataTables_info {
    font-size: 11px !important;
    text-align: center !important;
    padding: 8px 10px 4px 10px !important;
    color: #64748B !important;
  }

  .idrak-found-page .dataTables_paginate {
    padding: 4px 10px 12px 10px !important;
  }

  .idrak-found-page .dataTables_paginate ul.pagination {
    justify-content: center !important;
    flex-wrap: wrap !important;
    gap: 4px !important;
    margin: 0 !important;
  }
`;

export const ACADEMIC_FOUNDATIONS_MOBILE_JS = `
(function() {
  try {
    var yearsTable = document.getElementById('academicYears');
    var subjectsTable = document.getElementById('subjects');
    var tableEl = yearsTable || subjectsTable;
    if (!tableEl || window.__idrakFoundationsBound) return;
    window.__idrakFoundationsBound = true;

    var isSubjects = !!subjectsTable;
    var pageEl = document.querySelector('.page-content');
    if (pageEl) pageEl.classList.add('idrak-found-page');

    var tblCard = tableEl.closest ? tableEl.closest('.card') : null;
    if (tblCard) tblCard.classList.add('ifd-table-card');

    // Hoist all modals to document.body (fixes nested #classSubjectAssignmentsModal too!)
    var modalIds = [
      'cerate-modal', 'cloneInfrastructureModal', 'subjectAssignmentsModal',
      'classSubjectAssignmentsModal', 'cancelSubjectModal', 'transferModal'
    ];
    for (var mi = 0; mi < modalIds.length; mi++) {
      var mEl = document.getElementById(modalIds[mi]);
      if (mEl && mEl.parentNode && mEl.parentNode !== document.body) {
        document.body.appendChild(mEl);
      }
    }

    var escF = function(s) {
      return String(s == null ? '' : s)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    };
    var cleanF = function(el) { return el ? (el.textContent || '').replace(/\\s+/g, ' ').trim() : ''; };

    // Locate filter card
    var filterForm = document.querySelector('.page-content form[action*="filter"], .page-content form.filter-form, .page-content #filter-form');
    var filterCard = filterForm && filterForm.closest ? filterForm.closest('.card') : null;
    if (filterCard === tblCard) filterCard = null;
    if (filterCard) filterCard.classList.add('ifd-filter-card', 'is-collapsed');

    var origAdd = document.getElementById('open-create-modal');
    var container = document.querySelector('.page-content > .container-fluid') || pageEl;

    var hero = document.createElement('div');
    hero.className = 'ifd-hero' + (isSubjects ? ' is-subjects' : '');
    hero.innerHTML = '<div>'
      +   '<div class="ifd-hero-title">' + (isSubjects ? 'Fənlər' : 'Akademik İllər') + '</div>'
      +   '<div class="ifd-hero-sub" id="ifd-hero-sub">Yüklənir...</div>'
      + '</div>'
      + (origAdd ? '<button type="button" class="ifd-add-btn" id="ifd-add-btn"><i class="fas fa-plus"></i><span>Əlavə et</span></button>' : '');

    var toolbar = document.createElement('div');
    toolbar.className = 'ifd-toolbar';
    toolbar.innerHTML = '<div class="ifd-search-box">'
      +   '<i class="fas fa-search" style="color:#94A3B8;font-size:13px;"></i>'
      +   '<input type="text" id="ifd-search-input" placeholder="' + (isSubjects ? 'Fənn adı, kateqoriya axtar...' : 'Akademik il axtar...') + '" />'
      + '</div>'
      + (filterCard ? '<button type="button" class="ifd-filter-btn" id="ifd-filter-toggle"><i class="fas fa-sliders-h"></i><span>Filtrlər</span></button>' : '');

    if (container) {
      var anchor = filterCard || (tblCard && tblCard.closest('.row')) || container.firstChild;
      if (anchor && anchor.parentNode) {
        anchor.parentNode.insertBefore(hero, anchor);
        anchor.parentNode.insertBefore(toolbar, anchor);
      }
    }

    var addBtn = document.getElementById('ifd-add-btn');
    if (addBtn && origAdd) {
      addBtn.addEventListener('click', function() {
        if (window.jQuery) window.jQuery(origAdd).trigger('click');
        else origAdd.click();
      });
    }

    var filterToggle = document.getElementById('ifd-filter-toggle');
    if (filterToggle && filterCard) {
      filterToggle.addEventListener('click', function() {
        var collapsed = filterCard.classList.toggle('is-collapsed');
        filterToggle.classList.toggle('is-open', !collapsed);
      });
    }

    var parentBox = tableEl.closest('.table-responsive') || tableEl.parentNode;
    var cardsWrap = document.createElement('div');
    cardsWrap.id = 'idrak-found-cards-list';
    cardsWrap.className = 'ifd-cards-list';
    if (parentBox && parentBox.parentNode) {
      parentBox.parentNode.insertBefore(cardsWrap, parentBox);
    }

    var searchInput = document.getElementById('ifd-search-input');
    var searchTimer = null;
    if (searchInput) {
      searchInput.addEventListener('input', function() {
        var q = (searchInput.value || '').trim().toLowerCase();
        var cards = cardsWrap.querySelectorAll('.ifd-card');
        for (var ci = 0; ci < cards.length; ci++) {
          var txt = (cards[ci].textContent || '').toLowerCase();
          cards[ci].style.display = (!q || txt.indexOf(q) !== -1) ? '' : 'none';
        }
        clearTimeout(searchTimer);
        searchTimer = setTimeout(function() {
          if (window.jQuery && window.jQuery.fn && window.jQuery.fn.DataTable && window.jQuery.fn.DataTable.isDataTable(tableEl)) {
            try { window.jQuery(tableEl).DataTable().search((searchInput.value || '').trim()).draw(); } catch (se) {}
          }
        }, 320);
      });
    }

    var triggerOrigAction = function(origBtn) {
      if (!origBtn) return;
      var tHref = (origBtn.getAttribute('href') || '').trim();
      var tCls = (origBtn.className || '').toLowerCase();
      var isAjaxOrModal = tCls.indexOf('edit') !== -1
        || tCls.indexOf('delete') !== -1
        || tCls.indexOf('clone') !== -1
        || tCls.indexOf('assign') !== -1
        || tCls.indexOf('cancel') !== -1
        || !!origBtn.getAttribute('data-route')
        || !!origBtn.getAttribute('data-url')
        || !!origBtn.getAttribute('data-bs-toggle')
        || !!origBtn.getAttribute('onclick')
        || tHref.indexOf('get-form') !== -1
        || tHref.indexOf('get/form') !== -1;

      if (!isAjaxOrModal && origBtn.tagName === 'A' && tHref && tHref !== '#' && tHref.indexOf('javascript:') !== 0) {
        window.location.href = tHref;
        return;
      }
      if (window.jQuery) window.jQuery(origBtn).trigger('click');
      else origBtn.click();
    };

    var resolveActionLabel = function(origBtn) {
      var cls = (origBtn.className || '').toLowerCase();
      var ico = origBtn.querySelector('i') ? origBtn.querySelector('i').className : 'fas fa-bolt';
      var lbl = (origBtn.getAttribute('data-bs-original-title') || origBtn.getAttribute('data-title') || origBtn.getAttribute('title') || cleanF(origBtn) || '').trim();
      if (!lbl) {
        if (cls.indexOf('clone-infrastructure') !== -1 || ico.indexOf('fa-copy') !== -1) lbl = 'İnfrastrukturu Kopyala';
        else if (cls.indexOf('class-assign') !== -1 || ico.indexOf('fa-chalkboard') !== -1) lbl = 'Sinif & Saat Təyinatı';
        else if (cls.indexOf('assign') !== -1 || ico.indexOf('fa-users') !== -1) lbl = 'Müəllim Təyinatları';
        else if (cls.indexOf('cancel') !== -1 || ico.indexOf('fa-ban') !== -1) lbl = 'Fənni Ləğv Et';
        else if (cls.indexOf('delete') !== -1 || ico.indexOf('fa-trash') !== -1) lbl = 'Sil';
        else if (cls.indexOf('edit') !== -1 || ico.indexOf('fa-pen') !== -1 || ico.indexOf('fa-edit') !== -1) lbl = 'Redaktə';
        else lbl = 'Əməliyyat';
      }
      return { lbl: lbl, ico: ico, cls: cls };
    };

    var openSheet = function(title, chipsHtml, actionCol) {
      var old = document.getElementById('ifd-sheet-backdrop');
      if (old && old.parentNode) old.parentNode.removeChild(old);

      var bd = document.createElement('div');
      bd.id = 'ifd-sheet-backdrop';
      bd.innerHTML = '<div id="ifd-sheet">'
        + '<div class="ifd-sheet-handle"></div>'
        + '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">'
        +   '<div style="flex:1;min-width:0;">'
        +     '<div style="font-size:16.5px;font-weight:900;color:#0F172A;">' + escF(title) + '</div>'
        +     '<div class="ifd-chips">' + chipsHtml + '</div>'
        +   '</div>'
        +   '<button type="button" id="ifd-sheet-close" style="width:32px;height:32px;border-radius:16px;border:none;background:#F1F5F9;color:#475569;font-size:18px;font-weight:700;">×</button>'
        + '</div>'
        + '<div class="ifd-sheet-actions" id="ifd-sheet-actions"></div>'
        + '</div>';
      document.body.appendChild(bd);

      var closeSheet = function() {
        if (bd && bd.parentNode) bd.parentNode.removeChild(bd);
      };
      bd.addEventListener('click', function(ev) {
        if (ev.target === bd || (ev.target && ev.target.id === 'ifd-sheet-close')) closeSheet();
      });

      var actWrap = document.getElementById('ifd-sheet-actions');
      var rawBtns = actionCol ? actionCol.querySelectorAll('a, button') : [];
      if (actWrap) {
        for (var b = 0; b < rawBtns.length; b++) {
          (function(origBtn) {
            if (origBtn.classList.contains('dropdown-toggle')) return;
            var info = resolveActionLabel(origBtn);
            var isDanger = info.cls.indexOf('danger') !== -1 || info.cls.indexOf('delete') !== -1 || info.cls.indexOf('cancel') !== -1 || info.ico.indexOf('fa-trash') !== -1 || info.ico.indexOf('fa-ban') !== -1;
            var isPrimary = info.cls.indexOf('primary') !== -1 || info.cls.indexOf('info') !== -1 || info.cls.indexOf('edit') !== -1;
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'ifd-sheet-act' + (isDanger ? ' danger' : (isPrimary ? ' primary' : ''));
            btn.innerHTML = '<i class="' + escF(info.ico) + '"></i><span>' + escF(info.lbl) + '</span>';
            btn.addEventListener('click', function(ev) {
              ev.preventDefault();
              ev.stopPropagation();
              closeSheet();
              setTimeout(function() { triggerOrigAction(origBtn); }, 60);
            });
            actWrap.appendChild(btn);
          })(rawBtns[b]);
        }
      }
    };

    var renderCards = function() {
      var tbody = tableEl.querySelector('tbody');
      if (!tbody) return;
      var ths = tableEl.querySelectorAll('thead > tr > th');
      var headers = [];
      for (var h = 0; h < ths.length; h++) {
        headers.push({ txt: cleanF(ths[h]), low: cleanF(ths[h]).toLowerCase(), cls: (ths[h].className || '').toLowerCase() });
      }

      var rows = [];
      for (var r = 0; r < tbody.children.length; r++) {
        var tr = tbody.children[r];
        if (tr.tagName === 'TR' && !tr.classList.contains('child')) rows.push(tr);
      }

      cardsWrap.innerHTML = '';
      var subEl = document.getElementById('ifd-hero-sub');
      if (!rows.length || tbody.querySelector('.dataTables_empty')) {
        cardsWrap.innerHTML = '<div style="text-align:center;padding:28px 14px;color:#64748B;font-size:13px;font-weight:700;background:#FFFFFF;border-radius:16px;">Məlumat tapılmadı</div>';
        if (subEl) subEl.textContent = '0 qeyd';
        return;
      }
      if (subEl) subEl.textContent = rows.length + (isSubjects ? ' fənn göstərilir' : ' akademik il göstərilir');

      for (var i = 0; i < rows.length; i++) {
        (function(row) {
          var tds = [];
          for (var c = 0; c < row.children.length; c++) {
            if (row.children[c].tagName === 'TD') tds.push(row.children[c]);
          }
          if (tds.length < 2) return;

          var actionCol = null;
          for (var ai = 0; ai < tds.length; ai++) {
            if (tds[ai].classList.contains('actions-column')) { actionCol = tds[ai]; break; }
          }
          if (!actionCol) actionCol = tds[tds.length - 1];

          var title = '';
          var statusBadge = '';
          var chips = [];

          for (var ci = 0; ci < tds.length; ci++) {
            if (tds[ci] === actionCol) continue;
            if (tds[ci].classList.contains('col-checkbox') || (ci === 0 && tds[ci].querySelector('input[type="checkbox"]'))) continue;

            var hObj = headers[ci] || { txt: '', low: '', cls: '' };
            var val = cleanF(tds[ci]);
            if (!val || val === '-') continue;
            if (ci <= 1 && /^\\d+$/.test(val) && (hObj.low === 'id' || hObj.low === 'sıra' || hObj.low === '#')) continue;

            // Check status / current year badge
            var hasSwitch = !!tds[ci].querySelector('input[type="checkbox"]');
            if (hasSwitch) {
              var checked = tds[ci].querySelector('input[type="checkbox"]').checked;
              statusBadge = '<span class="ifd-chip ' + (checked ? 'green' : 'red') + '">' + (checked ? 'Aktiv' : 'Deaktiv') + '</span>';
              continue;
            }
            if (hObj.low.indexOf('cari') !== -1 || hObj.low.indexOf('current') !== -1 || hObj.low.indexOf('status') !== -1) {
              var vLow = val.toLowerCase();
              var tone = (vLow.indexOf('bəli') !== -1 || vLow.indexOf('cari') !== -1 || vLow.indexOf('aktiv') !== -1) ? 'green' : (vLow.indexOf('deaktiv') !== -1 || vLow.indexOf('ləğv') !== -1 ? 'red' : 'amber');
              if (!statusBadge) statusBadge = '<span class="ifd-chip ' + tone + '">' + escF(val) + '</span>';
              else chips.push('<span class="ifd-chip ' + tone + '">' + escF(val) + '</span>');
              continue;
            }

            if (!title) {
              title = val;
            } else {
              var lbl = hObj.txt ? (hObj.txt + ': ') : '';
              chips.push('<span class="ifd-chip">' + escF(lbl + val) + '</span>');
            }
          }

          var chipsHtml = chips.join('');
          var primaryBtn = actionCol
            ? (actionCol.querySelector('.edit, .clone-infrastructure-btn, [class*="assign"]') || actionCol.querySelector('a, button'))
            : null;
          var pInfo = primaryBtn ? resolveActionLabel(primaryBtn) : null;

          var card = document.createElement('div');
          card.className = 'ifd-card';
          card.innerHTML = '<div class="ifd-card-top">'
            +   '<div class="ifd-card-title">' + escF(title || (isSubjects ? 'Fənn' : 'Akademik İl')) + '</div>'
            +   statusBadge
            + '</div>'
            + (chipsHtml ? '<div class="ifd-chips">' + chipsHtml + '</div>' : '')
            + '<div class="ifd-foot">'
            +   (pInfo ? '<button type="button" class="ifd-foot-btn primary js-ifd-primary"><i class="' + escF(pInfo.ico) + '"></i><span>' + escF(pInfo.lbl) + '</span></button>' : '')
            +   '<button type="button" class="ifd-foot-btn js-ifd-actions"><i class="fas fa-ellipsis-h"></i><span>Əməliyyatlar</span></button>'
            + '</div>';

          var pBtnEl = card.querySelector('.js-ifd-primary');
          if (pBtnEl && primaryBtn) {
            pBtnEl.addEventListener('click', function(ev) {
              ev.preventDefault();
              ev.stopPropagation();
              triggerOrigAction(primaryBtn);
            });
          }
          var aBtnEl = card.querySelector('.js-ifd-actions');
          if (aBtnEl) {
            aBtnEl.addEventListener('click', function(ev) {
              ev.preventDefault();
              ev.stopPropagation();
              openSheet(title, chipsHtml, actionCol);
            });
          }
          card.addEventListener('click', function() {
            openSheet(title, chipsHtml, actionCol);
          });
          cardsWrap.appendChild(card);
        })(rows[i]);
      }
    };

    renderCards();
    var tb = tableEl.querySelector('tbody');
    if (tb && typeof MutationObserver !== 'undefined') {
      var obs = new MutationObserver(function() { renderCards(); });
      obs.observe(tb, { childList: true, subtree: true });
    }
    if (window.jQuery) {
      window.jQuery(tableEl).on('draw.dt', function() { renderCards(); });
    }
  } catch (fde) {}
})();
`;
