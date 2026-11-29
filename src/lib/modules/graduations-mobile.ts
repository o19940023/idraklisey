/**
 * Məzunlar — Native Mobile Redesign
 * (/panel/academic/graduations)
 *
 * Preserves 100% of real academic year filters, search, pagination,
 * graduation edit modal (#cerate-modal), and permissions.
 */

export const GRADUATIONS_MOBILE_CSS = `
  /* =========================================================
     MƏZUNLAR — NATIVE MOBILE REDESIGN
     ========================================================= */
  body.idrak-graduations-mobile .page-content {
    padding: 8px 12px 92px 12px !important;
  }

  body.idrak-graduations-mobile .grm-hidden-desktop,
  body.idrak-graduations-mobile #students_wrapper {
    display: none !important;
  }

  /* ── Top Header Card ── */
  .grm-header-card {
    background: linear-gradient(135deg, #1E1B4B 0%, #3730A3 100%);
    border-radius: 20px;
    padding: 14px 16px;
    margin-bottom: 10px;
    color: #FFFFFF;
    box-shadow: 0 8px 22px rgba(55, 48, 163, 0.24);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }
  .grm-header-left {
    display: flex;
    align-items: center;
    gap: 11px;
    min-width: 0;
  }
  .grm-header-icon {
    width: 40px;
    height: 40px;
    border-radius: 13px;
    background: rgba(251, 191, 36, 0.2);
    border: 1px solid rgba(251, 191, 36, 0.35);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    color: #FBBF24;
    flex-shrink: 0;
  }
  .grm-header-title {
    font-size: 15.5px;
    font-weight: 800;
    line-height: 1.2;
    color: #FFFFFF;
    margin: 0;
  }
  .grm-header-sub {
    font-size: 11.5px;
    color: rgba(255, 255, 255, 0.8);
    margin-top: 2px;
  }
  .grm-count-pill {
    background: rgba(255, 255, 255, 0.16);
    border: 1px solid rgba(255, 255, 255, 0.24);
    color: #FFFFFF;
    border-radius: 12px;
    padding: 6px 11px;
    font-size: 12px;
    font-weight: 800;
    white-space: nowrap;
  }

  /* ── Search Bar ── */
  .grm-search-wrap {
    position: relative;
    margin-bottom: 9px;
  }
  .grm-search-icon {
    position: absolute;
    left: 13px;
    top: 50%;
    transform: translateY(-50%);
    color: #94A3B8;
    font-size: 13px;
    pointer-events: none;
  }
  .grm-search-input {
    width: 100%;
    height: 42px;
    background: #FFFFFF;
    border: 1px solid #E2E8F0;
    border-radius: 14px;
    padding: 0 36px 0 36px;
    font-size: 13.5px;
    color: #0F172A;
    outline: none;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.03);
  }
  .grm-search-input:focus {
    border-color: #4F46E5;
    box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.12);
  }
  .grm-search-clear {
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
  .grm-search-clear.visible {
    display: flex;
  }

  /* ── Horizontal Scrollable Year Pills ── */
  .grm-years-strip {
    display: flex;
    align-items: center;
    gap: 6px;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    padding: 2px 1px 8px 1px;
    scrollbar-width: none;
  }
  .grm-years-strip::-webkit-scrollbar {
    display: none;
  }
  .grm-year-pill {
    padding: 7px 12px;
    border-radius: 20px;
    background: #FFFFFF;
    border: 1px solid #E2E8F0;
    color: #475569;
    font-size: 12px;
    font-weight: 700;
    white-space: nowrap;
    flex-shrink: 0;
  }
  .grm-year-pill.active {
    background: #3730A3;
    border-color: #3730A3;
    color: #FFFFFF;
    box-shadow: 0 4px 12px rgba(55, 48, 163, 0.24);
  }

  /* ── Education Type Quick Filter Strip ── */
  .grm-types-strip {
    display: flex;
    align-items: center;
    gap: 6px;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    padding: 0 1px 10px 1px;
    scrollbar-width: none;
  }
  .grm-types-strip::-webkit-scrollbar {
    display: none;
  }
  .grm-type-chip {
    padding: 5px 10px;
    border-radius: 14px;
    background: #F1F5F9;
    border: 1px solid transparent;
    color: #475569;
    font-size: 11px;
    font-weight: 700;
    white-space: nowrap;
    flex-shrink: 0;
  }
  .grm-type-chip.active {
    background: #EEF2FF;
    border-color: #A5B4FC;
    color: #3730A3;
  }

  /* ── Graduate Cards ── */
  .grm-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .grm-card {
    background: #FFFFFF;
    border-radius: 18px;
    border: 1px solid rgba(15, 23, 42, 0.06);
    box-shadow: 0 4px 14px rgba(15, 23, 42, 0.04);
    padding: 13px 14px;
  }
  .grm-card-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 9px;
  }
  .grm-student-row {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }
  .grm-avatar {
    width: 38px;
    height: 38px;
    border-radius: 12px;
    background: linear-gradient(135deg, #E0E7FF 0%, #EEF2FF 100%);
    color: #3730A3;
    font-size: 13.5px;
    font-weight: 800;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .grm-name {
    font-size: 14px;
    font-weight: 800;
    color: #0F172A;
    line-height: 1.25;
  }
  .grm-subline {
    font-size: 11px;
    color: #64748B;
    margin-top: 2px;
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }
  .grm-class-tag {
    background: #F1F5F9;
    color: #334155;
    padding: 1px 6px;
    border-radius: 6px;
    font-weight: 700;
    font-size: 10.5px;
  }
  .grm-badges-col {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 4px;
    flex-shrink: 0;
  }
  .grm-edu-pill {
    font-size: 10.5px;
    font-weight: 700;
    padding: 3px 8px;
    border-radius: 8px;
    white-space: nowrap;
  }
  .grm-edu-higher { background: #DBEAFE; color: #1D4ED8; }
  .grm-edu-abroad { background: #DCFCE7; color: #15803D; }
  .grm-edu-college { background: #E0F2FE; color: #0369A1; }
  .grm-edu-vocational { background: #FEF3C7; color: #B45309; }
  .grm-edu-none { background: #F1F5F9; color: #64748B; }

  .grm-score-pill {
    font-size: 11px;
    font-weight: 800;
    padding: 2px 8px;
    border-radius: 8px;
    background: #FEF3C7;
    color: #B45309;
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }

  /* ── University & Speciality Info Box ── */
  .grm-uni-box {
    background: #F8FAFC;
    border: 1px solid #EEF2F6;
    border-radius: 12px;
    padding: 9px 11px;
    margin-bottom: 10px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .grm-uni-row {
    display: flex;
    align-items: flex-start;
    gap: 7px;
    font-size: 12px;
    color: #334155;
    line-height: 1.3;
  }
  .grm-uni-row i {
    width: 14px;
    text-align: center;
    margin-top: 2px;
    flex-shrink: 0;
  }

  /* ── Footer Actions ── */
  .grm-card-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding-top: 8px;
    border-top: 1px solid #F1F5F9;
  }
  .grm-btn-detail {
    background: #F1F5F9;
    color: #334155;
    border: none;
    border-radius: 10px;
    padding: 7px 11px;
    font-size: 11.5px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }
  .grm-actions-right {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .grm-act-edit {
    background: #EEF2FF;
    color: #3730A3;
    border: none;
    border-radius: 10px;
    padding: 7px 12px;
    font-size: 11.5px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }
  .grm-act-delete {
    background: #FEE2E2;
    color: #DC2626;
    border: none;
    border-radius: 10px;
    padding: 7px 10px;
    font-size: 11.5px;
    font-weight: 700;
  }

  /* ── Detail Sheet ── */
  .grm-sheet-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(15, 23, 42, 0.52);
    z-index: 1065;
    display: none;
    align-items: flex-end;
    justify-content: center;
  }
  .grm-sheet-backdrop.open {
    display: flex;
  }
  .grm-sheet {
    width: 100%;
    max-width: 520px;
    max-height: 82vh;
    background: #FFFFFF;
    border-top-left-radius: 24px;
    border-top-right-radius: 24px;
    padding: 12px 16px 26px 16px;
    overflow-y: auto;
  }
  .grm-sheet-handle {
    width: 38px;
    height: 4px;
    border-radius: 4px;
    background: #CBD5E1;
    margin: 0 auto 12px auto;
  }
  .grm-kv-row {
    display: flex;
    justify-content: space-between;
    gap: 10px;
    padding: 8px 0;
    border-bottom: 1px solid #F1F5F9;
    font-size: 12.5px;
  }
  .grm-kv-row:last-child {
    border-bottom: none;
  }
  .grm-kv-k { color: #64748B; font-weight: 600; }
  .grm-kv-v { color: #0F172A; font-weight: 700; text-align: right; }

  /* ── Empty & Pagination ── */
  .grm-empty {
    background: #FFFFFF;
    border-radius: 18px;
    padding: 34px 20px;
    text-align: center;
    color: #64748B;
    border: 1px dashed #CBD5E1;
  }
  .grm-pagination {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-top: 12px;
    padding: 6px 2px;
  }
  .grm-page-btn {
    background: #FFFFFF;
    border: 1px solid #E2E8F0;
    border-radius: 11px;
    padding: 8px 14px;
    font-size: 12px;
    font-weight: 700;
    color: #1E293B;
  }
  .grm-page-btn:disabled {
    opacity: 0.45;
  }
  .grm-page-info {
    font-size: 12px;
    font-weight: 700;
    color: #64748B;
  }
`;

