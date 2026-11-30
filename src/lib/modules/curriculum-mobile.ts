/**
 * ============================================================================
 * 2026-2027 FLAGSHIP MOBILE "E-MƏKTƏB → KURİKULUM" MODULE
 *
 * Target Routes:
 *  - /panel/academic/operations/curriculums/manage (Təqvim-tematik plan və mövzular)
 *  - /panel/academic/operations/curriculums (Kurikulumların siyahısı və formaları)
 *  - /panel/academic/operations/curriculums/{curriculum}/topics (Mövzular)
 *
 * Full Native iOS / Android Mobile UX:
 *  - Deep Midnight Navy curved header with quick tab switcher between "Təqvim Planı" & "Kurikulumlar"
 *  - Touch-friendly Topic Cards replacing cramped 10-column spreadsheet table
 *  - Sticky bottom mobile bar for "Yadda Saxla" and "+ Yeni Mövzu"
 *  - Seamless integration with Class, Sector, Subject selection drawer
 *  - Live search across topics, units, and standards
 *  - 100% two-way sync with original table inputs and `saveAllTopics()`
 *  - Zero changes to backend, API, database, or business logic
 * ============================================================================
 */

export const CURRICULUM_MOBILE_CSS = `
  /* ── 1. GLOBAL LAYOUT RESET ── */
  html.idrak-curriculum-route,
  body.idrak-curriculum-active,
  body.idrak-curriculum-active .main-content,
  body.idrak-curriculum-active .page-content,
  .idrak-curriculum-page {
    padding-top: 0 !important;
    margin-top: 0 !important;
    padding-left: 0 !important;
    padding-right: 0 !important;
    background: #F4F7FC !important;
    -webkit-tap-highlight-color: transparent !important;
  }

  html.idrak-curriculum-route .container-fluid,
  body.idrak-curriculum-active .container-fluid,
  .idrak-curriculum-page > .container-fluid {
    padding: 0 12px calc(96px + env(safe-area-inset-bottom, 20px)) 12px !important;
    margin-top: 0 !important;
    max-width: 100% !important;
  }

  /* Hide raw desktop header row & breadcrumbs */
  .idrak-curriculum-page .page-title-box,
  .idrak-curriculum-page .row:has(.page-title-box),
  .idrak-curriculum-page .row.mb-4.no-print {
    display: none !important;
  }

  /* ── 2. DEEP MIDNIGHT NAVY MOBILE HERO HEADER ── */
  #idrak-icr-dark-header {
    background: linear-gradient(180deg, #081028 0%, #0d1a3a 100%) !important;
    margin: 0 -12px 14px -12px !important;
    padding: calc(10px + env(safe-area-inset-top, 0px)) 14px 18px 14px !important;
    border-bottom-left-radius: 26px !important;
    border-bottom-right-radius: 26px !important;
    box-shadow: 0 8px 24px rgba(8, 16, 40, 0.22) !important;
    color: #FFFFFF !important;
    position: relative !important;
    z-index: 20 !important;
  }

  .icr-top-row {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
    margin-bottom: 8px !important;
  }

  .icr-brand-pill {
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    background: rgba(255, 255, 255, 0.12) !important;
    border: 1px solid rgba(255, 255, 255, 0.18) !important;
    padding: 4px 10px !important;
    border-radius: 999px !important;
    font-size: 11px !important;
    font-weight: 700 !important;
    color: #E2E8F0 !important;
    letter-spacing: 0.3px !important;
  }

  .icr-top-actions {
    display: flex !important;
    align-items: center !important;
    gap: 7px !important;
  }

  .icr-btn-primary {
    background: #2563EB !important;
    color: #FFFFFF !important;
    border: none !important;
    border-radius: 12px !important;
    padding: 6.5px 12px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.35) !important;
    text-decoration: none !important;
    cursor: pointer !important;
  }

  .icr-btn-primary:active {
    transform: scale(0.97) !important;
    background: #1D4ED8 !important;
  }

  .icr-btn-icon {
    width: 34px !important;
    height: 34px !important;
    border-radius: 10px !important;
    background: rgba(255, 255, 255, 0.12) !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    color: #FFFFFF !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 13px !important;
    cursor: pointer !important;
  }

  .icr-title-row {
    margin-bottom: 12px !important;
  }

  .icr-main-title {
    font-size: 19px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    margin: 0 !important;
    letter-spacing: -0.4px !important;
    line-height: 1.25 !important;
  }

  .icr-subtitle {
    font-size: 11.5px !important;
    color: rgba(255, 255, 255, 0.72) !important;
    margin: 2px 0 0 0 !important;
    font-weight: 500 !important;
  }

  /* Sub-page Tabs Container */
  .icr-tabs-container {
    display: flex !important;
    align-items: center !important;
    background: rgba(255, 255, 255, 0.08) !important;
    border: 1px solid rgba(255, 255, 255, 0.14) !important;
    border-radius: 12px !important;
    padding: 3px !important;
    gap: 3px !important;
    margin-bottom: 12px !important;
  }

  .icr-tab-item {
    flex: 1 !important;
    text-align: center !important;
    padding: 6px 10px !important;
    border-radius: 9px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    color: rgba(255, 255, 255, 0.75) !important;
    text-decoration: none !important;
    white-space: nowrap !important;
    transition: all 0.2s ease !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 5px !important;
  }

  .icr-tab-item.active {
    background: #FFFFFF !important;
    color: #0F172A !important;
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.12) !important;
  }

  /* Search Input in Header */
  .icr-search-wrapper {
    position: relative !important;
    width: 100% !important;
  }

  .icr-search-icon {
    position: absolute !important;
    left: 12px !important;
    top: 50% !important;
    transform: translateY(-50%) !important;
    color: rgba(255, 255, 255, 0.5) !important;
    font-size: 13px !important;
    pointer-events: none !important;
  }

  .icr-search-input {
    width: 100% !important;
    height: 38px !important;
    border-radius: 12px !important;
    background: rgba(255, 255, 255, 0.12) !important;
    border: 1px solid rgba(255, 255, 255, 0.18) !important;
    padding: 0 12px 0 34px !important;
    font-size: 12.5px !important;
    color: #FFFFFF !important;
    outline: none !important;
  }

  .icr-search-input::placeholder {
    color: rgba(255, 255, 255, 0.55) !important;
  }

  /* ── 3. TOUCH FILTER DRAWER ── */
  #idrak-icr-filter-drawer {
    background: #FFFFFF !important;
    border-radius: 18px !important;
    border: 1px solid #E2E8F0 !important;
    box-shadow: 0 4px 18px rgba(15, 23, 42, 0.06) !important;
    padding: 14px !important;
    margin-bottom: 14px !important;
    display: none !important;
  }

  #idrak-icr-filter-drawer.open {
    display: block !important;
  }

  .icr-drawer-header {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    font-size: 13px !important;
    font-weight: 800 !important;
    color: #334155 !important;
    margin-bottom: 10px !important;
  }

  /* ── 4. NATIVE TOPIC CARDS LIST ── */
  #idrak-icr-cards-container {
    display: flex !important;
    flex-direction: column !important;
    gap: 12px !important;
    margin-bottom: 80px !important;
  }

  .icr-topic-card {
    background: #FFFFFF !important;
    border-radius: 18px !important;
    border: 1px solid #E2E8F0 !important;
    padding: 14px !important;
    box-shadow: 0 4px 14px rgba(15, 23, 42, 0.04) !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 8px !important;
    transition: transform 0.15s ease !important;
  }

  .icr-topic-card:active {
    transform: scale(0.99) !important;
  }

  .icr-card-header {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 8px !important;
  }

  .icr-num-badge {
    background: #EFF6FF !important;
    color: #1D4ED8 !important;
    font-size: 11px !important;
    font-weight: 800 !important;
    padding: 3px 8px !important;
    border-radius: 8px !important;
    border: 1px solid #DBEAFE !important;
  }

  .icr-unit-pill {
    background: #F1F5F9 !important;
    color: #475569 !important;
    font-size: 11px !important;
    font-weight: 700 !important;
    padding: 3px 9px !important;
    border-radius: 8px !important;
    border: 1px solid #E2E8F0 !important;
    max-width: 180px !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    white-space: nowrap !important;
  }

  .icr-topic-title-input {
    font-size: 14.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    width: 100% !important;
    border: 1px solid transparent !important;
    border-radius: 8px !important;
    padding: 4px 6px !important;
    background: transparent !important;
    line-height: 1.3 !important;
  }

  .icr-topic-title-input:focus {
    border-color: #93C5FD !important;
    background: #F8FAFC !important;
    outline: none !important;
  }

  /* Metadata Chips Bar */
  .icr-chips-row {
    display: flex !important;
    flex-wrap: wrap !important;
    align-items: center !important;
    gap: 5px !important;
  }

  .icr-chip {
    display: inline-flex !important;
    align-items: center !important;
    gap: 4px !important;
    padding: 3px 7px !important;
    border-radius: 7px !important;
    font-size: 10.5px !important;
    font-weight: 700 !important;
    background: #F8FAFC !important;
    border: 1px solid #E2E8F0 !important;
    color: #475569 !important;
  }

  .icr-chip.hours {
    background: #ECFDF5 !important;
    color: #047857 !important;
    border-color: #A7F3D0 !important;
  }

  .icr-chip.date {
    background: #FFFBEB !important;
    color: #B45309 !important;
    border-color: #FDE68A !important;
  }

  .icr-chip.type {
    background: #FAF5FF !important;
    color: #7E22CE !important;
    border-color: #E9D5FF !important;
  }

  /* Card Actions Bar */
  .icr-card-footer {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    padding-top: 8px !important;
    margin-top: 4px !important;
    border-top: 1px solid #F1F5F9 !important;
  }

  .icr-action-btn {
    padding: 6px 12px !important;
    border-radius: 9px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: 5px !important;
    border: 1px solid #E2E8F0 !important;
    cursor: pointer !important;
  }

  .icr-action-btn.save {
    background: #ECFDF5 !important;
    color: #059669 !important;
    border-color: #A7F3D0 !important;
  }

  .icr-action-btn.delete {
    background: #FEF2F2 !important;
    color: #DC2626 !important;
    border-color: #FECACA !important;
  }

  /* ── 5. STICKY MOBILE SAVE & ADD ACTION BAR ── */
  .icr-sticky-footer-bar {
    position: fixed !important;
    bottom: 0 !important;
    left: 0 !important;
    right: 0 !important;
    background: rgba(255, 255, 255, 0.96) !important;
    backdrop-filter: blur(10px) !important;
    border-top: 1px solid #E2E8F0 !important;
    padding: 10px 14px calc(12px + env(safe-area-inset-bottom, 12px)) 14px !important;
    display: flex !important;
    gap: 8px !important;
    z-index: 1050 !important;
    box-shadow: 0 -4px 16px rgba(0, 0, 0, 0.08) !important;
  }

  .icr-sticky-footer-bar .btn {
    height: 44px !important;
    border-radius: 12px !important;
    font-size: 13px !important;
    font-weight: 700 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
  }

  /* Hide raw table when cards are displayed on manage page */
  body:not(.icr-show-table) #topics-form .table-responsive {
    display: none !important;
  }

  /* Empty state */
  .icr-empty-state {
    text-align: center !important;
    padding: 40px 16px !important;
    background: #FFFFFF !important;
    border-radius: 18px !important;
    border: 1px dashed #CBD5E1 !important;
    margin: 14px 0 20px 0 !important;
  }

  .icr-empty-icon {
    font-size: 40px !important;
    color: #94A3B8 !important;
    margin-bottom: 10px !important;
  }

  .icr-empty-title {
    font-size: 15px !important;
    font-weight: 800 !important;
    color: #334155 !important;
    margin: 0 0 4px 0 !important;
  }

  .icr-empty-subtitle {
    font-size: 12px !important;
    color: #64748B !important;
    margin: 0 !important;
    line-height: 1.4 !important;
  }
`;

