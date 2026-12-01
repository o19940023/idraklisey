/**
 * ============================================================================
 * 2026-2027 FLAGSHIP ŞAGİRD DAVAMİYYƏTİ VƏ ANALİTİKA MƏRKƏZİ
 * Route: /panel/statistics/attendance
 *
 * 100% Mobile-Only — zero changes to Laravel backend or API.
 * Preserves all existing filters, live search, sector breakdown, KPIs,
 * absence date details, and PDF/Excel Export Modal.
 * ============================================================================
 */

export const ATTENDANCE_STATS_MOBILE_CSS = `
  /* =========================================================
     ATTENDANCE STATISTICS — ZERO-GAP CANVAS & LAYOUT
     ========================================================= */
  body.idrak-attstats-page,
  .page-content.idrak-attstats-page {
    background: #F4F7FC !important;
    overflow-x: hidden !important;
  }

  .page-content.idrak-attstats-page {
    padding: 0 0 118px 0 !important;
    margin: 0 !important;
  }

  .page-content.idrak-attstats-page > .container-fluid {
    padding: 0 12px 16px 12px !important;
    margin: 0 !important;
    max-width: 100% !important;
  }

  /* Hide desktop header bar, desktop KPIs, desktop sector table, desktop student table */
  .page-content.idrak-attstats-page .ias-desktop-hidden {
    display: none !important;
  }

  /* ── 1. MIDNIGHT NAVY CURVED HEADER ── */
  #ias-dark-header {
    background: linear-gradient(155deg, #081028 0%, #0D1B3E 54%, #152C66 100%) !important;
    color: #FFFFFF !important;
    padding: 15px 15px 18px 15px !important;
    margin: 0 -12px 13px -12px !important;
    border-radius: 0 0 24px 24px !important;
    box-shadow: 0 10px 28px rgba(8, 16, 40, 0.22) !important;
    position: relative !important;
    overflow: hidden !important;
  }

  #ias-dark-header::before {
    content: '' !important;
    position: absolute !important;
    top: -36px !important;
    right: -30px !important;
    width: 140px !important;
    height: 140px !important;
    border-radius: 50% !important;
    background: radial-gradient(circle, rgba(56, 189, 248, 0.25) 0%, transparent 70%) !important;
    pointer-events: none !important;
  }

  .ias-hdr-top {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 10px !important;
    margin-bottom: 12px !important;
  }

  .ias-hdr-title {
    font-size: 16.5px !important;
    font-weight: 800 !important;
    color: #FFFFFF !important;
    margin: 0 !important;
    line-height: 1.2 !important;
  }

  .ias-hdr-sub {
    font-size: 11px !important;
    font-weight: 600 !important;
    color: rgba(148, 163, 184, 0.92) !important;
    margin-top: 2px !important;
  }

  .ias-hdr-actions {
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
    flex-shrink: 0 !important;
  }

  .ias-icon-btn {
    width: 36px !important;
    height: 36px !important;
    border-radius: 11px !important;
    border: 1px solid rgba(255, 255, 255, 0.16) !important;
    background: rgba(255, 255, 255, 0.1) !important;
    color: #FFFFFF !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 14px !important;
    cursor: pointer !important;
  }

  .ias-icon-btn.active {
    background: #2563EB !important;
    border-color: #60A5FA !important;
  }

  .ias-search-wrap {
    position: relative !important;
    display: flex !important;
    align-items: center !important;
  }

  .ias-search-wrap i.fa-search {
    position: absolute !important;
    left: 13px !important;
    color: rgba(203, 213, 225, 0.8) !important;
    font-size: 13px !important;
    pointer-events: none !important;
  }

  #ias-search {
    width: 100% !important;
    height: 40px !important;
    padding: 0 36px 0 36px !important;
    border-radius: 13px !important;
    border: 1px solid rgba(255, 255, 255, 0.18) !important;
    background: rgba(255, 255, 255, 0.11) !important;
    color: #FFFFFF !important;
    font-size: 13px !important;
    font-weight: 500 !important;
    outline: none !important;
  }

  #ias-search::placeholder {
    color: rgba(203, 213, 225, 0.72) !important;
  }

  #ias-search-clear {
    position: absolute !important;
    right: 9px !important;
    width: 22px !important;
    height: 22px !important;
    border-radius: 50% !important;
    border: none !important;
    background: rgba(255, 255, 255, 0.2) !important;
    color: #FFFFFF !important;
    font-size: 11px !important;
    display: none !important;
    align-items: center !important;
    justify-content: center !important;
    cursor: pointer !important;
  }

  #ias-search-clear.visible {
    display: inline-flex !important;
  }

  /* ── 2. 2x2 KPI GRID ── */
  #ias-kpi-grid {
    display: grid !important;
    grid-template-columns: repeat(2, 1fr) !important;
    gap: 9px !important;
    margin-bottom: 12px !important;
  }

  .ias-kpi-card {
    background: #FFFFFF !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 16px !important;
    padding: 11px 12px !important;
    box-shadow: 0 3px 10px rgba(15, 23, 42, 0.04) !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 4px !important;
  }

  .ias-kpi-top {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    font-size: 10px !important;
    font-weight: 800 !important;
    color: #64748B !important;
    text-transform: uppercase !important;
    letter-spacing: 0.35px !important;
  }

  .ias-kpi-val {
    font-size: 19px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.2 !important;
  }

  .ias-kpi-sub {
    font-size: 10.5px !important;
    font-weight: 600 !important;
    color: #64748B !important;
  }

  .ias-bar-track {
    height: 5px !important;
    border-radius: 999px !important;
    background: #F1F5F9 !important;
    overflow: hidden !important;
    display: flex !important;
    margin-top: 3px !important;
  }

  /* ── 3. COLLAPSIBLE FILTER PANEL ── */
  .ias-filter-card {
    display: none !important;
    background: #FFFFFF !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 18px !important;
    margin-bottom: 12px !important;
    box-shadow: 0 6px 18px rgba(15, 23, 42, 0.06) !important;
  }

  .ias-filter-card.ias-open {
    display: block !important;
  }

  .ias-filter-card .card-body {
    padding: 13px !important;
  }

  .ias-filter-card .form-control,
  .ias-filter-card .form-select {
    min-height: 39px !important;
    border-radius: 10px !important;
    font-size: 12.5px !important;
  }

  /* ── 4. STATUS CHIPS ── */
  .ias-chips {
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
    overflow-x: auto !important;
    padding: 2px 0 10px 0 !important;
    -webkit-overflow-scrolling: touch !important;
  }

  .ias-chips::-webkit-scrollbar {
    display: none !important;
  }

  .ias-chip {
    padding: 6px 12px !important;
    border-radius: 999px !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    background: #FFFFFF !important;
    color: #475569 !important;
    border: 1px solid #E2E8F0 !important;
    white-space: nowrap !important;
    cursor: pointer !important;
  }

  .ias-chip.active {
    background: #0F172A !important;
    color: #FFFFFF !important;
    border-color: #0F172A !important;
  }

  /* ── 5. SECTOR SUMMARY STRIP ── */
  #ias-sector-strip {
    display: flex !important;
    gap: 8px !important;
    overflow-x: auto !important;
    padding-bottom: 10px !important;
    -webkit-overflow-scrolling: touch !important;
  }

  #ias-sector-strip::-webkit-scrollbar {
    display: none !important;
  }

  .ias-sec-pill {
    flex: 0 0 auto !important;
    min-width: 138px !important;
    background: #FFFFFF !important;
    border: 1px solid #E2E8F0 !important;
    border-radius: 14px !important;
    padding: 9px 11px !important;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.03) !important;
  }

  .ias-sec-name {
    font-size: 11px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    margin-bottom: 4px !important;
  }

  .ias-sec-nums {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    font-size: 10.5px !important;
    font-weight: 700 !important;
    color: #64748B !important;
  }

  /* ── 6. STUDENT CARDS LIST ── */
  .ias-list-hdr {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    padding-left: 9px !important;
    border-left: 3.5px solid #2563EB !important;
    margin: 2px 0 9px 0 !important;
  }

  .ias-list-hdr span {
    font-size: 11px !important;
    font-weight: 800 !important;
    color: #475569 !important;
    text-transform: uppercase !important;
  }

  #ias-students-list {
    display: flex !important;
    flex-direction: column !important;
    gap: 9px !important;
  }

  .ias-st-card {
    background: #FFFFFF !important;
    border: 1px solid #E2E8F0 !important;
    border-left: 4px solid #3B82F6 !important;
    border-radius: 16px !important;
    padding: 12px 13px !important;
    box-shadow: 0 3px 10px rgba(15, 23, 42, 0.04) !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 8px !important;
  }

  .ias-st-card.st-perfect { border-left-color: #10B981 !important; }
  .ias-st-card.st-high { border-left-color: #EF4444 !important; }
  .ias-st-card.st-watch { border-left-color: #F59E0B !important; }

  .ias-st-top {
    display: flex !important;
    align-items: flex-start !important;
    justify-content: space-between !important;
    gap: 8px !important;
  }

  .ias-st-name {
    font-size: 13.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.25 !important;
  }

  .ias-st-meta {
    font-size: 11px !important;
    font-weight: 600 !important;
    color: #64748B !important;
    margin-top: 2px !important;
  }

  .ias-st-badge {
    padding: 3px 8px !important;
    border-radius: 8px !important;
    font-size: 10px !important;
    font-weight: 800 !important;
    white-space: nowrap !important;
    flex-shrink: 0 !important;
  }

  .ias-b-perfect { background: #ECFDF5 !important; color: #047857 !important; border: 1px solid #A7F3D0 !important; }
  .ias-b-high { background: #FEF2F2 !important; color: #DC2626 !important; border: 1px solid #FECACA !important; }
  .ias-b-watch { background: #FFFBEB !important; color: #B45309 !important; border: 1px solid #FDE68A !important; }
  .ias-b-normal { background: #EFF6FF !important; color: #1D4ED8 !important; border: 1px solid #BFDBFE !important; }

  .ias-st-metrics {
    display: grid !important;
    grid-template-columns: repeat(4, 1fr) !important;
    gap: 5px !important;
    background: #F8FAFC !important;
    border-radius: 11px !important;
    padding: 7px 6px !important;
  }

  .ias-m-cell {
    text-align: center !important;
  }

  .ias-m-val {
    font-size: 12.5px !important;
    font-weight: 800 !important;
    color: #0F172A !important;
    line-height: 1.15 !important;
  }

  .ias-m-val.danger { color: #DC2626 !important; }

  .ias-m-lbl {
    font-size: 9px !important;
    font-weight: 700 !important;
    color: #64748B !important;
    margin-top: 2px !important;
  }

  .ias-dates-row {
    display: flex !important;
    flex-wrap: wrap !important;
    gap: 5px !important;
    align-items: center !important;
  }

  .ias-date-chip {
    padding: 2.5px 7px !important;
    border-radius: 7px !important;
    font-size: 10px !important;
    font-weight: 700 !important;
    background: #FEF2F2 !important;
    color: #B91C1C !important;
    border: 1px solid #FECACA !important;
  }

  .ias-more-dates {
    padding: 2.5px 8px !important;
    border-radius: 7px !important;
    font-size: 10px !important;
    font-weight: 800 !important;
    background: #EFF6FF !important;
    color: #1D4ED8 !important;
    border: 1px solid #BFDBFE !important;
    cursor: pointer !important;
  }

  .ias-empty {
    padding: 28px 16px !important;
    text-align: center !important;
    background: #FFFFFF !important;
    border: 1px dashed #CBD5E1 !important;
    border-radius: 16px !important;
    font-size: 12.5px !important;
    font-weight: 600 !important;
    color: #64748B !important;
  }

  /* Export modal safe padding on mobile */
  #exportModal .modal-dialog {
    margin: 12px !important;
  }
  #exportModal .modal-body {
    max-height: 68vh !important;
    overflow-y: auto !important;
    padding: 16px !important;
  }
`;

