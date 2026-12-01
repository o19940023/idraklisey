/**
 * IDRAK SCHOOL MOBILE — TUITION FEES (Təhsil Haqqı / Forma / Dərnəklər) MODULE
 *
 * Route: /panel/academic/finance/tuition-fees
 * Converts all 3 main tabs (Təhsil Haqqı with Az/Ru/En subtabs, Məktəb Forması, Dərnəklər),
 * filter form, and #cerate-modal into a native mobile tariff manager with safe bottom-bar clearance.
 */

export const TUITION_FEES_MOBILE_CSS = `
  .idrak-tuition-page {
    padding: 8px 10px 96px 10px !important;
    background: #F4F7FC !important;
    min-height: 100vh !important;
  }

  .idrak-tuition-page > .container-fluid {
    padding-left: 2px !important;
    padding-right: 2px !important;
  }

  .idrak-tuition-page .page-title-box {
    display: none !important;
  }

  /* Hide raw DataTables on mobile */
  .idrak-tuition-page table#tuitions_azerbaijan,
  .idrak-tuition-page table#tuitions_russian,
  .idrak-tuition-page table#tuitions_english,
  .idrak-tuition-page table#uniform_fees_datatable,
  .idrak-tuition-page table#club_fees_datatable,
  .idrak-tuition-page .datatable-header-tools,
  .idrak-tuition-page .dataTables_wrapper > .row:first-child,
  .idrak-tuition-page .dataTables_length,
  .idrak-tuition-page .dataTables_filter,
  .idrak-tuition-page .dt-buttons {
    display: none !important;
  }

  .idrak-tuition-page .datatable-scroll-wrapper,
  .idrak-tuition-page .dataTables_wrapper > .row:nth-child(2) > .col-sm-12 {
    border: none !important;
    max-height: none !important;
    overflow: visible !important;
    background: transparent !important;
  }

  .idrak-tuition-page .itf-main-card {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
  }

  .idrak-tuition-page .itf-main-card > .card-header,
  .idrak-tuition-page .itf-main-card > .card-body {
    background: transparent !important;
    border: none !important;
    padding: 0 !important;
  }

  .idrak-tuition-page .alert-light {
    border-radius: 14px !important;
    font-size: 12px !important;
    padding: 10px 12px !important;
    background: #FFFFFF !important;
    border: 1px solid #E2E8F0 !important;
    margin-bottom: 10px !important;
  }

  /* Hero */
  .itf-hero {
    background: linear-gradient(135deg, #1E1B4B 0%, #312E81 55%, #2563EB 100%) !important;
    border-radius: 22px !important;
    padding: 16px !important;
    color: #FFFFFF !important;
    margin-bottom: 12px !important;
    box-shadow: 0 10px 28px rgba(30, 27, 75, 0.18) !important;
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 10px !important;
  }

  .itf-hero-title {
    font-size: 17px !important;
    font-weight: 900 !important;
    color: #FFFFFF !important;
    line-height: 1.2 !important;
  }

  .itf-hero-sub {
    font-size: 11.5px !important;
    font-weight: 600 !important;
    color: rgba(224, 231, 255, 0.82) !important;
    margin-top: 3px !important;
  }

  .itf-add-btn {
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

  /* 3-Column Segmented Main Tabs (#fee-main-tabs) */
  .idrak-tuition-page ul#fee-main-tabs.nav-tabs {
    background: rgba(15, 23, 42, 0.06) !important;
    border: none !important;
    border-radius: 15px !important;
    padding: 4px !important;
    margin: 0 0 10px 0 !important;
    display: grid !important;
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    gap: 4px !important;
    overflow: hidden !important;
  }

  .idrak-tuition-page ul#fee-main-tabs.nav-tabs .nav-item {
    min-width: 0 !important;
    width: 100% !important;
    margin: 0 !important;
  }

  .idrak-tuition-page ul#fee-main-tabs.nav-tabs .nav-link {
    width: 100% !important;
    border: none !important;
    border-radius: 11px !important;
    padding: 9px 4px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    color: #64748B !important;
    background: transparent !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 4px !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .idrak-tuition-page ul#fee-main-tabs.nav-tabs .nav-link.active {
    background: #FFFFFF !important;
    color: #0F172A !important;
    font-weight: 800 !important;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.1) !important;
  }

  /* 3-Column Language Sub-Tabs (#tuition-language-tabs) */
  .idrak-tuition-page ul#tuition-language-tabs.nav-pills {
    display: grid !important;
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    gap: 6px !important;
    background: transparent !important;
    padding: 0 !important;
    margin: 0 0 10px 0 !important;
  }

  .idrak-tuition-page ul#tuition-language-tabs.nav-pills .nav-item {
    min-width: 0 !important;
    width: 100% !important;
  }

  .idrak-tuition-page ul#tuition-language-tabs.nav-pills .nav-link {
    width: 100% !important;
    border-radius: 12px !important;
    padding: 8px 6px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    background: #FFFFFF !important;
    color: #475569 !important;
    border: 1px solid #E2E8F0 !important;
    text-align: center !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  .idrak-tuition-page ul#tuition-language-tabs.nav-pills .nav-link.active {
    background: #EFF6FF !important;
    border-color: #3B82F6 !important;
    color: #1D4ED8 !important;
    font-weight: 800 !important;
  }

  /* Search + Filter Toggle */
  .itf-toolbar {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
    margin-bottom: 10px !important;
  }

  .itf-search-box {
    flex: 1 !important;
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
    height: 42px !important;
    padding: 0 12px !important;
    background: #FFFFFF !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 14px !important;
  }

  .itf-search-box input {
    flex: 1 !important;
    border: none !important;
    outline: none !important;
    background: transparent !important;
    font-size: 14px !important;
    font-weight: 600 !important;
    color: #0F172A !important;
  }

  .itf-filter-btn {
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

  .itf-filter-btn.is-open {
    background: #EFF6FF !important;
    border-color: #93C5FD !important;
    color: #1D4ED8 !important;
  }

  .itf-filter-card {
    border-radius: 18px !important;
    border: 1px solid rgba(15, 23, 42, 0.08) !important;
    background: #FFFFFF !important;
    margin-bottom: 12px !important;
    overflow: visible !important;
  }

  .itf-filter-card.is-collapsed {
    display: none !important;
  }

  .itf-filter-card .card-header {
    display: none !important;
  }

  .itf-filter-card .card-body {
    padding: 14px 12px !important;
    overflow: visible !important;
  }

  .itf-filter-card form .form-control,
  .itf-filter-card form .form-select {
    height: 40px !important;
    border-radius: 11px !important;
    border: 1.5px solid #E2E8F0 !important;
    background: #F8FAFC !important;
    font-size: 13px !important;
    font-weight: 600 !important;
  }

  /* Tariff Cards */
  .itf-cards-list {
    display: flex !important;
    flex-direction: column !important;
    gap: 9px !important;
    padding: 2px 0 12px 0 !important;
  }

  .itf-card {
    background: #FFFFFF !important;
    border: 1px solid rgba(15, 23, 42, 0.06) !important;
    border-radius: 18px !important;
    padding: 13px 14px !important;
    box-shadow: 0 3px 12px rgba(15, 23, 42, 0.035) !important;
    cursor: pointer !important;
  }

  .itf-card-top {
    display: flex !important;
    align-items: flex-start !important;
    justify-content: space-between !important;
    gap: 10px !important;
  }

  .itf-card-title {
    font-size: 14.5px !important;
    font-weight: 900 !important;
    color: #0F172A !important;
    line-height: 1.25 !important;
  }

  .itf-price-pill {
    background: #ECFDF5 !important;
    color: #047857 !important;
    border: 1px solid #A7F3D0 !important;
    border-radius: 10px !important;
    padding: 4px 10px !important;
    font-size: 13.5px !important;
    font-weight: 900 !important;
    white-space: nowrap !important;
    flex-shrink: 0 !important;
  }

  .itf-chips {
    display: flex !important;
    flex-wrap: wrap !important;
    gap: 5px !important;
    margin-top: 7px !important;
  }

  .itf-chip {
    display: inline-flex !important;
    align-items: center !important;
    gap: 4px !important;
    padding: 2px 8px !important;
    border-radius: 8px !important;
    font-size: 10.5px !important;
    font-weight: 700 !important;
    background: #F1F5F9 !important;
    color: #475569 !important;
  }

  .itf-chip.blue { background: #EFF6FF !important; color: #1D4ED8 !important; }
  .itf-chip.green { background: #ECFDF5 !important; color: #059669 !important; }
  .itf-chip.amber { background: #FEF3C7 !important; color: #B45309 !important; }
  .itf-chip.red { background: #FEF2F2 !important; color: #DC2626 !important; }

  .itf-foot {
    display: flex !important;
    gap: 8px !important;
    margin-top: 10px !important;
    padding-top: 9px !important;
    border-top: 1px solid #F1F5F9 !important;
  }

  .itf-foot-btn {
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

  .itf-foot-btn.primary {
    background: #EFF6FF !important;
    border-color: #BFDBFE !important;
    color: #1D4ED8 !important;
  }

  /* Bottom Sheet (with safe bottom-bar clearance!) */
  #itf-sheet-backdrop {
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

  #itf-sheet {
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

  .itf-sheet-handle {
    width: 40px !important;
    height: 4px !important;
    border-radius: 999px !important;
    background: #CBD5E1 !important;
    margin: 0 auto 12px auto !important;
  }

  .itf-sheet-actions {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 8px !important;
    margin-top: 12px !important;
  }

  .itf-sheet-act {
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

  .itf-sheet-act.primary {
    background: #EFF6FF !important;
    border-color: #BFDBFE !important;
    color: #1D4ED8 !important;
  }

  .itf-sheet-act.danger {
    background: #FEF2F2 !important;
    border-color: #FECACA !important;
    color: #DC2626 !important;
  }
`;