export const GRADUATIONS_MOBILE_JS = `
  (function initGraduationsMobile() {
    var path = (window.location.pathname || '').replace(/\\/+$/, '');
    var isGradPage = /^\\/(?:panel|gopanel)\\/academic\\/graduations$/.test(path);
    if (!isGradPage) return;

    document.body.classList.add('idrak-graduations-mobile');

    var wrap = document.getElementById('grad-datatable-wrap');
    var table = document.getElementById('students');
    if (!wrap || !table) return;

    var filterSelect = document.getElementById('grad-year-filter');
    if (filterSelect) {
      var filterCard = filterSelect.closest('.card');
      if (filterCard) filterCard.classList.add('grm-hidden-desktop');
    }
    var tableCard = wrap.closest('.card');
    if (tableCard) tableCard.classList.add('grm-hidden-desktop');

    var activeTypeFilter = 'all';

    var shell = document.getElementById('grm-mobile-shell');
    if (!shell) {
      shell = document.createElement('div');
      shell.id = 'grm-mobile-shell';
      shell.innerHTML =
        '<div class="grm-header-card">' +
          '<div class="grm-header-left">' +
            '<div class="grm-header-icon"><i class="fas fa-graduation-cap"></i></div>' +
            '<div>' +
              '<h4 class="grm-header-title">Məzunlar</h4>' +
              '<div class="grm-header-sub" id="grm-header-sub">Ali məktəb və qəbul nəticələri</div>' +
            '</div>' +
          '</div>' +
          '<span class="grm-count-pill" id="grm-count-pill">0</span>' +
        '</div>' +
        '<div class="grm-search-wrap">' +
          '<i class="fas fa-search grm-search-icon"></i>' +
          '<input type="search" class="grm-search-input" id="grm-search-input" placeholder="Məzun, universitet, ixtisas və ya ölkə axtar...">' +
          '<button type="button" class="grm-search-clear" id="grm-search-clear"><i class="fas fa-times"></i></button>' +
        '</div>' +
        '<div class="grm-years-strip" id="grm-years-strip"></div>' +
        '<div class="grm-types-strip" id="grm-types-strip">' +
          '<button type="button" class="grm-type-chip active" data-type="all">Hamısı</button>' +
          '<button type="button" class="grm-type-chip" data-type="higher">Yerli</button>' +
          '<button type="button" class="grm-type-chip" data-type="abroad">Beynəlxalq</button>' +
          '<button type="button" class="grm-type-chip" data-type="college">Kollec</button>' +
          '<button type="button" class="grm-type-chip" data-type="vocational">Peşə</button>' +
          '<button type="button" class="grm-type-chip" data-type="none">Gözlənilir</button>' +
        '</div>' +
        '<div class="grm-list" id="grm-list"></div>' +
        '<div class="grm-pagination" id="grm-pagination" style="display:none;">' +
          '<button type="button" class="grm-page-btn" id="grm-prev-btn"><i class="fas fa-chevron-left me-1"></i>Əvvəlki</button>' +
          '<span class="grm-page-info" id="grm-page-info">1 / 1</span>' +
          '<button type="button" class="grm-page-btn" id="grm-next-btn">Növbəti<i class="fas fa-chevron-right ms-1"></i></button>' +
        '</div>';

      var container = document.querySelector('.page-content .container-fluid') || document.querySelector('.page-content');
      if (container) container.insertBefore(shell, container.firstChild);
    }

    var sheetBackdrop = document.getElementById('grm-sheet-backdrop');
    if (!sheetBackdrop) {
      sheetBackdrop = document.createElement('div');
      sheetBackdrop.id = 'grm-sheet-backdrop';
      sheetBackdrop.className = 'grm-sheet-backdrop';
      sheetBackdrop.innerHTML = '<div class="grm-sheet" id="grm-sheet-content"></div>';
      document.body.appendChild(sheetBackdrop);
      sheetBackdrop.addEventListener('click', function(e) {
        if (e.target === sheetBackdrop) sheetBackdrop.classList.remove('open');
      });
    }

    function esc(s) {
      return String(s || '').replace(/[&<>"']/g, function(ch) {
        return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch] || ch;
      });
    }

    function triggerControl(orig) {
      if (!orig) return;
      try {
        if (window.$) {
          window.$(orig).trigger('click');
          return;
        }
      } catch (e) {}
      orig.click();
    }

    // Mirror Academic Year quick buttons
    function renderYearPills() {
      var strip = document.getElementById('grm-years-strip');
      if (!strip) return;
      var curYear = new URLSearchParams(window.location.search).get('academic_year_id') || '';
      var html = '<button type="button" class="grm-year-pill' + (!curYear ? ' active' : '') + '" data-year="">Bütün illər</button>';
      document.querySelectorAll('.btn-quick-year').forEach(function(b) {
        var yid = b.getAttribute('data-year-id') || '';
        var txt = b.textContent.trim();
        var isAct = String(curYear) === String(yid);
        html += '<button type="button" class="grm-year-pill' + (isAct ? ' active' : '') + '" data-year="' + esc(yid) + '">' + esc(txt) + '</button>';
      });
      strip.innerHTML = html;
      strip.querySelectorAll('.grm-year-pill').forEach(function(pill) {
        pill.addEventListener('click', function() {
          var yid = pill.getAttribute('data-year');
          var url = new URL(window.location.href);
          if (yid) {
            url.searchParams.set('academic_year_id', yid);
          } else {
            url.searchParams.delete('academic_year_id');
          }
          window.location.href = url.toString();
        });
      });
    }
    renderYearPills();

    // Wire Education Type Quick Chips
    var typesStrip = document.getElementById('grm-types-strip');
    if (typesStrip && !typesStrip.dataset.bound) {
      typesStrip.dataset.bound = '1';
      typesStrip.querySelectorAll('.grm-type-chip').forEach(function(chip) {
        chip.addEventListener('click', function() {
          typesStrip.querySelectorAll('.grm-type-chip').forEach(function(c) { c.classList.remove('active'); });
          chip.classList.add('active');
          activeTypeFilter = chip.getAttribute('data-type') || 'all';
          renderCards();
        });
      });
    }

    // Wire Search
    var searchInput = document.getElementById('grm-search-input');
    var searchClear = document.getElementById('grm-search-clear');
    var sTimer = null;
    if (searchInput && !searchInput.dataset.bound) {
      searchInput.dataset.bound = '1';
      searchInput.addEventListener('input', function() {
        var val = searchInput.value || '';
        if (searchClear) searchClear.classList.toggle('visible', val.length > 0);
        clearTimeout(sTimer);
        sTimer = setTimeout(function() {
          if (window.$ && window.$.fn && window.$.fn.DataTable && window.$.fn.DataTable.isDataTable('#students')) {
            window.$('#students').DataTable().search(val).draw();
          }
        }, 250);
      });
      if (searchClear) {
        searchClear.addEventListener('click', function() {
          searchInput.value = '';
          searchClear.classList.remove('visible');
          if (window.$ && window.$.fn && window.$.fn.DataTable && window.$.fn.DataTable.isDataTable('#students')) {
            window.$('#students').DataTable().search('').draw();
          }
        });
      }
    }

    function detectEduTypeKey(text) {
      var t = (text || '').toLowerCase();
      if (t.indexOf('yerli') !== -1) return 'higher';
      if (t.indexOf('beynəlxalq') !== -1) return 'abroad';
      if (t.indexOf('kollec') !== -1) return 'college';
      if (t.indexOf('peşə') !== -1) return 'vocational';
      return 'none';
    }

    function openDetailSheet(item) {
      var content = document.getElementById('grm-sheet-content');
      if (!content) return;
      content.innerHTML =
        '<div class="grm-sheet-handle"></div>' +
        '<div class="d-flex align-items-center justify-content-between mb-3">' +
          '<div>' +
            '<div style="font-size:16px;font-weight:800;color:#0F172A;">' + esc(item.name) + '</div>' +
            '<div style="font-size:12px;color:#64748B;">Sinif: ' + esc(item.className) + (item.yearTitle ? ' • ' + esc(item.yearTitle) : '') + '</div>' +
          '</div>' +
          '<span class="grm-edu-pill grm-edu-' + item.eduKey + '">' + esc(item.eduLabel) + '</span>' +
        '</div>' +
        '<div class="mb-3">' +
          '<div class="grm-kv-row"><span class="grm-kv-k">Müəssisə</span><span class="grm-kv-v">' + esc(item.institution || '—') + '</span></div>' +
          '<div class="grm-kv-row"><span class="grm-kv-k">İxtisas</span><span class="grm-kv-v">' + esc(item.speciality || '—') + '</span></div>' +
          '<div class="grm-kv-row"><span class="grm-kv-k">Qəbul balı</span><span class="grm-kv-v">' + esc(item.scoreNum > 0 ? item.scoreRaw + ' bal' : '—') + '</span></div>' +
          '<div class="grm-kv-row"><span class="grm-kv-k">Ölkə</span><span class="grm-kv-v">' + esc(item.country || '—') + '</span></div>' +
          '<div class="grm-kv-row"><span class="grm-kv-k">Tarix</span><span class="grm-kv-v">' + esc(item.createdAt || '—') + '</span></div>' +
        '</div>' +
        '<div class="d-flex gap-2">' +
          (item.editBtn ? '<button type="button" class="btn btn-primary flex-fill fw-bold rounded-3 py-2" id="grm-sheet-edit"><i class="fas fa-pen me-1"></i>Düzəliş et</button>' : '') +
          (item.deleteBtn ? '<button type="button" class="btn btn-outline-danger fw-bold rounded-3 py-2 px-3" id="grm-sheet-del"><i class="fas fa-trash"></i></button>' : '') +
        '</div>';

      var eBtn = document.getElementById('grm-sheet-edit');
      if (eBtn && item.editBtn) eBtn.addEventListener('click', function() { sheetBackdrop.classList.remove('open'); triggerControl(item.editBtn); });
      var dBtn = document.getElementById('grm-sheet-del');
      if (dBtn && item.deleteBtn) dBtn.addEventListener('click', function() { sheetBackdrop.classList.remove('open'); triggerControl(item.deleteBtn); });

      sheetBackdrop.classList.add('open');
    }

    function renderCards() {
      var list = document.getElementById('grm-list');
      var countPill = document.getElementById('grm-count-pill');
      var headerSub = document.getElementById('grm-header-sub');
      if (!list) return;

      var rows = table.querySelectorAll('tbody tr');
      var items = [];
      rows.forEach(function(tr) {
        if (tr.querySelector('.dataTables_empty')) return;
        var tds = tr.querySelectorAll('td');
        if (!tds || tds.length < 10) return;

        var offset = tds[0].querySelector('input[type="checkbox"]') ? 1 : 0;
        var name = (tds[offset + 1] ? tds[offset + 1].textContent : '').trim();
        var className = (tds[offset + 2] ? tds[offset + 2].textContent : '—').trim();
        var eduLabel = (tds[offset + 3] ? tds[offset + 3].textContent : '').trim();
        var institution = (tds[offset + 4] ? tds[offset + 4].textContent : '').trim();
        var speciality = (tds[offset + 5] ? tds[offset + 5].textContent : '').trim();
        var scoreRaw = (tds[offset + 6] ? tds[offset + 6].textContent : '').trim();
        var country = (tds[offset + 7] ? tds[offset + 7].textContent : '').trim();
        var yearTitle = (tds[offset + 8] ? tds[offset + 8].textContent : '').trim();
        var createdAt = (tds[offset + 9] ? tds[offset + 9].textContent : '').trim();

        var actionTd = tds[tds.length - 1];
        var editBtn = actionTd ? (actionTd.querySelector('.edit, .open_modal, [data-route]') || actionTd.querySelector('.fa-edit, .fa-pen')?.closest('a,button')) : null;
        var deleteBtn = actionTd ? (actionTd.querySelector('.delete-item') || actionTd.querySelector('.fa-trash, .fa-trash-alt')?.closest('a,button')) : null;

        var eduKey = detectEduTypeKey(eduLabel);
        if (activeTypeFilter !== 'all' && eduKey !== activeTypeFilter) return;

        var scoreNum = parseFloat(scoreRaw.replace(/[^0-9.]/g, '')) || 0;
        var parts = name.split(/\\s+/).filter(Boolean);
        var initials = parts.length >= 2 ? (parts[0][0] + parts[1][0]).toUpperCase() : (name.slice(0, 2).toUpperCase() || 'M');

        items.push({
          name: name || 'Məzun',
          initials: initials,
          className: className || '—',
          eduKey: eduKey,
          eduLabel: eduLabel || 'Gözlənilir',
          institution: institution && institution !== '-' ? institution : '',
          speciality: speciality && speciality !== '-' ? speciality : '',
          scoreRaw: scoreRaw,
          scoreNum: scoreNum,
          country: country && country !== '-' ? country : '',
          yearTitle: yearTitle && yearTitle !== '-' ? yearTitle : '',
          createdAt: createdAt && createdAt !== '-' ? createdAt : '',
          editBtn: editBtn,
          deleteBtn: deleteBtn
        });
      });

      if (countPill) countPill.textContent = items.length + ' məzun';
      if (headerSub) {
        var placed = items.filter(function(x) { return x.eduKey !== 'none'; }).length;
        headerSub.textContent = placed > 0 ? placed + ' ali/orta ixtisas qəbulu' : 'Ali məktəb və qəbul nəticələri';
      }

      if (items.length === 0) {
        list.innerHTML =
          '<div class="grm-empty">' +
            '<i class="fas fa-graduation-cap" style="font-size:28px;color:#94A3B8;margin-bottom:8px;display:block;"></i>' +
            '<div style="font-size:14px;font-weight:700;color:#334155;">Məzun tapılmadı</div>' +
            '<div style="font-size:12px;margin-top:4px;">Seçilmiş tədris ili və ya filtr üzrə qeyd yoxdur.</div>' +
          '</div>';
      } else {
        list.innerHTML = '';
        items.forEach(function(item) {
          var card = document.createElement('div');
          card.className = 'grm-card';

          card.innerHTML =
            '<div class="grm-card-top">' +
              '<div class="grm-student-row">' +
                '<div class="grm-avatar">' + esc(item.initials) + '</div>' +
                '<div style="min-width:0;">' +
                  '<div class="grm-name">' + esc(item.name) + '</div>' +
                  '<div class="grm-subline">' +
                    (item.className !== '—' ? '<span class="grm-class-tag">' + esc(item.className) + '</span>' : '') +
                    (item.yearTitle ? '<span>' + esc(item.yearTitle) + '</span>' : '') +
                  '</div>' +
                '</div>' +
              '</div>' +
              '<div class="grm-badges-col">' +
                '<span class="grm-edu-pill grm-edu-' + item.eduKey + '">' + esc(item.eduLabel) + '</span>' +
                (item.scoreNum > 0 ? '<span class="grm-score-pill"><i class="fas fa-trophy" style="font-size:9.5px;"></i>' + esc(item.scoreRaw) + ' bal</span>' : '') +
              '</div>' +
            '</div>' +
            '<div class="grm-uni-box">' +
              '<div class="grm-uni-row"><i class="fas fa-university text-primary"></i><span><b>' + esc(item.institution || 'Müəssisə daxil edilməyib') + '</b></span></div>' +
              (item.speciality ? '<div class="grm-uni-row"><i class="fas fa-book-open text-info"></i><span>' + esc(item.speciality) + '</span></div>' : '') +
              (item.country ? '<div class="grm-uni-row"><i class="fas fa-globe-europe text-success"></i><span>' + esc(item.country) + '</span></div>' : '') +
            '</div>' +
            '<div class="grm-card-footer">' +
              '<button type="button" class="grm-btn-detail"><i class="fas fa-info-circle"></i> Ətraflı</button>' +
              '<div class="grm-actions-right">' +
                (item.editBtn ? '<button type="button" class="grm-act-edit"><i class="fas fa-pen"></i> Düzəliş et</button>' : '') +
                (item.deleteBtn ? '<button type="button" class="grm-act-delete"><i class="fas fa-trash"></i></button>' : '') +
              '</div>' +
            '</div>';

          card.querySelector('.grm-btn-detail').addEventListener('click', function() { openDetailSheet(item); });
          var eb = card.querySelector('.grm-act-edit');
          if (eb && item.editBtn) eb.addEventListener('click', function() { triggerControl(item.editBtn); });
          var db = card.querySelector('.grm-act-delete');
          if (db && item.deleteBtn) db.addEventListener('click', function() { triggerControl(item.deleteBtn); });

          list.appendChild(card);
        });
      }

      // Sync pagination
      var pagWrap = document.getElementById('grm-pagination');
      var prevBtn = document.getElementById('grm-prev-btn');
      var nextBtn = document.getElementById('grm-next-btn');
      var pageInfo = document.getElementById('grm-page-info');
      if (pagWrap && window.$ && window.$.fn && window.$.fn.DataTable && window.$.fn.DataTable.isDataTable('#students')) {
        var dt = window.$('#students').DataTable();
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

    if (window.$) {
      window.$(document).on('draw.dt', '#students', function() { renderCards(); });
    }
    var tbody = table.querySelector('tbody');
    if (tbody) {
      var obs = new MutationObserver(function() { renderCards(); });
      obs.observe(tbody, { childList: true, subtree: true });
    }
    setTimeout(renderCards, 300);
    setTimeout(renderCards, 900);
  })();
`;