export const ATTENDANCE_STATS_MOBILE_JS = `
(function() {
  try {
    if (document.getElementById('ias-dark-header')) return;

    var pc = document.querySelector('.page-content');
    var cf = pc ? (pc.querySelector('.container-fluid') || pc) : null;
    if (!pc || !cf || !document.getElementById('attendance-table-body')) return;

    pc.classList.add('idrak-attstats-page');
    if (document.body) document.body.classList.add('idrak-attstats-page');

    var esc = function(s) {
      return String(s == null ? '' : s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    };

    // Mark desktop blocks to hide cleanly while keeping DOM elements alive for AJAX
    var kpiRow = document.getElementById('kpi-container');
    var headerBar = cf.querySelector('.d-flex.flex-wrap.align-items-center.justify-content-between.mb-4');
    var filterForm = document.getElementById('filter-form');
    var filterCard = filterForm ? filterForm.closest('.card') : null;
    var sectorTableBody = document.getElementById('sector-table-body');
    var sectorCard = sectorTableBody ? sectorTableBody.closest('.card') : null;
    var attTable = document.getElementById('attendance-table');
    var attCard = attTable ? attTable.closest('.card') : null;

    if (headerBar) headerBar.classList.add('ias-desktop-hidden');
    if (kpiRow) kpiRow.classList.add('ias-desktop-hidden');
    if (sectorCard) sectorCard.classList.add('ias-desktop-hidden');
    if (attCard) attCard.classList.add('ias-desktop-hidden');
    if (filterCard) filterCard.classList.add('ias-filter-card');

    var canExport = !!document.getElementById('btn-open-export');

    // 1. Dark Curved Header
    var darkHdr = document.createElement('div');
    darkHdr.id = 'ias-dark-header';
    darkHdr.innerHTML =
      '<div class="ias-hdr-top">' +
        '<div>' +
          '<h2 class="ias-hdr-title">Davamiyyət Statistikası</h2>' +
          '<div class="ias-hdr-sub">2026–2027 Tədris İli • Canlı Analitika</div>' +
        '</div>' +
        '<div class="ias-hdr-actions">' +
          '<button type="button" class="ias-icon-btn" id="ias-btn-refresh" title="Yenilə"><i class="fas fa-sync-alt"></i></button>' +
          '<button type="button" class="ias-icon-btn" id="ias-btn-filter" title="Filtr"><i class="fas fa-sliders-h"></i></button>' +
          (canExport ? '<button type="button" class="ias-icon-btn" id="ias-btn-export" title="İxrac Et"><i class="fas fa-file-export"></i></button>' : '') +
        '</div>' +
      '</div>' +
      '<div class="ias-search-wrap">' +
        '<i class="fas fa-search"></i>' +
        '<input type="search" id="ias-search" placeholder="Şagird adı ilə axtar..." autocomplete="off" />' +
        '<button type="button" id="ias-search-clear"><i class="fas fa-times"></i></button>' +
      '</div>';

    // 2. KPI 2x2 Grid
    var kpiGrid = document.createElement('div');
    kpiGrid.id = 'ias-kpi-grid';
    kpiGrid.innerHTML =
      '<div class="ias-kpi-card">' +
        '<div class="ias-kpi-top"><span>Aktiv Şagird</span><i class="fas fa-user-graduate text-primary"></i></div>' +
        '<div class="ias-kpi-val" id="ias-val-total">--</div>' +
        '<div class="ias-kpi-sub">Seçilmiş filtr üzrə</div>' +
      '</div>' +
      '<div class="ias-kpi-card">' +
        '<div class="ias-kpi-top"><span>Qayıblar</span><i class="fas fa-calendar-times text-danger"></i></div>' +
        '<div class="ias-kpi-val" id="ias-val-abs" style="color:#DC2626 !important;">--</div>' +
        '<div class="ias-kpi-sub" id="ias-sub-abs">Adam-gün qayıb</div>' +
      '</div>' +
      '<div class="ias-kpi-card">' +
        '<div class="ias-kpi-top"><span>Cins Bölgüsü</span><i class="fas fa-venus-mars text-info"></i></div>' +
        '<div class="ias-kpi-val" style="font-size:14px !important;" id="ias-val-gender">--</div>' +
        '<div class="ias-bar-track">' +
          '<div id="ias-bar-boys" style="width:50%;background:#2563EB;"></div>' +
          '<div id="ias-bar-girls" style="width:50%;background:#EF4444;"></div>' +
        '</div>' +
      '</div>' +
      '<div class="ias-kpi-card">' +
        '<div class="ias-kpi-top"><span>Bölmələr</span><i class="fas fa-language text-success"></i></div>' +
        '<div class="ias-kpi-val" style="font-size:13px !important;" id="ias-val-sectors">--</div>' +
        '<div class="ias-kpi-sub">Az • Ru • En</div>' +
      '</div>';

    // 3. Status Filter Chips
    var chips = document.createElement('div');
    chips.className = 'ias-chips';
    chips.id = 'ias-status-chips';
    chips.innerHTML =
      '<button type="button" class="ias-chip active" data-st="all">Hamısı</button>' +
      '<button type="button" class="ias-chip" data-st="absent_only">Qayıbı olanlar</button>' +
      '<button type="button" class="ias-chip" data-st="perfect_only">100% Nümunəvi</button>' +
      '<button type="button" class="ias-chip" data-st="high_absent">Yüksək qayıb (&gt;6)</button>';

    // 4. Sector Breakdown Strip
    var secStrip = document.createElement('div');
    secStrip.id = 'ias-sector-strip';

    // 5. Students Section Header + Cards List
    var listHdr = document.createElement('div');
    listHdr.className = 'ias-list-hdr';
    listHdr.innerHTML = '<span>Şagird Siyahısı</span><span id="ias-count-lbl" style="color:#2563EB !important;">0 şagird</span>';

    var stList = document.createElement('div');
    stList.id = 'ias-students-list';

    cf.insertBefore(darkHdr, cf.firstChild);
    darkHdr.insertAdjacentElement('afterend', kpiGrid);
    if (filterCard) {
      kpiGrid.insertAdjacentElement('afterend', filterCard);
      filterCard.insertAdjacentElement('afterend', chips);
    } else {
      kpiGrid.insertAdjacentElement('afterend', chips);
    }
    chips.insertAdjacentElement('afterend', secStrip);
    secStrip.insertAdjacentElement('afterend', listHdr);
    listHdr.insertAdjacentElement('afterend', stList);

    // Sync Search
    var webSearch = document.getElementById('table-search-input');
    var mobSearch = document.getElementById('ias-search');
    var mobClear = document.getElementById('ias-search-clear');
    if (mobSearch && webSearch) {
      mobSearch.addEventListener('input', function() {
        var v = mobSearch.value || '';
        if (mobClear) mobClear.classList.toggle('visible', v.length > 0);
        webSearch.value = v;
        webSearch.dispatchEvent(new Event('keyup', { bubbles: true }));
      });
      if (mobClear) {
        mobClear.addEventListener('click', function() {
          mobSearch.value = '';
          mobClear.classList.remove('visible');
          webSearch.value = '';
          webSearch.dispatchEvent(new Event('keyup', { bubbles: true }));
        });
      }
    }

    // Sync Header Action Buttons
    document.getElementById('ias-btn-refresh').addEventListener('click', function() {
      var b = document.getElementById('btn-refresh');
      if (b) b.click();
    });
    document.getElementById('ias-btn-filter').addEventListener('click', function() {
      if (!filterCard) return;
      var open = filterCard.classList.toggle('ias-open');
      this.classList.toggle('active', open);
    });
    var expBtn = document.getElementById('ias-btn-export');
    if (expBtn) {
      expBtn.addEventListener('click', function() {
        var b = document.getElementById('btn-open-export');
        if (b) b.click();
      });
    }

    // Sync Status Chips <-> #filter-status
    var webStatus = document.getElementById('filter-status');
    chips.querySelectorAll('.ias-chip').forEach(function(ch) {
      ch.addEventListener('click', function() {
        var st = ch.getAttribute('data-st') || 'all';
        chips.querySelectorAll('.ias-chip').forEach(function(c) {
          c.classList.toggle('active', c === ch);
        });
        if (webStatus) {
          webStatus.value = st;
          webStatus.dispatchEvent(new Event('change', { bubbles: true }));
        }
      });
    });

    // Sync KPI values from desktop DOM
    function syncKpisAndSectors() {
      var tot = (document.getElementById('kpi-total-students') || {}).textContent || '--';
      var boys = (document.getElementById('kpi-boys-count') || {}).textContent || '0';
      var boysPct = (document.getElementById('kpi-boys-pct') || {}).textContent || '50';
      var girls = (document.getElementById('kpi-girls-count') || {}).textContent || '0';
      var girlsPct = (document.getElementById('kpi-girls-pct') || {}).textContent || '50';
      var az = (document.getElementById('kpi-sec-az') || {}).textContent || '0';
      var ru = (document.getElementById('kpi-sec-ru') || {}).textContent || '0';
      var en = (document.getElementById('kpi-sec-en') || {}).textContent || '0';
      var lessonAbs = (document.getElementById('kpi-lesson-absences') || {}).textContent || '--';
      var dayAbs = (document.getElementById('kpi-day-absences') || {}).textContent || '--';

      var vt = document.getElementById('ias-val-total');
      if (vt) vt.textContent = tot;
      var va = document.getElementById('ias-val-abs');
      if (va) va.textContent = lessonAbs;
      var sa = document.getElementById('ias-sub-abs');
      if (sa) sa.textContent = 'Gün: ' + dayAbs;
      var vg = document.getElementById('ias-val-gender');
      if (vg) vg.textContent = 'O: ' + boys + ' (' + boysPct + '%) • Q: ' + girls + ' (' + girlsPct + '%)';
      var bb = document.getElementById('ias-bar-boys');
      var bg = document.getElementById('ias-bar-girls');
      if (bb) bb.style.width = (parseFloat(boysPct) || 0) + '%';
      if (bg) bg.style.width = (parseFloat(girlsPct) || 0) + '%';
      var vs = document.getElementById('ias-val-sectors');
      if (vs) vs.textContent = 'Az: ' + az + ' • Ru: ' + ru + ' • En: ' + en;

      // Sync sector strip from #sector-table-body
      if (sectorTableBody) {
        var sRows = sectorTableBody.querySelectorAll('tr');
        var secHtml = '';
        sRows.forEach(function(tr) {
          var tds = tr.querySelectorAll('td');
          if (tds.length >= 6) {
            var sName = (tds[1].textContent || '').trim();
            var sBoys = (tds[2].textContent || '').trim();
            var sGirls = (tds[3].textContent || '').trim();
            var sTot = (tds[4].textContent || '').trim();
            var sPct = (tds[5].textContent || '').trim();
            secHtml +=
              '<div class="ias-sec-pill">' +
                '<div class="ias-sec-name">' + esc(sName) + '</div>' +
                '<div class="ias-sec-nums">' +
                  '<span style="color:#2563EB;">O: ' + esc(sBoys) + '</span>' +
                  '<span style="color:#DC2626;">Q: ' + esc(sGirls) + '</span>' +
                  '<strong style="color:#0F172A;">' + esc(sTot) + ' (' + esc(sPct) + ')</strong>' +
                '</div>' +
              '</div>';
          }
        });
        secStrip.innerHTML = secHtml;
      }
    }

    // Render Student Cards from globalStudentsData or DOM #attendance-table-body
    function syncStudents() {
      syncKpisAndSectors();
      var cntLbl = document.getElementById('ias-count-lbl');
      var tbody = document.getElementById('attendance-table-body');
      if (!tbody) return;

      // Loading state check
      if (tbody.querySelector('.spinner-border')) {
        stList.innerHTML = '<div class="ias-empty"><i class="fas fa-spinner fa-spin me-1"></i> Məlumatlar hesablanır...</div>';
        return;
      }

      var data = null;
      try {
        if (typeof globalStudentsData !== 'undefined' && Array.isArray(globalStudentsData)) {
          data = globalStudentsData;
        } else if (Array.isArray(window.globalStudentsData)) {
          data = window.globalStudentsData;
        }
      } catch (ge) {}

      // Fallback: parse rendered <tr> rows directly from #attendance-table-body if globalStudentsData isn't exposed
      if (!data) {
        var trs = tbody.querySelectorAll('tr');
        var parsed = [];
        trs.forEach(function(tr) {
          var tds = tr.querySelectorAll('td');
          if (tds.length >= 10) {
            var badgeDates = [];
            tds[10] && tds[10].querySelectorAll('.badge').forEach(function(b) {
              var txt = (b.textContent || '').trim();
              if (txt && txt.indexOf('+') !== 0) badgeDates.push(txt);
            });
            parsed.push({
              full_name: (tds[1].textContent || '').trim(),
              class_name: (tds[2].textContent || '').trim(),
              sector_name: (tds[3].textContent || '').trim(),
              gender: (tds[4].textContent || '').trim(),
              lesson_hours: parseInt((tds[5].textContent || '0').replace(/[^0-9]/g, ''), 10) || 0,
              total_days: parseInt((tds[6].textContent || '0').replace(/[^0-9]/g, ''), 10) || 0,
              excused_days: parseInt((tds[7].textContent || '0').replace(/[^0-9]/g, ''), 10) || 0,
              unexcused_days: parseInt((tds[8].textContent || '0').replace(/[^0-9]/g, ''), 10) || 0,
              status: (tds[9].textContent || '').trim(),
              absence_dates: badgeDates
            });
          }
        });
        if (parsed.length > 0) data = parsed;
      }

      if (data && data.length > 0) {
        if (cntLbl) cntLbl.textContent = data.length + ' şagird';
        stList.innerHTML = data.map(function(st) {
          var isPerf = st.status && st.status.indexOf('Nümunəvi') !== -1;
          var isHigh = st.status && st.status.indexOf('Yüksək') !== -1;
          var isWatch = st.status && st.status.indexOf('Nəzarət') !== -1;
          var cardCls = isPerf ? 'st-perfect' : (isHigh ? 'st-high' : (isWatch ? 'st-watch' : ''));
          var badgeCls = isPerf ? 'ias-b-perfect' : (isHigh ? 'ias-b-high' : (isWatch ? 'ias-b-watch' : 'ias-b-normal'));

          var dates = Array.isArray(st.absence_dates) ? st.absence_dates : [];
          var datesHtml = '';
          if (dates.length > 0) {
            var shown = dates.slice(0, 3).map(function(d) {
              return '<span class="ias-date-chip">' + esc(String(d).slice(0, 5)) + '</span>';
            }).join('');
            var extra = dates.length > 3
              ? '<button type="button" class="ias-more-dates" data-all-dates="' + esc(dates.join(', ')) + '">+' + (dates.length - 3) + ' tarix</button>'
              : '';
            datesHtml = '<div class="ias-dates-row">' + shown + extra + '</div>';
          }

          return (
            '<div class="ias-st-card ' + cardCls + '">' +
              '<div class="ias-st-top">' +
                '<div>' +
                  '<div class="ias-st-name">' + esc(st.full_name) + '</div>' +
                  '<div class="ias-st-meta">' + esc(st.class_name) + ' • ' + esc(st.sector_name) + ' • ' + esc(st.gender) + '</div>' +
                '</div>' +
                '<span class="ias-st-badge ' + badgeCls + '">' + esc(st.status) + '</span>' +
              '</div>' +
              '<div class="ias-st-metrics">' +
                '<div class="ias-m-cell"><div class="ias-m-val">' + esc(st.lesson_hours) + '</div><div class="ias-m-lbl">Dərs saatı</div></div>' +
                '<div class="ias-m-cell"><div class="ias-m-val">' + esc(st.total_days) + '</div><div class="ias-m-lbl">Ümumi gün</div></div>' +
                '<div class="ias-m-cell"><div class="ias-m-val">' + esc(st.excused_days) + '</div><div class="ias-m-lbl">Səbəbli</div></div>' +
                '<div class="ias-m-cell"><div class="ias-m-val ' + (st.unexcused_days > 0 ? 'danger' : '') + '">' + esc(st.unexcused_days) + '</div><div class="ias-m-lbl">Səbəbsiz</div></div>' +
              '</div>' +
              datesHtml +
            '</div>'
          );
        }).join('');

        stList.querySelectorAll('.ias-more-dates').forEach(function(btn) {
          btn.addEventListener('click', function() {
            var all = btn.getAttribute('data-all-dates') || '';
            var row = btn.parentElement;
            if (row && all) {
              row.innerHTML = all.split(', ').map(function(d) {
                return '<span class="ias-date-chip">' + esc(d) + '</span>';
              }).join('');
            }
          });
        });
        return;
      }

      // Empty or error fallback from tbody
      var rows = tbody.querySelectorAll('tr');
      if (rows.length === 1 && rows[0].querySelectorAll('td').length === 1) {
        if (cntLbl) cntLbl.textContent = '0 şagird';
        stList.innerHTML = '<div class="ias-empty">' + esc((rows[0].textContent || '').trim() || 'Məlumat tapılmadı.') + '</div>';
      } else if (rows.length === 0) {
        if (cntLbl) cntLbl.textContent = '0 şagird';
        stList.innerHTML = '<div class="ias-empty">Seçilmiş filtrlərə uyğun şagird tapılmadı.</div>';
      }
    }

    syncStudents();

    var tbodyEl = document.getElementById('attendance-table-body');
    if (tbodyEl && typeof MutationObserver !== 'undefined') {
      var obs = new MutationObserver(function() {
        syncStudents();
      });
      obs.observe(tbodyEl, { childList: true, subtree: true });
    }
  } catch (err) {
    console.warn('[IDRAK-MOBILE] Attendance Statistics error:', err);
  }
})();
`;