export const TUITION_FEES_MOBILE_JS = `
  try {
    var feeTabs = document.getElementById('fee-main-tabs');
    if (feeTabs && !window.__idrakTuitionFeesBound) {
      window.__idrakTuitionFeesBound = true;

      var pageEl = document.querySelector('.page-content');
      if (pageEl) pageEl.classList.add('idrak-tuition-page');

      var mainCard = feeTabs.closest ? feeTabs.closest('.card') : null;
      if (mainCard) mainCard.classList.add('itf-main-card');

      var modalEl = document.getElementById('cerate-modal');
      if (modalEl && modalEl.parentNode && modalEl.parentNode !== document.body) {
        document.body.appendChild(modalEl);
      }

      var escT = function(s) {
        return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
      };
      var cleanT = function(el) { return el ? (el.textContent || '').replace(/\\s+/g, ' ').trim() : ''; };

      // Shorten main & language tab labels cleanly so 3-column grid never overflows
      var mainTabLinks = feeTabs.querySelectorAll('a.nav-link');
      for (var mt = 0; mt < mainTabLinks.length; mt++) {
        var tType = mainTabLinks[mt].getAttribute('data-tab-type');
        if (tType === 'tuition') mainTabLinks[mt].innerHTML = '<i class="fas fa-graduation-cap text-primary"></i><span>Təhsil Haqqı</span>';
        else if (tType === 'uniform') mainTabLinks[mt].innerHTML = '<i class="fas fa-tshirt text-warning"></i><span>Forma</span>';
        else if (tType === 'club') mainTabLinks[mt].innerHTML = '<i class="fas fa-puzzle-piece text-info"></i><span>Dərnəklər</span>';
      }

      var langTabs = document.getElementById('tuition-language-tabs');
      if (langTabs) {
        var langLinks = langTabs.querySelectorAll('a.nav-link');
        for (var lt = 0; lt < langLinks.length; lt++) {
          var lKey = langLinks[lt].getAttribute('data-language');
          if (lKey === 'azerbaijan') langLinks[lt].innerHTML = '🇦🇿 Azərbaycan';
          else if (lKey === 'russian') langLinks[lt].innerHTML = '🇷🇺 Rus';
          else if (lKey === 'english') langLinks[lt].innerHTML = '🇬🇧 İngilis';
        }
      }

      // Locate filter card
      var filterForm = document.querySelector('.page-content form[action*="filter"], .page-content form.filter-form, .page-content #filter-form');
      var filterCard = filterForm && filterForm.closest ? filterForm.closest('.card') : null;
      if (filterCard === mainCard) filterCard = null;
      if (filterCard) {
        filterCard.classList.add('itf-filter-card', 'is-collapsed');
      }

      var origAdd = document.getElementById('open-create-modal');
      var container = document.querySelector('.page-content > .container-fluid') || pageEl;

      var hero = document.createElement('div');
      hero.className = 'itf-hero';
      hero.innerHTML = '<div>'
        +   '<div class="itf-hero-title">Təhsil Haqqı və Tariflər</div>'
        +   '<div class="itf-hero-sub">Təhsil haqqı, forma və dərnək qiymətləri</div>'
        + '</div>'
        + (origAdd ? '<button type="button" class="itf-add-btn" id="itf-add-btn"><i class="fas fa-plus"></i><span id="itf-add-lbl">Əlavə et</span></button>' : '');

      var toolbar = document.createElement('div');
      toolbar.className = 'itf-toolbar';
      toolbar.innerHTML = '<div class="itf-search-box">'
        +   '<i class="fas fa-search" style="color:#94A3B8;font-size:13px;"></i>'
        +   '<input type="text" id="itf-search-input" placeholder="Sinif, filial, forma, dərnək axtar..." />'
        + '</div>'
        + (filterCard ? '<button type="button" class="itf-filter-btn" id="itf-filter-toggle"><i class="fas fa-sliders-h"></i><span>Filtrlər</span></button>' : '');

      if (container) {
        var anchor = filterCard || (mainCard && mainCard.closest('.row')) || container.firstChild;
        if (anchor && anchor.parentNode) {
          anchor.parentNode.insertBefore(hero, anchor);
          anchor.parentNode.insertBefore(toolbar, anchor);
        }
      }

      var addBtn = document.getElementById('itf-add-btn');
      if (addBtn && origAdd) {
        addBtn.addEventListener('click', function() {
          if (window.jQuery) window.jQuery(origAdd).trigger('click');
          else origAdd.click();
        });
      }

      var syncAddButtonVisibility = function() {
        if (!addBtn || !origAdd) return;
        var hidden = origAdd.classList.contains('d-none');
        addBtn.style.setProperty('display', hidden ? 'none' : 'inline-flex', 'important');
      };

      var filterToggle = document.getElementById('itf-filter-toggle');
      if (filterToggle && filterCard) {
        filterToggle.addEventListener('click', function() {
          var collapsed = filterCard.classList.toggle('is-collapsed');
          filterToggle.classList.toggle('is-open', !collapsed);
        });
      }

      var openTariffSheet = function(title, price, chipsHtml, actionCol) {
        var old = document.getElementById('itf-sheet-backdrop');
        if (old && old.parentNode) old.parentNode.removeChild(old);

        var bd = document.createElement('div');
        bd.id = 'itf-sheet-backdrop';
        bd.innerHTML = '<div id="itf-sheet">'
          + '<div class="itf-sheet-handle"></div>'
          + '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">'
          +   '<div style="flex:1;min-width:0;">'
          +     '<div style="font-size:16px;font-weight:900;color:#0F172A;">' + escT(title) + '</div>'
          +     '<div class="itf-chips">' + chipsHtml + '</div>'
          +   '</div>'
          +   '<button type="button" id="itf-sheet-close" style="width:32px;height:32px;border-radius:16px;border:none;background:#F1F5F9;color:#475569;font-size:18px;font-weight:700;">×</button>'
          + '</div>'
          + (price ? '<div style="margin-top:12px;background:#ECFDF5;border:1px solid #A7F3D0;border-radius:14px;padding:10px 14px;display:flex;align-items:center;justify-content:space-between;"><span style="font-size:11px;font-weight:800;color:#047857;text-transform:uppercase;">Tarif Məbləği</span><span style="font-size:16px;font-weight:900;color:#047857;">' + escT(price) + '</span></div>' : '')
          + '<div class="itf-sheet-actions" id="itf-sheet-actions"></div>'
          + '</div>';
        document.body.appendChild(bd);

        var closeSheet = function() {
          if (bd && bd.parentNode) bd.parentNode.removeChild(bd);
        };
        bd.addEventListener('click', function(ev) {
          if (ev.target === bd || (ev.target && ev.target.id === 'itf-sheet-close')) closeSheet();
        });

        var actWrap = document.getElementById('itf-sheet-actions');
        var rawBtns = actionCol ? actionCol.querySelectorAll('a, button') : [];
        if (actWrap) {
          for (var b = 0; b < rawBtns.length; b++) {
            (function(origBtn) {
              var cls = origBtn.className || '';
              var ico = origBtn.querySelector('i') ? origBtn.querySelector('i').className : 'fas fa-bolt';
              var lbl = (origBtn.getAttribute('data-title') || origBtn.getAttribute('data-bs-original-title') || origBtn.getAttribute('title') || cleanT(origBtn) || '').trim();
              if (!lbl) {
                if (cls.indexOf('btn-tuition-history') !== -1 || ico.indexOf('fa-history') !== -1) lbl = 'Tarixçə';
                else if (ico.indexOf('fa-trash') !== -1 || cls.indexOf('delete') !== -1) lbl = 'Sil';
                else if (ico.indexOf('fa-pen') !== -1 || ico.indexOf('fa-edit') !== -1 || cls.indexOf('edit') !== -1) lbl = 'Düzəliş et';
                else lbl = 'Əməliyyat';
              }
              var isDanger = cls.indexOf('danger') !== -1 || ico.indexOf('fa-trash') !== -1;
              var isPrimary = cls.indexOf('primary') !== -1 || cls.indexOf('info') !== -1 || cls.indexOf('edit') !== -1 || cls.indexOf('btn-tuition-history') !== -1;
              var btn = document.createElement('button');
              btn.type = 'button';
              btn.className = 'itf-sheet-act' + (isDanger ? ' danger' : (isPrimary ? ' primary' : ''));
              btn.innerHTML = '<i class="' + escT(ico) + '"></i><span>' + escT(lbl) + '</span>';
              btn.addEventListener('click', function(ev) {
                ev.preventDefault();
                ev.stopPropagation();
                closeSheet();
                setTimeout(function() {
                  if (window.jQuery) window.jQuery(origBtn).trigger('click');
                  else origBtn.click();
                }, 60);
              });
              actWrap.appendChild(btn);
            })(rawBtns[b]);
          }
        }
      };

      var bindTariffTable = function(tableId, kind) {
        var tableEl = document.getElementById(tableId);
        if (!tableEl) return null;
        var parentBox = tableEl.closest('.table-responsive') || tableEl.parentNode;
        var cardsWrap = document.createElement('div');
        cardsWrap.id = 'itf-cards-' + tableId;
        cardsWrap.className = 'itf-cards-list';
        if (parentBox && parentBox.parentNode) {
          parentBox.parentNode.insertBefore(cardsWrap, parentBox);
        }

        var render = function() {
          var tbody = tableEl.querySelector('tbody');
          if (!tbody) return;
          var ths = tableEl.querySelectorAll('thead > tr > th');
          var headers = [];
          for (var h = 0; h < ths.length; h++) {
            headers.push({ txt: cleanT(ths[h]).toLowerCase(), cls: (ths[h].className || '').toLowerCase() });
          }

          var rows = [];
          for (var r = 0; r < tbody.children.length; r++) {
            var tr = tbody.children[r];
            if (tr.tagName === 'TR' && !tr.classList.contains('child')) rows.push(tr);
          }

          cardsWrap.innerHTML = '';
          if (!rows.length || tbody.querySelector('.dataTables_empty')) {
            cardsWrap.innerHTML = '<div style="text-align:center;padding:24px 12px;color:#64748B;font-size:13px;font-weight:700;background:#FFFFFF;border-radius:16px;">Məlumat tapılmadı</div>';
            return;
          }

          for (var i = 0; i < rows.length; i++) {
            (function(row) {
              var tds = [];
              for (var c = 0; c < row.children.length; c++) {
                if (row.children[c].tagName === 'TD') tds.push(row.children[c]);
              }
              if (tds.length < 3) return;

              var hasCb = tds[0] && (tds[0].classList.contains('col-checkbox') || !!tds[0].querySelector('input[type="checkbox"]'));
              var off = hasCb ? 1 : 0;

              var findCol = function(matchers, fb) {
                for (var hi = 0; hi < headers.length && hi < tds.length; hi++) {
                  for (var mi = 0; mi < matchers.length; mi++) {
                    if (headers[hi].cls.indexOf(matchers[mi]) !== -1 || headers[hi].txt.indexOf(matchers[mi]) !== -1) {
                      return tds[hi];
                    }
                  }
                }
                return typeof fb === 'number' && tds[fb] ? tds[fb] : null;
              };

              var actionCol = null;
              for (var ai = 0; ai < tds.length; ai++) {
                if (tds[ai].classList.contains('actions-column')) { actionCol = tds[ai]; break; }
              }
              if (!actionCol) actionCol = tds[tds.length - 1];

              var title = '';
              var price = '';
              var chips = [];
              var primaryOrigBtn = null;
              var primaryLbl = '';
              var primaryIco = '';

              if (kind === 'tuition') {
                var year = cleanT(findCol(['academic_year', 'tədris ili', 'akademik'], off));
                var filial = cleanT(findCol(['filial'], off + 2));
                var grade = cleanT(findCol(['grade_level', 'sinif', 'pillə'], off + 3)) || 'Tarif';
                var lang = cleanT(findCol(['grade_language', 'dil'], off + 4));
                var fType = cleanT(findCol(['col-type', 'növ'], off + 5));
                price = cleanT(findCol(['amount', 'məbləğ'], off + 6)) || '0.00 AZN';
                title = grade;
                if (fType) chips.push('<span class="itf-chip blue">' + escT(fType) + '</span>');
                if (lang) chips.push('<span class="itf-chip">' + escT(lang) + '</span>');
                if (filial) chips.push('<span class="itf-chip">' + escT(filial) + '</span>');
                if (year) chips.push('<span class="itf-chip amber">' + escT(year) + '</span>');
                primaryOrigBtn = actionCol ? actionCol.querySelector('.btn-tuition-history') : null;
                primaryLbl = 'Tarixçə';
                primaryIco = 'fas fa-history';
              } else if (kind === 'uniform') {
                var uYear = cleanT(findCol(['academic_year', 'il'], off));
                var uFilial = cleanT(findCol(['filial'], off + 1));
                var uCat = cleanT(findCol(['category', 'kateqoriya'], off + 2)) || 'Məktəb forması';
                var uSleeve = cleanT(findCol(['sleeve', 'qol'], off + 3));
                var uGender = cleanT(findCol(['gender', 'cins'], off + 4));
                var uSize = cleanT(findCol(['size', 'ölçü'], off + 5));
                price = cleanT(findCol(['amount', 'məbləğ'], off + 6)) || '0.00 AZN';
                title = uCat;
                if (uGender && uGender !== '-') chips.push('<span class="itf-chip blue">' + escT(uGender) + '</span>');
                if (uSleeve && uSleeve !== '-') chips.push('<span class="itf-chip">' + escT(uSleeve) + '</span>');
                if (uSize && uSize !== '-') chips.push('<span class="itf-chip amber">Ölçü: ' + escT(uSize) + '</span>');
                if (uFilial) chips.push('<span class="itf-chip">' + escT(uFilial) + '</span>');
                if (uYear) chips.push('<span class="itf-chip">' + escT(uYear) + '</span>');
                primaryOrigBtn = actionCol ? actionCol.querySelector('.edit') : null;
                primaryLbl = 'Düzəliş et';
                primaryIco = 'fas fa-edit';
              } else {
                var cName = cleanT(findCol(['col-name', 'dərnəyin adı', 'ad'], off)) || 'Dərnək';
                var cTeacher = cleanT(findCol(['teacher', 'müəllim'], off + 1));
                var cFilial = cleanT(findCol(['filial'], off + 3));
                var cCount = cleanT(findCol(['students_count', 'şagird'], off + 4));
                price = cleanT(findCol(['price', 'qiymət'], off + 5)) || '0.00 AZN';
                var cStatus = cleanT(findCol(['is_active', 'status'], off + 6));
                title = cName;
                if (cStatus) chips.push('<span class="itf-chip ' + (cStatus.toLowerCase().indexOf('aktiv') !== -1 && cStatus.toLowerCase().indexOf('de') === -1 ? 'green' : 'red') + '">' + escT(cStatus) + '</span>');
                if (cCount) chips.push('<span class="itf-chip blue">' + escT(cCount) + '</span>');
                if (cTeacher && cTeacher !== '-') chips.push('<span class="itf-chip"><i class="fas fa-chalkboard-teacher"></i>' + escT(cTeacher) + '</span>');
                if (cFilial) chips.push('<span class="itf-chip">' + escT(cFilial) + '</span>');
                primaryOrigBtn = actionCol ? actionCol.querySelector('.edit') : null;
                primaryLbl = 'Qiyməti Dəyiş';
                primaryIco = 'fas fa-edit';
              }

              var chipsHtml = chips.join('');
              var card = document.createElement('div');
              card.className = 'itf-card';
              card.innerHTML = '<div class="itf-card-top">'
                +   '<div class="itf-card-title">' + escT(title) + '</div>'
                +   '<div class="itf-price-pill">' + escT(price) + '</div>'
                + '</div>'
                + '<div class="itf-chips">' + chipsHtml + '</div>'
                + '<div class="itf-foot">'
                +   (primaryOrigBtn ? '<button type="button" class="itf-foot-btn primary js-itf-primary"><i class="' + escT(primaryIco) + '"></i><span>' + escT(primaryLbl) + '</span></button>' : '')
                +   '<button type="button" class="itf-foot-btn js-itf-actions"><i class="fas fa-ellipsis-h"></i><span>Əməliyyatlar</span></button>'
                + '</div>';

              var pBtn = card.querySelector('.js-itf-primary');
              if (pBtn && primaryOrigBtn) {
                pBtn.addEventListener('click', function(ev) {
                  ev.preventDefault();
                  ev.stopPropagation();
                  if (window.jQuery) window.jQuery(primaryOrigBtn).trigger('click');
                  else primaryOrigBtn.click();
                });
              }
              var aBtn = card.querySelector('.js-itf-actions');
              if (aBtn) {
                aBtn.addEventListener('click', function(ev) {
                  ev.preventDefault();
                  ev.stopPropagation();
                  openTariffSheet(title, price, chipsHtml, actionCol);
                });
              }
              card.addEventListener('click', function() {
                openTariffSheet(title, price, chipsHtml, actionCol);
              });
              cardsWrap.appendChild(card);
            })(rows[i]);
          }
        };

        render();
        var tb = tableEl.querySelector('tbody');
        if (tb && typeof MutationObserver !== 'undefined') {
          var obs = new MutationObserver(function() { render(); });
          obs.observe(tb, { childList: true, subtree: true });
        }
        if (window.jQuery) {
          window.jQuery(tableEl).on('draw.dt', function() { render(); });
        }
        return render;
      };

      var renderers = [
        bindTariffTable('tuitions_azerbaijan', 'tuition'),
        bindTariffTable('tuitions_russian', 'tuition'),
        bindTariffTable('tuitions_english', 'tuition'),
        bindTariffTable('uniform_fees_datatable', 'uniform'),
        bindTariffTable('club_fees_datatable', 'club')
      ];

      // Search filters all currently rendered tariff cards
      var searchInput = document.getElementById('itf-search-input');
      if (searchInput) {
        searchInput.addEventListener('input', function() {
          var q = (searchInput.value || '').trim().toLowerCase();
          var cards = document.querySelectorAll('.idrak-tuition-page .itf-card');
          for (var ci = 0; ci < cards.length; ci++) {
            var txt = (cards[ci].textContent || '').toLowerCase();
            cards[ci].style.display = (!q || txt.indexOf(q) !== -1) ? '' : 'none';
          }
        });
      }

      var onTabSwitch = function() {
        setTimeout(function() {
          syncAddButtonVisibility();
          for (var ri = 0; ri < renderers.length; ri++) {
            if (typeof renderers[ri] === 'function') {
              try { renderers[ri](); } catch (re) {}
            }
          }
        }, 160);
      };
      feeTabs.addEventListener('shown.bs.tab', onTabSwitch);
      feeTabs.addEventListener('click', onTabSwitch);
      if (langTabs) {
        langTabs.addEventListener('shown.bs.tab', onTabSwitch);
        langTabs.addEventListener('click', onTabSwitch);
      }
      syncAddButtonVisibility();
    }
  } catch (tfe) {}
`;