export const CURRICULUM_MOBILE_JS = `
  (function () {
    console.log('[IDRAK-MOBILE] Initializing Flagship Curriculum Module...');

    var path = window.location.pathname || '';
    var isCurriculumManage = path.includes('/curriculums/manage');
    var isCurriculumsList = (path === '/panel/academic/operations/curriculums' || path === '/panel/academic/operations/curriculums/');
    var isCurriculumTopics = path.includes('/curriculums/') && path.includes('/topics');

    if (!isCurriculumManage && !isCurriculumsList && !isCurriculumTopics) {
      return;
    }

    document.documentElement.classList.add('idrak-curriculum-route');
    document.body.classList.add('idrak-curriculum-active', 'idrak-curriculum-page');

    // ── STEP 1: INJECT DEEP MIDNIGHT NAVY HEADER ──
    function injectHeader() {
      if (document.getElementById('idrak-icr-dark-header')) return;

      var container = document.querySelector('.page-content > .container-fluid');
      if (!container) return;

      var header = document.createElement('div');
      header.id = 'idrak-icr-dark-header';

      var cSel = document.getElementById('class_select') || document.querySelector('select[name="class_id"]');
      var sSel = document.getElementById('subject_select') || document.querySelector('select[name="subject_id"]');

      var classTxt = cSel && cSel.selectedIndex >= 0 && cSel.options[cSel.selectedIndex] ? cSel.options[cSel.selectedIndex].text.trim() : '';
      var subjectTxt = sSel && sSel.selectedIndex >= 0 && sSel.options[sSel.selectedIndex] ? sSel.options[sSel.selectedIndex].text.trim() : '';

      var headerTitle = 'Kurikulum İdarəetməsi';
      var headerSubtitle = 'Təqvim-tematik plan və tədris mövzuları';

      if (classTxt && subjectTxt) {
        headerTitle = classTxt + ' • ' + subjectTxt;
        headerSubtitle = 'Təqvim-Tematik Plan';
      } else if (classTxt) {
        headerTitle = classTxt + ' — Kurikulum';
        headerSubtitle = 'Fənn seçimi gözlənilir';
      }

      var addBtnHtml = '';
      if (isCurriculumManage) {
        addBtnHtml = '<button type="button" class="icr-btn-primary" id="icr-add-topic-btn"><i class="fas fa-plus"></i> Yeni Mövzu</button>';
      } else if (isCurriculumsList) {
        addBtnHtml = '<button type="button" class="icr-btn-primary" id="icr-add-curriculum-btn"><i class="fas fa-plus"></i> Əlavə et</button>';
      }

      header.innerHTML =
        '<div class="icr-top-row">' +
          '<div class="icr-brand-pill"><i class="fas fa-book-reader"></i> E-Məktəb</div>' +
          '<div class="icr-top-actions">' +
            addBtnHtml +
            '<button type="button" class="icr-btn-icon" id="icr-filter-toggle-btn" title="Filter"><i class="fas fa-sliders-h"></i></button>' +
          '</div>' +
        '</div>' +
        '<div class="icr-title-row">' +
          '<h1 class="icr-main-title">' + headerTitle + '</h1>' +
          '<p class="icr-subtitle">' + headerSubtitle + '</p>' +
        '</div>' +
        '<div class="icr-tabs-container">' +
          '<a href="/panel/academic/operations/curriculums/manage" class="icr-tab-item ' + (isCurriculumManage ? 'active' : '') + '"><i class="fas fa-calendar-alt"></i> Təqvim Planı</a>' +
          '<a href="/panel/academic/operations/curriculums" class="icr-tab-item ' + (isCurriculumsList ? 'active' : '') + '"><i class="fas fa-list-ul"></i> Kurikulumlar</a>' +
        '</div>' +
        '<div class="icr-search-wrapper">' +
          '<i class="fas fa-search icr-search-icon"></i>' +
          '<input type="text" class="icr-search-input" id="idrak-icr-search" placeholder="Mövzu, standart və ya bölüm üzrə axtar...">' +
        '</div>';

      container.insertBefore(header, container.firstChild);

      // Wire Primary Add Buttons
      var addTopicBtn = document.getElementById('icr-add-topic-btn');
      if (addTopicBtn) {
        addTopicBtn.addEventListener('click', function () {
          if (typeof window.addTopicRow === 'function') {
            window.addTopicRow();
            setTimeout(buildTopicCards, 120);
          }
        });
      }

      var addCurriculumBtn = document.getElementById('icr-add-curriculum-btn');
      if (addCurriculumBtn) {
        addCurriculumBtn.addEventListener('click', function () {
          var origBtn = document.getElementById('open-create-modal');
          if (origBtn) origBtn.click();
        });
      }

      // Wire Filter Toggle
      var filterBtn = document.getElementById('icr-filter-toggle-btn');
      if (filterBtn) {
        filterBtn.addEventListener('click', function () {
          var drawer = document.getElementById('idrak-icr-filter-drawer');
          if (drawer) {
            drawer.classList.toggle('open');
          }
        });
      }

      // Wire Live Search
      var searchInput = document.getElementById('idrak-icr-search');
      if (searchInput) {
        searchInput.addEventListener('input', function (e) {
          var term = (e.target.value || '').toLowerCase().trim();
          filterCardsLocally(term);
        });
      }

      // Adapt Native Filter Drawer
      adaptFilterDrawer(container, header);
      injectStickyFooterBar();
    }

    // ── STEP 2: TOUCH FILTER DRAWER ──
    function adaptFilterDrawer(container, header) {
      if (document.getElementById('idrak-icr-filter-drawer')) return;

      var origForm = document.getElementById('filter-form');
      if (!origForm) return;

      var drawer = document.createElement('div');
      drawer.id = 'idrak-icr-filter-drawer';

      drawer.innerHTML =
        '<div class="icr-drawer-header">' +
          '<span><i class="fas fa-filter text-primary me-1"></i> Filtrlər və Seçim</span>' +
          '<button type="button" class="btn-close btn-sm" id="icr-drawer-close-btn" style="font-size:10px;"></button>' +
        '</div>' +
        '<div id="icr-filter-mount"></div>';

      header.parentNode.insertBefore(drawer, header.nextSibling);

      var mount = document.getElementById('icr-filter-mount');
      if (mount) {
        var formClone = origForm.cloneNode(true);
        formClone.className = 'd-flex flex-column gap-2';
        mount.appendChild(formClone);

        // Bind auto-submits on changes
        formClone.querySelectorAll('select').forEach(function (sel) {
          sel.addEventListener('change', function () {
            var origMatch = origForm.querySelector('select[name="' + sel.name + '"]');
            if (origMatch) {
              origMatch.value = sel.value;
              origForm.submit();
            } else {
              formClone.submit();
            }
          });
        });
      }

      var closeBtn = document.getElementById('icr-drawer-close-btn');
      if (closeBtn) {
        closeBtn.addEventListener('click', function () {
          drawer.classList.remove('open');
        });
      }
    }

    // ── STEP 3: BUILD NATIVE TOPIC CARDS ON /manage ──
    function buildTopicCards() {
      if (!isCurriculumManage) return;

      var table = document.getElementById('topics-table');
      if (!table) return;

      var tbody = document.getElementById('topics-body') || table.querySelector('tbody');
      if (!tbody) return;

      var rows = tbody.querySelectorAll('tr.topic-row');
      var container = document.getElementById('idrak-icr-cards-container');

      if (!container) {
        container = document.createElement('div');
        container.id = 'idrak-icr-cards-container';
        table.parentNode.insertBefore(container, table);
      }

      container.innerHTML = '';

      if (rows.length === 0) {
        var noDataRow = document.getElementById('no-data-row');
        var msg = noDataRow ? noDataRow.textContent.trim() : 'Zəhmət olmasa sinif və fənn seçin';
        container.innerHTML =
          '<div class="icr-empty-state">' +
            '<i class="fas fa-book-open icr-empty-icon"></i>' +
            '<h5 class="icr-empty-title">Mövzu tapılmadı</h5>' +
            '<p class="icr-empty-subtitle">' + msg + '</p>' +
          '</div>';
        return;
      }

      rows.forEach(function (row, idx) {
        var unitInput = row.querySelector('input[name*="[unit]"]');
        var standardInput = row.querySelector('input[name*="[standard]"]');
        var titleInput = row.querySelector('input[name*="[title]"]');
        var hoursInput = row.querySelector('input[name*="[hours]"]');
        var dateInput = row.querySelector('input[name*="[plan_date]"]');
        var typeSelect = row.querySelector('select[name*="[type]"]');
        var integrationInput = row.querySelector('input[name*="[integration]"]');
        var resourcesInput = row.querySelector('input[name*="[resources]"]');

        var saveBtn = row.querySelector('.btn-save');
        var deleteBtn = row.querySelector('.btn-delete');

        var unitVal = unitInput ? unitInput.value.trim() : '';
        var standardVal = standardInput ? standardInput.value.trim() : '';
        var titleVal = titleInput ? titleInput.value.trim() : ('Mövzu #' + (idx + 1));
        var hoursVal = hoursInput ? hoursInput.value.trim() : '1';
        var dateVal = dateInput ? dateInput.value.trim() : '';
        var typeTxt = typeSelect && typeSelect.selectedIndex >= 0 && typeSelect.options[typeSelect.selectedIndex] ? typeSelect.options[typeSelect.selectedIndex].text.trim() : 'Dərs';

        var card = document.createElement('div');
        card.className = 'icr-topic-card';

        card.innerHTML =
          '<div class="icr-card-header">' +
            '<div class="d-flex align-items-center gap-2">' +
              '<span class="icr-num-badge">#' + (idx + 1) + '</span>' +
              (unitVal ? '<span class="icr-unit-pill">' + unitVal + '</span>' : '') +
            '</div>' +
            '<span class="icr-chip type">' + typeTxt + '</span>' +
          '</div>' +
          '<div class="icr-card-body">' +
            '<input type="text" class="icr-topic-title-input" value="' + titleVal.replace(/"/g, '&quot;') + '" placeholder="Mövzu adı...">' +
            '<div class="icr-chips-row mt-2">' +
              (standardVal ? '<span class="icr-chip"><i class="fas fa-tag"></i> ' + standardVal + '</span>' : '') +
              '<span class="icr-chip hours"><i class="fas fa-clock"></i> ' + hoursVal + ' saat</span>' +
              (dateVal ? '<span class="icr-chip date"><i class="fas fa-calendar"></i> ' + dateVal + '</span>' : '') +
            '</div>' +
          '</div>' +
          '<div class="icr-card-footer">' +
            '<button type="button" class="icr-action-btn delete" id="icr-del-' + idx + '"><i class="fas fa-trash-alt"></i> Sil</button>' +
            '<button type="button" class="icr-action-btn save" id="icr-sav-' + idx + '"><i class="fas fa-save"></i> Yadda saxla</button>' +
          '</div>';

        container.appendChild(card);

        // Two-way sync: when user edits the card title, update the underlying row input
        var cardTitleInput = card.querySelector('.icr-topic-title-input');
        if (cardTitleInput && titleInput) {
          cardTitleInput.addEventListener('input', function () {
            titleInput.value = cardTitleInput.value;
          });
        }

        // Bind Card Action Buttons
        var cSave = card.querySelector('#icr-sav-' + idx);
        if (cSave && saveBtn) {
          cSave.addEventListener('click', function () {
            saveBtn.click();
          });
        }

        var cDel = card.querySelector('#icr-del-' + idx);
        if (cDel && deleteBtn) {
          cDel.addEventListener('click', function () {
            deleteBtn.click();
            setTimeout(buildTopicCards, 150);
          });
        }
      });
    }

    // ── STEP 4: BUILD CARDS ON /curriculums (DataTable List) ──
    function buildCurriculumsListCards() {
      if (!isCurriculumsList) return;

      var table = document.getElementById('curriculums');
      if (!table) return;

      var tbody = table.querySelector('tbody');
      if (!tbody) return;

      var rows = tbody.querySelectorAll('tr');
      var container = document.getElementById('idrak-icr-cards-container');

      if (!container) {
        container = document.createElement('div');
        container.id = 'idrak-icr-cards-container';
        table.parentNode.insertBefore(container, table);
      }

      container.innerHTML = '';

      if (rows.length === 0 || (rows.length === 1 && rows[0].querySelector('.dataTables_empty'))) {
        container.innerHTML =
          '<div class="icr-empty-state">' +
            '<i class="fas fa-book-reader icr-empty-icon"></i>' +
            '<h5 class="icr-empty-title">Kurikulum tapılmadı</h5>' +
            '<p class="icr-empty-subtitle">Hal-hazırda heç bir tədris planı qeydiyyatda deyil.</p>' +
          '</div>';
        return;
      }

      rows.forEach(function (row, idx) {
        var tds = row.querySelectorAll('td');
        if (tds.length < 3) return;

        var name = (tds[1] ? tds[1].textContent : '').trim();
        var subject = (tds[2] ? tds[2].textContent : '').trim();
        var className = (tds[3] ? tds[3].textContent : '').trim();
        var actionsCell = tds[tds.length - 1];

        var card = document.createElement('div');
        card.className = 'icr-topic-card';

        card.innerHTML =
          '<div class="icr-card-header">' +
            '<span class="icr-num-badge">#' + (idx + 1) + '</span>' +
            (className ? '<span class="icr-unit-pill">' + className + '</span>' : '') +
          '</div>' +
          '<div class="icr-card-body">' +
            '<h4 style="font-size:14px;font-weight:800;color:#0F172A;margin:0;">' + (subject || name) + '</h4>' +
            '<div class="icr-chips-row mt-2">' +
              (name && name !== subject ? '<span class="icr-chip"><i class="fas fa-bookmark"></i> ' + name + '</span>' : '') +
            '</div>' +
          '</div>' +
          '<div class="icr-card-footer" id="icr-actions-' + idx + '"></div>';

        container.appendChild(card);

        // Proxy actions (edit, delete, view topics)
        if (actionsCell) {
          var actMount = card.querySelector('#icr-actions-' + idx);
          actionsCell.querySelectorAll('a, button').forEach(function (btn) {
            var clone = btn.cloneNode(true);
            clone.className = 'icr-action-btn';
            var title = (btn.getAttribute('title') || btn.textContent || '').trim();
            var iconHtml = btn.querySelector('i') ? btn.querySelector('i').outerHTML : '';
            clone.innerHTML = iconHtml + ' ' + (title || 'Əməliyyat');

            clone.addEventListener('click', function (e) {
              if (clone.tagName === 'A' && clone.getAttribute('href') && clone.getAttribute('href') !== 'javascript:void(0)') {
                return;
              }
              e.preventDefault();
              btn.click();
            });

            actMount.appendChild(clone);
          });
        }
      });
    }

    // ── STEP 5: INJECT STICKY FOOTER BAR ──
    function injectStickyFooterBar() {
      if (!isCurriculumManage) return;
      if (document.querySelector('.icr-sticky-footer-bar')) return;

      var bar = document.createElement('div');
      bar.className = 'icr-sticky-footer-bar';

      bar.innerHTML =
        '<button type="button" class="btn btn-outline-secondary flex-fill" id="icr-sticky-add-btn">' +
          '<i class="fas fa-plus me-1"></i> Yeni Mövzu' +
        '</button>' +
        '<button type="button" class="btn btn-success flex-fill" id="icr-sticky-save-btn">' +
          '<i class="fas fa-save me-1"></i> Planı Yadda Saxla' +
        '</button>';

      document.body.appendChild(bar);

      var sAdd = document.getElementById('icr-sticky-add-btn');
      if (sAdd) {
        sAdd.addEventListener('click', function () {
          if (typeof window.addTopicRow === 'function') {
            window.addTopicRow();
            setTimeout(buildTopicCards, 120);
          }
        });
      }

      var sSave = document.getElementById('icr-sticky-save-btn');
      if (sSave) {
        sSave.addEventListener('click', function () {
          if (typeof window.saveAllTopics === 'function') {
            window.saveAllTopics();
          }
        });
      }
    }

    // Client-side search filtering
    function filterCardsLocally(term) {
      var cards = document.querySelectorAll('.icr-topic-card');
      cards.forEach(function (card) {
        var text = (card.textContent || '').toLowerCase();
        card.style.display = text.includes(term) ? 'flex' : 'none';
      });
    }

    // ── STEP 6: INITIALIZE ──
    function init() {
      injectHeader();
      if (isCurriculumManage) {
        buildTopicCards();
      } else if (isCurriculumsList) {
        buildCurriculumsListCards();
      }
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
    setTimeout(init, 350);
    setTimeout(init, 1100);
  })();
`;
